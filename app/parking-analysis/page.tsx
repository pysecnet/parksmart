"use client"

import { ParkingAnalyzer } from "@/components/yolo-detection/parking-analyzer"
import { FadeIn } from "@/components/animations/fade-in"
import { motion } from "framer-motion"

export default function ParkingAnalysisPage() {
  return (
    <div className="container px-4 py-8 md:px-6 md:py-12 bg-gray-950">
      <FadeIn>
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-8">
          <div className="space-y-2">
            <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Parking Space Analysis
            </h1>
            <p className="max-w-[700px] text-gray-400 md:text-xl/relaxed">
              See how our YOLO-powered computer vision technology detects available parking spaces in real-time
            </p>
          </div>
        </div>
      </FadeIn>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <ParkingAnalyzer />
      </motion.div>

      <FadeIn delay={0.4}>
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-white">How Our Technology Works</h2>
            <p className="text-gray-400">
              ParkSmart Vision uses YOLO (You Only Look Once) object detection, a state-of-the-art real-time object
              detection system. Our cameras continuously monitor parking lots and feed the video stream to our AI
              system.
            </p>
            <div className="space-y-2">
              <div className="flex items-start gap-2">
                <div className="h-6 w-6 rounded-full bg-green-900/50 text-green-400 flex items-center justify-center flex-shrink-0 mt-0.5">
                  1
                </div>
                <div>
                  <h3 className="font-medium text-white">Image Capture</h3>
                  <p className="text-sm text-gray-400">
                    High-definition cameras capture images of the parking lot from strategic angles.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <div className="h-6 w-6 rounded-full bg-green-900/50 text-green-400 flex items-center justify-center flex-shrink-0 mt-0.5">
                  2
                </div>
                <div>
                  <h3 className="font-medium text-white">YOLO Processing</h3>
                  <p className="text-sm text-gray-400">
                    The YOLO neural network processes the images to detect and classify vehicles with high accuracy.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <div className="h-6 w-6 rounded-full bg-green-900/50 text-green-400 flex items-center justify-center flex-shrink-0 mt-0.5">
                  3
                </div>
                <div>
                  <h3 className="font-medium text-white">Space Mapping</h3>
                  <p className="text-sm text-gray-400">
                    Detected vehicles are mapped against known parking space locations to determine availability.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <div className="h-6 w-6 rounded-full bg-green-900/50 text-green-400 flex items-center justify-center flex-shrink-0 mt-0.5">
                  4
                </div>
                <div>
                  <h3 className="font-medium text-white">Real-time Updates</h3>
                  <p className="text-sm text-gray-400">
                    The system updates the availability information in real-time and sends it to our app.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-white">Technical Specifications</h2>
            <div className="space-y-4">
              <div className="p-4 bg-gray-900/50 border border-gray-800 rounded-lg">
                <h3 className="font-medium text-white mb-2">YOLO Model</h3>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div className="text-gray-400">Version:</div>
                  <div className="text-gray-300">YOLOv4-tiny</div>
                  <div className="text-gray-400">Precision:</div>
                  <div className="text-gray-300">FP16</div>
                  <div className="text-gray-400">Input Resolution:</div>
                  <div className="text-gray-300">416x416 pixels</div>
                  <div className="text-gray-400">Inference Time:</div>
                  <div className="text-gray-300">~25ms per frame</div>
                  <div className="text-gray-400">mAP (COCO):</div>
                  <div className="text-gray-300">40.2%</div>
                </div>
              </div>

              <div className="p-4 bg-gray-900/50 border border-gray-800 rounded-lg">
                <h3 className="font-medium text-white mb-2">Camera System</h3>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div className="text-gray-400">Camera Type:</div>
                  <div className="text-gray-300">4K IP Cameras</div>
                  <div className="text-gray-400">Frame Rate:</div>
                  <div className="text-gray-300">30 FPS</div>
                  <div className="text-gray-400">Field of View:</div>
                  <div className="text-gray-300">120° Wide Angle</div>
                  <div className="text-gray-400">Night Vision:</div>
                  <div className="text-gray-300">IR with 50m range</div>
                  <div className="text-gray-400">Weather Resistance:</div>
                  <div className="text-gray-300">IP67 rated</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </FadeIn>
    </div>
  )
}
