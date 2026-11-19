"use client"

import { useReduced } from "./use-reduced"
import { motion } from "framer-motion"
import type { ReactNode } from "react"

/** Fade-rise on entering view. Initial state is constant so server and client markup match. */
export function Reveal({
  children,
  delay = 0,
  className,
  as = "div",
}: {
  children: ReactNode
  delay?: number
  className?: string
  as?: "div" | "li" | "article" | "p"
}) {
  const reduce = useReduced()
  const Comp = motion[as]
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={reduce ? { duration: 0 } : { duration: 1, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </Comp>
  )
}

/** A hairline that draws itself left to right. */
export function Rule({ className, delay = 0 }: { className?: string; delay?: number }) {
  const reduce = useReduced()
  return (
    <motion.div
      aria-hidden="true"
      className={`h-px origin-left bg-border ${className ?? ""}`}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: 1 }}
      transition={reduce ? { duration: 0 } : { duration: 1.4, delay, ease: [0.65, 0, 0.35, 1] }}
    />
  )
}
