"use client"

import { useEffect, useRef, useState } from "react"
import * as tf from "@tensorflow/tfjs"
import { motion } from "framer-motion"
import { Loader2 } from "lucide-react"

interface YoloDetectorProps {
  imageUrl: string
  width?: number
  height?: number
  threshold?: number
  className?: string
}

export function YoloDetector({
  imageUrl,
  width = 640,
  height = 480,
  threshold = 0.5,
  className = "",
}: YoloDetectorProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [model, setModel] = useState<tf.GraphModel | null>(null)
  const [loading, setLoading] = useState(true)
  const [detections, setDetections] = useState<any[]>([])
  const [modelLoaded, setModelLoaded] = useState(false)
  const [imageLoaded, setImageLoaded] = useState(false)

  // Load YOLO model
  useEffect(() => {
    async function loadModel() {
      try {
        // Load the model
        const yoloModel = await tf.loadGraphModel("/models/yolo-v4-tiny/model.json")
        setModel(yoloModel)
        setModelLoaded(true)
        console.log("YOLO model loaded successfully")
      } catch (error) {
        console.error("Failed to load YOLO model:", error)
      }
    }

    loadModel()

    return () => {
      // Cleanup
      if (model) {
        model.dispose()
      }
    }
  }, [])

  // Process image and detect objects when model and image are loaded
  useEffect(() => {
    if (!modelLoaded || !imageLoaded || !model || !canvasRef.current) return

    async function detectObjects() {
      try {
        const canvas = canvasRef.current!
        const ctx = canvas.getContext("2d")
        if (!ctx) return

        // Get image data from canvas
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height)

        // Preprocess the image data for the model
        const tensor = tf.browser.fromPixels(imageData)
        const batched = tensor.expandDims(0)
        const normalized = batched.div(255)

        // Run the model
        const predictions = (await model.predict(normalized)) as tf.Tensor[]

        // Process predictions
        const [boxes, scores, classes, valid_detections] = predictions

        const boxesData = await boxes.array()
        const scoresData = await scores.array()
        const classesData = await classes.array()
        const validDetections = await valid_detections.array()

        // Cleanup tensors
        tensor.dispose()
        batched.dispose()
        normalized.dispose()
        predictions.forEach((t) => t.dispose())

        // Process detections
        const detections = []
        for (let i = 0; i < validDetections[0]; i++) {
          const score = scoresData[0][i]
          if (score > threshold) {
            const bbox = boxesData[0][i]
            const classId = classesData[0][i]

            // Convert normalized coordinates to pixel values
            const x = bbox[1] * canvas.width
            const y = bbox[0] * canvas.height
            const w = (bbox[3] - bbox[1]) * canvas.width
            const h = (bbox[2] - bbox[0]) * canvas.height

            detections.push({
              bbox: [x, y, w, h],
              class: getClassName(classId),
              score: score,
              color: classId === 2 ? "#22c55e" : "#ef4444", // Green for cars, red for others
            })
          }
        }

        setDetections(detections)
        setLoading(false)

        // Draw detections
        drawDetections(ctx, detections, canvas.width, canvas.height)
      } catch (error) {
        console.error("Error during object detection:", error)
        setLoading(false)
      }
    }

    detectObjects()
  }, [model, modelLoaded, imageLoaded, threshold])

  // Load image onto canvas
  useEffect(() => {
    if (!canvasRef.current) return

    const canvas = canvasRef.current
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const image = new Image()
    image.crossOrigin = "anonymous"
    image.src = imageUrl

    image.onload = () => {
      // Set canvas dimensions
      canvas.width = width
      canvas.height = height

      // Draw image on canvas
      ctx.drawImage(image, 0, 0, width, height)
      setImageLoaded(true)
    }

    image.onerror = (err) => {
      console.error("Error loading image:", err)
      setLoading(false)
    }
  }, [imageUrl, width, height])

  // Helper function to get class name
  function getClassName(classId: number): string {
    const classes = [
      "person",
      "bicycle",
      "car",
      "motorcycle",
      "airplane",
      "bus",
      "train",
      "truck",
      "boat",
      "traffic light",
      "fire hydrant",
      "stop sign",
      "parking meter",
      "bench",
      "bird",
      "cat",
      "dog",
      "horse",
      "sheep",
      "cow",
      "elephant",
      "bear",
      "zebra",
      "giraffe",
      "backpack",
      "umbrella",
      "handbag",
      "tie",
      "suitcase",
      "frisbee",
      "skis",
      "snowboard",
      "sports ball",
      "kite",
      "baseball bat",
      "baseball glove",
      "skateboard",
      "surfboard",
      "tennis racket",
      "bottle",
      "wine glass",
      "cup",
      "fork",
      "knife",
      "spoon",
      "bowl",
      "banana",
      "apple",
      "sandwich",
      "orange",
      "broccoli",
      "carrot",
      "hot dog",
      "pizza",
      "donut",
      "cake",
      "chair",
      "couch",
      "potted plant",
      "bed",
      "dining table",
      "toilet",
      "tv",
      "laptop",
      "mouse",
      "remote",
      "keyboard",
      "cell phone",
      "microwave",
      "oven",
      "toaster",
      "sink",
      "refrigerator",
      "book",
      "clock",
      "vase",
      "scissors",
      "teddy bear",
      "hair drier",
      "toothbrush",
    ]
    return classes[classId] || "unknown"
  }

  // Helper function to draw detections
  function drawDetections(ctx: CanvasRenderingContext2D, detections: any[], width: number, height: number) {
    // Clear canvas
    ctx.clearRect(0, 0, width, height)

    // Redraw the image
    const image = new Image()
    image.crossOrigin = "anonymous"
    image.src = imageUrl
    ctx.drawImage(image, 0, 0, width, height)

    // Draw each detection
    detections.forEach((detection) => {
      const [x, y, w, h] = detection.bbox
      const color = detection.color

      // Draw bounding box
      ctx.strokeStyle = color
      ctx.lineWidth = 2
      ctx.strokeRect(x, y, w, h)

      // Draw label background
      ctx.fillStyle = color
      const textWidth = ctx.measureText(`${detection.class} ${Math.round(detection.score * 100)}%`).width
      ctx.fillRect(x, y - 20, textWidth + 10, 20)

      // Draw label text
      ctx.fillStyle = "#ffffff"
      ctx.font = "14px Arial"
      ctx.fillText(`${detection.class} ${Math.round(detection.score * 100)}%`, x + 5, y - 5)
    })
  }

  return (
    <div className={`relative ${className}`}>
      <canvas
        ref={canvasRef}
        width={width}
        height={height}
        className="rounded-lg border border-gray-800 shadow-lg shadow-green-500/5"
      />

      {loading && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-900/80 rounded-lg">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
          >
            <Loader2 className="h-8 w-8 text-green-400" />
          </motion.div>
          <span className="ml-2 text-white font-medium">Loading YOLO model...</span>
        </div>
      )}

      {!loading && detections.length > 0 && (
        <div className="mt-2 text-sm text-gray-400">
          Detected {detections.length} objects ({detections.filter((d) => d.class === "car").length} vehicles)
        </div>
      )}
    </div>
  )
}
