"use client"
import { useReduced } from "./use-reduced"
import Image from "next/image"
import { useRef } from "react"
import { Download } from "lucide-react"
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion"
import { Reveal } from "./reveal"
import { Magnetic } from "./magnetic"
import { MaskedText } from "./masked-text"

const linkCls =
  "text-foreground underline decoration-primary/50 underline-offset-4 transition-colors duration-300 hover:text-primary hover:decoration-primary"

const profiles = [
  { label: "GitHub", href: "https://github.com/nnr2611" },
  { label: "Google Scholar", href: "https://scholar.google.ca/citations?user=a6fIFpMAAAAJ&hl=en" },
  { label: "ORCID", href: "https://orcid.org/0009-0008-4079-3670" },
]

const lead =
  "I’m an AI Engineer with a background in Electrical and Computer Engineering, focused on intelligent systems for real-world sustainability and data-centric problems."

function Word({ children, range, progress }: { children: string; range: [number, number]; progress: MotionValue<number> }) {
  const opacity = useTransform(progress, range, [0.16, 1])
  return (
    <>
      <motion.span style={{ opacity }}>{children}</motion.span>{" "}
    </>
  )
}

/** The lead sentence lights up word by word as you scroll through it. */
function ScrollLit({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null)
  const reduce = useReduced()
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.5"] })
  const words = text.split(" ")
  return (
    <p
      ref={ref}
      aria-label={text}
      className="font-display text-[clamp(1.5rem,3.1vw,2.5rem)] font-light leading-[1.25] tracking-[0.005em]"
    >
      {words.map((w, i) => (
        <Word
          key={i}
          range={reduce ? [0, 0.0001] : [i / words.length, (i + 1) / words.length]}
          progress={scrollYProgress}
        >
          {w}
        </Word>
      ))}
    </p>
  )
}

export function About() {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReduced()
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] })
  const imgY = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["-8%", "8%"])

  return (
    <section id="about" className="section">
      <MaskedText as="h2" text="About" className="section-title block" />

      <div ref={ref} className="mt-16 grid gap-14 md:mt-24 md:grid-cols-12 md:gap-14">
        <div className="md:col-span-4">
          <div className="md:sticky md:top-28">
            <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}>
            <motion.div
              className="relative aspect-[4/5] overflow-hidden rounded-[14px]"
              variants={{ hidden: { clipPath: "inset(100% 0 0 0)" }, show: { clipPath: "inset(0% 0 0 0)" } }}
              transition={reduce ? { duration: 0 } : { duration: 1.4, ease: [0.76, 0, 0.24, 1] }}
            >
              <motion.div className="absolute inset-0 scale-[1.18]" style={{ y: imgY }}>
                <Image
                  src="/images/me.jpg"
                  alt="Portrait of Nithish Ragav"
                  fill
                  sizes="(min-width: 768px) 30vw, 90vw"
                  className="object-cover object-top grayscale-[35%] contrast-[1.05]"
                />
              </motion.div>
              <div className="absolute inset-0 bg-gradient-to-t from-background/50 via-transparent to-transparent" />
            </motion.div>
            </motion.div>

            <Reveal delay={0.3}>
              <ul className="mt-6 flex flex-wrap gap-2" aria-label="Profiles">
                {profiles.map((p) => (
                  <li key={p.label}>
                    <a
                      href={p.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-line h-10 px-4"
                    >
                      {p.label}
                    </a>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>

        <div className="md:col-span-8 md:pl-6">
          <ScrollLit text={lead} />

          <div className="mt-14 max-w-[38rem] space-y-6 text-[1.02rem] leading-[1.8] text-muted-foreground">
            <Reveal as="p">
              My recent work spans{" "}
              <a href="https://github.com/nnr2611/Agentic_Insurance" target="_blank" rel="noopener noreferrer" className={linkCls}>agentic RAG for insurance</a>,{" "}
              <a href="https://github.com/nnr2611/Residential-Energy-Forecasting-LSTM-XGBoost-hybrid-model" target="_blank" rel="noopener noreferrer" className={linkCls}>energy</a> and{" "}
              <a href="https://github.com/nnr2611/Air-Pollution-prediction" target="_blank" rel="noopener noreferrer" className={linkCls}>air-quality forecasting</a>, and{" "}
              <a href="https://github.com/nnr2611/Efficient-3D-Human-Pose-Estimation-Using-Hourglass-Tokenizer-HoT-" target="_blank" rel="noopener noreferrer" className={linkCls}>3D human pose estimation</a>, always with an eye on what it takes to deploy.
            </Reveal>
            <Reveal as="p">
              My toolkit spans deep learning, GenAI, NLP and MLOps, including LangGraph, LangChain, HuggingFace, Azure OpenAI, PyTorch, TensorFlow and hybrid model architectures such as LSTM + XGBoost. Whether it’s smart energy forecasting, environmental risk prediction or ESG data automation, I like pairing technical rigor with human impact.
            </Reveal>
            <Reveal as="p">
              I thrive at the intersection of AI, transparency, and trust, designing solutions that are robust, explainable, and forward-thinking. I'm always exploring how to make AI not only smarter, but more socially responsible and practically deployable.
            </Reveal>
          </div>

          <div className="mt-12">
            <Magnetic>
              <a
                href="https://drive.google.com/uc?export=download&id=15sxhdInqMkfQRtVL6LHnOEL4MI1pdJBC"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-line"
              >
                <Download className="h-4 w-4" />
                Download my resume
              </a>
            </Magnetic>
          </div>
        </div>
      </div>
    </section>
  )
}
