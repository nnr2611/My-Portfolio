"use client"
import { useReduced } from "./use-reduced"
import Image from "next/image"
import { useRef, useState } from "react"
import { ArrowUpRight, Plus } from "lucide-react"
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion"
import { MaskedText } from "./masked-text"
import { Reveal, Rule } from "./reveal"

type Project = {
  title: string
  description: string
  image: string
  tags: string[]
  githubUrl?: string
  liveUrl?: string
}

const projects: Project[] = [
  {
    title: "Agentic Insurance Benefit Predictor",
    description:
      "Agentic RAG pipeline (LangGraph + LangSmith) that reads unstructured insurance documents and estimates property-management benefits. FAISS/Pinecone retrieval feeds an ensemble of fine-tuned GPT-4o, QLoRA-tuned Llama 3.1 and Random Forest, improving benefit estimation accuracy by 15%.",
    image: "/images/insurance-ai.png",
    tags: ["LangGraph", "RAG", "LangSmith", "FAISS", "Pinecone", "QLoRA", "Llama 3.1", "GPT-4o"],
    githubUrl: "https://github.com/nnr2611/Agentic_Insurance",
  },
  {
    title: "chatlab: Local-First Chat Export Analytics",
    description:
      "Python toolkit that turns message exports into one self-contained, multi-page HTML dashboard: reply and initiation behaviour, conversation lifetime (Kaplan-Meier), churn model, plus optional GPU topics, emotions and intent. Pluggable connectors map any source to a standard DuckDB schema; all analysis runs on your machine, with a share-safe mode that hashes names and drops text.",
    image: "/images/chat-analytics.svg",
    tags: ["Python", "DuckDB", "Plotly", "Survival Analysis", "Sentence Transformers", "Pytest"],
    githubUrl: "https://github.com/nnr2611/chat-export-analytics",
  },
  {
    title: "MealPrep Deals",
    description:
      "Turns your recipe books into a weekly batch-cook plan priced against live Canadian flyer deals. Claude extracts recipes and drafts the plan, while cost, calories and the shopping list are computed in code, never by the LLM. FastAPI backend, deployable on Vercel.",
    image: "/images/mealprep.svg",
    tags: ["Python", "FastAPI", "Claude API", "Vercel", "Pytest"],
    githubUrl: "https://github.com/nnr2611/mealprep-deals-main",
  },
  {
    title: "Efficient 3D Human Pose Estimation (HoT-style)",
    description:
      "Compact transformer that lifts 2D keypoints to 3D poses on Human3.6M. Prunes temporal tokens mid-network and recovers the full sequence with cross-attention, cutting compute versus the full-token baseline. Re-implementation of the Hourglass Tokenizer idea.",
    image: "/images/hot-pose.svg",
    tags: ["PyTorch", "Transformers", "Computer Vision", "Human3.6M", "MediaPipe"],
    githubUrl: "https://github.com/nnr2611/Efficient-3D-Human-Pose-Estimation-Using-Hourglass-Tokenizer-HoT-",
  },
  {
    title: "Residential Energy Forecasting (LSTM + XGBoost)",
    description:
      "Hybrid LSTM-XGBoost model with clustering and transfer learning to forecast household power load from smart meter data. Improved forecast accuracy by over 75% and reduced sMAPE, MAE and RMSE.",
    image: "/images/rlf.png",
    tags: ["Python", "TensorFlow", "XGBoost", "Transfer Learning", "Smart Meter"],
    githubUrl: "https://github.com/nnr2611/Residential-Energy-Forecasting-LSTM-XGBoost-hybrid-model",
  },
  {
    title: "Beijing Air Pollution Prediction",
    description:
      "Forecasts PM2.5 and other particulate levels 24 hours to 7 days ahead from the Beijing multi-site air quality dataset. Combines LSTM temporal modelling with XGBoost regression, compared against baselines, with an interactive Streamlit dashboard for forecasts, error analysis and feature importance.",
    image: "/images/air-pollution.svg",
    tags: ["LSTM", "XGBoost", "Time Series", "Streamlit", "Scikit-learn"],
    githubUrl: "https://github.com/nnr2611/Air-Pollution-prediction",
  },
  {
    title: "Switched Reluctance Motor Controller",
    description:
      "Compact hysteresis motor controller that removes torque ripple and pushes SRM efficiency beyond 85%. Won Best Final Year Project.",
    image: "/images/srm.jpg",
    tags: ["Embedded Systems", "Motor Control", "MATLAB", "Hardware Design"],
    githubUrl: "https://github.com/nnr2611/SRM_Hysteresis_Controller",
  },
  {
    title: "IoT Kitchen Fire Prevention",
    description:
      "Infrared (GridEYE) sensor system that detects human absence near an active gas stove and alerts users to prevent fire hazards.",
    image: "/images/iot-fire.jpg",
    tags: ["IoT", "Infrared Sensors", "Embedded C", "Python"],
    githubUrl: "https://github.com/nnr2611/GridEye_py_and_C",
  },
  {
    title: "Formula Bharat Electric Car",
    description:
      "Designed and fabricated an electric vehicle for FSEV 2020 using a BLDC motor and CAN bus controller, with a focus on safety and performance.",
    image: "/images/formula-ev.jpg",
    tags: ["Electric Vehicles", "CAN Bus", "Embedded Systems", "Battery Systems"],
  },
  {
    title: "Arduino Fitness Tracker",
    description:
      "Step counter and calorie tracker on an Arduino UNO with an accelerometer, with custom movement logic and real-time metrics on an OLED display.",
    image: "/images/fitness.png",
    tags: ["Arduino", "C++", "Accelerometer", "OLED Display"],
    githubUrl: "https://github.com/nnr2611/fitness-tracker",
  },
]

const FEATURED = 3
const featured = projects.slice(0, FEATURED)
const archive = projects.slice(FEATURED)

function Tags({ tags }: { tags: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Technologies">
      {tags.map((t) => (
        <li key={t} className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground">
          {t}
        </li>
      ))}
    </ul>
  )
}

function Links({ p }: { p: Project }) {
  if (!p.githubUrl && !p.liveUrl) return null
  return (
    <div className="flex gap-6">
      {p.liveUrl && (
        <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="link-arrow">
          Live demo <ArrowUpRight className="h-4 w-4" />
        </a>
      )}
      {p.githubUrl && (
        <a href={p.githubUrl} target="_blank" rel="noopener noreferrer" className="link-arrow">
          Source on GitHub <ArrowUpRight className="h-4 w-4" />
        </a>
      )}
    </div>
  )
}

/** Featured projects: panels stack as you scroll, each receding as the next slides over it. */
function Panel({ p, i, progress }: { p: Project; i: number; progress: MotionValue<number> }) {
  const reduce = useReduced()
  const last = i === FEATURED - 1
  const end = (i + 1) / FEATURED
  const scale = useTransform(progress, [end - 0.26, end], [1, reduce || last ? 1 : 0.93])
  const dim = useTransform(progress, [end - 0.26, end], [0, reduce || last ? 0 : 0.55])

  return (
    <div className={`md:sticky ${last ? "" : "mb-10 md:mb-[16vh]"}`} style={{ top: `calc(5.5rem + ${i * 18}px)` }}>
      <motion.article
        style={{ scale }}
        className="relative grid origin-top gap-8 overflow-hidden rounded-[16px] border border-border bg-card p-6 md:min-h-[min(540px,68vh)] md:grid-cols-12 md:gap-12 md:p-12"
      >
        <div className="order-2 flex flex-col md:order-1 md:col-span-6">
          <h3 className="font-display text-[clamp(1.5rem,2.8vw,2.3rem)] font-light uppercase leading-[1.1] tracking-[0.005em]">
            {p.title}
          </h3>
          <p className="mt-5 text-[0.98rem] leading-[1.75] text-muted-foreground">{p.description}</p>
          <div className="mt-6">
            <Tags tags={p.tags} />
          </div>
          <div className="mt-auto pt-8">
            <Links p={p} />
          </div>
        </div>
        <div className="order-1 md:order-2 md:col-span-6">
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-border bg-background md:aspect-auto md:h-full">
            <Image src={p.image} alt={`${p.title}: project visual`} fill sizes="(min-width: 768px) 40vw, 90vw" className="object-contain p-4" />
          </div>
        </div>
        <motion.div aria-hidden="true" style={{ opacity: dim }} className="pointer-events-none absolute inset-0 bg-background" />
      </motion.article>
    </div>
  )
}

function Featured() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] })
  return (
    <div ref={ref} className="relative">
      {featured.map((p, i) => (
        <Panel key={p.title} p={p} i={i} progress={scrollYProgress} />
      ))}
    </div>
  )
}

/** The rest of the work: an index where hovering floats a preview that follows the cursor. */
function Archive() {
  const [open, setOpen] = useState<number | null>(null)
  const [hover, setHover] = useState<number | null>(null)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 260, damping: 28, mass: 0.4 })
  const sy = useSpring(my, { stiffness: 260, damping: 28, mass: 0.4 })
  const x = useTransform(sx, (v) => v + 32)
  const y = useTransform(sy, (v) => v - 100)
  const showPreview = hover !== null && hover !== open

  return (
    <div
      onPointerMove={(e) => {
        mx.set(e.clientX)
        my.set(e.clientY)
      }}
      onPointerLeave={() => setHover(null)}
    >
      <div className="flex items-end justify-between">
        <h3 className="font-display text-[clamp(1.3rem,2.4vw,1.8rem)] font-light uppercase tracking-[0.02em]">More work</h3>
        <p className="readout">{archive.length} projects</p>
      </div>
      <div className="mt-8">
        <Rule />
        {archive.map((p, i) => {
          const isOpen = open === i
          return (
            <div key={p.title}>
              <button
                data-cursor
                className="group flex w-full items-center justify-between gap-6 py-6 text-left"
                aria-expanded={isOpen}
                onClick={() => setOpen(isOpen ? null : i)}
                onPointerEnter={(e) => e.pointerType === "mouse" && setHover(i)}
              >
                <span
                  className={`text-[clamp(1.15rem,2.3vw,1.7rem)] font-light tracking-tight transition-[color,transform] duration-500 ease-out group-hover:translate-x-2 ${
                    hover !== null && hover !== i ? "text-foreground/35" : "text-foreground"
                  }`}
                >
                  {p.title}
                </span>
                <span className="flex items-center gap-5">
                  <span className="readout hidden lg:block">{p.tags.slice(0, 3).join(" · ")}</span>
                  <Plus
                    className={`h-5 w-5 shrink-0 text-muted-foreground transition-transform duration-500 ${isOpen ? "rotate-45 text-primary" : ""}`}
                  />
                </span>
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="grid gap-8 pb-10 md:grid-cols-12 md:gap-12">
                      <div className="md:col-span-7">
                        <p className="max-w-[36rem] text-[0.98rem] leading-[1.75] text-muted-foreground">{p.description}</p>
                        <div className="mt-6">
                          <Tags tags={p.tags} />
                        </div>
                        <div className="mt-7">
                          <Links p={p} />
                        </div>
                      </div>
                      <div className="md:col-span-5">
                        <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-border bg-card">
                          <Image src={p.image} alt={`${p.title}: project visual`} fill sizes="(min-width: 768px) 30vw, 90vw" className="object-contain p-3" />
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
              <Rule />
            </div>
          )
        })}
      </div>

      <AnimatePresence>
        {showPreview && (
          <motion.div
            aria-hidden="true"
            key="preview"
            style={{ x, y }}
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.25 }}
            className="pointer-events-none fixed left-0 top-0 z-30 hidden h-52 w-72 overflow-hidden rounded-xl border border-border bg-card md:block"
          >
            <Image src={archive[hover!].image} alt="" fill sizes="288px" className="object-contain p-3" />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export function Projects() {
  return (
    <section id="projects" className="section">
      <MaskedText as="h2" text="Selected work" className="section-title block" />
      <Reveal as="p" className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
        Selected work in applied AI, machine learning and embedded systems. Each project links to its source on GitHub.
      </Reveal>

      <div className="mt-16 md:mt-24">
        <Featured />
      </div>
      <div className="mt-28 md:mt-40">
        <Archive />
      </div>
    </section>
  )
}
