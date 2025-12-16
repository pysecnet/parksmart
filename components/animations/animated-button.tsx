"use client"

import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import type { ButtonHTMLAttributes, ReactNode } from "react"

interface AnimatedButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode
  className?: string
  variant?: "default" | "destructive" | "outline" | "secondary" | "ghost" | "link"
  size?: "default" | "sm" | "lg" | "icon"
}

export function AnimatedButton({
  children,
  className,
  variant = "default",
  size = "default",
  ...props
}: AnimatedButtonProps) {
  return (
    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} transition={{ duration: 0.2 }}>
      <Button className={className} variant={variant} size={size} {...props}>
        {children}
      </Button>
    </motion.div>
  )
}
