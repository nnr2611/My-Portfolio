"use client"

import { useReduced } from "./use-reduced"
import Link from "next/link"
import { useEffect, useRef, useState } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { MaskedText } from "./masked-text"
import { Magnetic } from "./magnetic"
import { FlowField } from "./flow-field"

function LocalTime() {
  const [t, setT] = useState("")
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-CA", {
      timeZone: "America/Edmonton",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    })
    const tick = () => setT(fmt.format(new Date()))
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])
  return <span suppressHydrationWarning>{t || "--:--:--"}</span>
}

const corner = "pointer-events-none absolute h-5 w-5 border-foreground/30"

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReduced()
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] })
  const y = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 140])
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, reduce ? 1 : 0])
  const hazeY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 220])

  const ease = [0.16, 1, 0.3, 1] as const
  const t = (delay: number) => (reduce ? { duration: 0 } : { duration: 1.1, delay, ease })

  return (
    <section id="hero" ref={ref} className="relative isolate min-h-[100svh] overflow-hidden">
      {/* studio-light haze */}
      <motion.div aria-hidden="true" style={{ y: hazeY }} className="pointer-events-none absolute inset-0 -z-10">
        <div className="haze-a absolute -left-[12%] top-[8%] h-[60vw] w-[60vw] max-h-[780px] max-w-[780px] rounded-full bg-[hsl(38_58%_72%/0.16)] blur-[130px]" />
        <div className="haze-b absolute -right-[10%] bottom-[2%] h-[50vw] w-[50vw] max-h-[640px] max-w-[640px] rounded-full bg-[hsl(215_35%_62%/0.14)] blur-[130px]" />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-background to-transparent" />
      </motion.div>

      {/* living contour-line field, fading in after the title lands */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        initial={{ opacity: 0, scale: 1.06 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={reduce ? { duration: 0 } : { duration: 2.4, delay: 0.5, ease }}
      >
        <FlowField />
        <div className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-background to-transparent" />
      </motion.div>

      {/* viewfinder frame */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 md:inset-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={t(0.9)}
      >
        <span className={`${corner} left-0 top-0 border-l border-t`} />
        <span className={`${corner} right-0 top-0 border-r border-t`} />
        <span className={`${corner} bottom-0 left-0 border-b border-l`} />
        <span className={`${corner} bottom-0 right-0 border-b border-r`} />
      </motion.div>

      <motion.div
        style={{ y, opacity: fade }}
        className="mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-center px-5 pb-28 pt-32 md:px-8"
      >
        <h1 className="font-display font-light uppercase leading-[0.94] tracking-[0.005em]">
          <MaskedText as="span" trigger="mount" delay={0.2} stagger={0.12} text="Nithish" className="block text-[clamp(2.9rem,10.5vw,6rem)]" />
          <MaskedText as="span" trigger="mount" delay={0.34} stagger={0.12} text="Ragav" className="block text-[clamp(2.9rem,10.5vw,6rem)]" />
          <MaskedText
            as="span"
            trigger="mount"
            delay={0.6}
            stagger={0.08}
            text="Narayana Shankar"
            className="mt-5 block text-[clamp(0.8rem,1.6vw,1.1rem)] font-normal tracking-[0.34em] text-primary"
          />
        </h1>

        <motion.div
          aria-hidden="true"
          className="mt-10 h-px w-24 origin-left bg-primary/70"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={t(0.9)}
        />

        <motion.p
          className="mt-8 max-w-[34rem] text-lg leading-relaxed text-foreground/80 md:text-xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={t(1.05)}
        >
          AI/ML engineer building agentic LLM systems, time-series forecasting models and computer vision pipelines. I
          turn real-world data into deployable, explainable AI across cloud and edge platforms.
        </motion.p>

        <motion.div
          className="mt-10 flex flex-col gap-3 sm:flex-row"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={t(1.2)}
        >
          <Magnetic>
            <Link href="#projects" className="btn-solid">
              View my work
            </Link>
          </Magnetic>
          <Magnetic>
            <Link href="#contact" className="btn-line">
              Contact me
            </Link>
          </Magnetic>
        </motion.div>
      </motion.div>

      <motion.div
        className="absolute inset-x-0 bottom-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={t(1.5)}
      >
        <div className="mx-auto flex max-w-6xl items-end justify-between gap-4 px-5 pb-8 md:px-8 md:pb-12">
          <p className="readout">Edmonton, AB · 53.55°N 113.49°W</p>
          <p className="readout hidden sm:block">
            <LocalTime /> MT
          </p>
          <Link href="#about" aria-label="Scroll to About" className="readout flex items-center gap-3 hover:text-primary">
            Scroll
            <span className="relative block h-10 w-px overflow-hidden bg-border">
              <span className="cue-line absolute inset-0 bg-primary" />
            </span>
          </Link>
        </div>
      </motion.div>
    </section>
  )
}
