"use client"

import { useReduced } from "./use-reduced"
import { motion } from "framer-motion"
import type { ElementType } from "react"

/** Word-by-word masked rise: each word slides up out of a clipped line.
 *  The in-view trigger lives on an unclipped wrapper so the observer can always see it. */
export function MaskedText({
  text,
  className,
  delay = 0,
  stagger = 0.07,
  trigger = "view",
  as: Tag = "span",
}: {
  text: string
  className?: string
  delay?: number
  stagger?: number
  trigger?: "view" | "mount"
  as?: ElementType
}) {
  const reduce = useReduced()
  const words = text.split(" ")
  const when =
    trigger === "mount"
      ? { initial: "hidden", animate: "show" }
      : { initial: "hidden", whileInView: "show", viewport: { once: true, amount: 0.6 } }

  return (
    <Tag className={className}>
      <span className="sr-only">{text}</span>
      <motion.span aria-hidden="true" className="block" {...when}>
        {words.map((w, i) => (
          <span key={i}>
            <span className="inline-block overflow-hidden pb-[0.14em] -mb-[0.14em] align-bottom">
              <motion.span
                className="inline-block"
                variants={{ hidden: { y: "112%" }, show: { y: "0%" } }}
                transition={reduce ? { duration: 0 } : { duration: 1.05, delay: delay + i * stagger, ease: [0.16, 1, 0.3, 1] }}
              >
                {w}
              </motion.span>
            </span>
            {i < words.length - 1 && " "}
          </span>
        ))}
      </motion.span>
    </Tag>
  )
}
