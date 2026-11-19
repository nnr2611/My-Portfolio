"use client"

import { useReduced } from "./use-reduced"
import Image from "next/image"
import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { MaskedText } from "./masked-text"
import { Reveal } from "./reveal"

const sections = [
  {
    title: "Wanderlust & Lens",
    items: ["Photography", "Travelling"],
    description: "Capturing moments and chasing horizons through travel and photography.",
    image: "/images/travel_photo.jpg",
  },
  {
    title: "Soul Food & Stove Time",
    items: ["Cooking"],
    description: "Creating comfort on a plate, my way of winding down.",
    image: "/images/cooking_time.png",
  },
  {
    title: "Digital Realms",
    items: ["RPG Games"],
    description: "Escaping into immersive RPGs and fantastical adventures.",
    image: "/images/games_i_play.png",
  },
  {
    title: "Stories & Screens",
    items: ["Manga", "Webtoons", "Anime", "K-Dramas", "English Series"],
    description: "I get lost in stories: flipping manga, bingeing anime, and exploring great dramas.",
    image: "/images/story_binge.png",
  },
  {
    title: "Sounds of My World",
    items: ["Instrumental", "Soundtracks", "Pop", "R&B"],
    description: "Life is better with a soundtrack, from orchestral scores to chill pop and R&B.",
    image: "/images/music_wave.png",
  },
]

type Item = (typeof sections)[number]

function Tile({ s, ratio }: { s: Item; ratio: string }) {
  const reduce = useReduced()
  return (
    <Reveal as="article" className="group">
      <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}>
      <motion.div
        className={`relative overflow-hidden rounded-[14px] ${ratio}`}
        variants={{ hidden: { clipPath: "inset(0 0 100% 0)" }, show: { clipPath: "inset(0 0 0% 0)" } }}
        transition={reduce ? { duration: 0 } : { duration: 1.3, ease: [0.76, 0, 0.24, 1] }}
      >
        <Image
          src={s.image}
          alt={s.title}
          fill
          sizes="(min-width: 768px) 33vw, 90vw"
          className="object-cover grayscale-[40%] transition-[transform,filter] duration-[900ms] ease-out group-hover:scale-[1.05] group-hover:grayscale-0"
        />
      </motion.div>
      </motion.div>
      <h3 className="mt-5 text-xl font-light tracking-tight">{s.title}</h3>
      <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">{s.description}</p>
      <p className="readout mt-4 normal-case tracking-[0.06em]">{s.items.join(" · ")}</p>
    </Reveal>
  )
}

export function Whoami() {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReduced()
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] })
  const up = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [70, -70])
  const down = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [-40, 40])

  return (
    <section id="whoami" className="section">
      <MaskedText as="h2" text="Beyond work" className="section-title block" />
      <Reveal as="p" className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
        Photography. Cooking. Exploring new places. Bingeing anime, webtoons & series. Immersing in RPGs. Letting music carry the mood.
      </Reveal>

      <div ref={ref} className="mt-16 grid gap-x-8 gap-y-14 md:mt-24 md:grid-cols-3">
        {/* three columns drift at different speeds on desktop */}
        <motion.div style={{ y: up }} className="space-y-14 md:space-y-20">
          <Tile s={sections[0]} ratio="aspect-[4/5]" />
          <Tile s={sections[3]} ratio="aspect-[4/3]" />
        </motion.div>
        <motion.div style={{ y: down }} className="space-y-14 md:space-y-20 md:pt-24">
          <Tile s={sections[1]} ratio="aspect-[3/4]" />
          <Tile s={sections[4]} ratio="aspect-square" />
        </motion.div>
        <motion.div style={{ y: up }} className="space-y-14 md:space-y-20 md:pt-12">
          <Tile s={sections[2]} ratio="aspect-[4/5]" />
        </motion.div>
      </div>
    </section>
  )
}
