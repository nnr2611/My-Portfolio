"use client"

import type React from "react"
import { useState } from "react"
import { ArrowUpRight, Send } from "lucide-react"
import emailjs from "emailjs-com"
import { MaskedText } from "./masked-text"
import { Magnetic } from "./magnetic"
import { Reveal } from "./reveal"

emailjs.init("bhi0ydvKNR5nz3gAj") // EmailJS public key

type Status = "idle" | "sending" | "sent" | "error"

const field =
  "w-full border-0 border-b border-input bg-transparent px-0 py-3 text-base text-foreground placeholder:text-muted-foreground/50 transition-colors duration-300 focus:border-primary focus:outline-none focus:ring-0"

export function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" })
  const [status, setStatus] = useState<Status>("idle")

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setStatus("sending")
    emailjs
      .send(
        (process.env.NEXT_PUBLIC_SERVICE_ID ?? process.env.SERVICE_ID)!,
        (process.env.NEXT_PUBLIC_TEMPLATE_ID ?? process.env.TEMPLATE_ID)!,
        formData,
        (process.env.NEXT_PUBLIC_PUBLIC_KEY ?? process.env.PUBLIC_KEY)!
      )
      .then(
        () => {
          setStatus("sent")
          setFormData({ name: "", email: "", subject: "", message: "" })
        },
        (error) => {
          console.error("FAILED...", error)
          setStatus("error")
        }
      )
  }

  return (
    <section id="contact" className="section">
      <MaskedText
        as="h2"
        text="Let’s talk."
        className="font-display block text-[clamp(2.6rem,9vw,6rem)] font-light uppercase leading-[0.95] tracking-[0.005em]"
      />
      <Reveal as="p" className="mt-8 max-w-md text-lg leading-relaxed text-muted-foreground">
        Have a project in mind or want to discuss potential opportunities? Feel free to reach out!
      </Reveal>

      <div className="mt-16 grid gap-16 md:mt-24 md:grid-cols-12 md:gap-14">
        <Reveal className="md:col-span-5">
          <dl className="space-y-9">
            <div>
              <dt className="readout">Email</dt>
              <dd className="mt-3">
                <Magnetic strength={0.15}>
                  <a
                    href="mailto:nithishragav2611@gmail.com"
                    className="group inline-flex items-center gap-2 text-xl text-foreground transition-colors duration-300 hover:text-primary md:text-2xl"
                  >
                    nithishragav2611@gmail.com
                    <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                </Magnetic>
              </dd>
            </div>
            <div>
              <dt className="readout">Location</dt>
              <dd className="mt-3 text-xl text-foreground md:text-2xl">Edmonton, AB, CA</dd>
            </div>
          </dl>
        </Reveal>

        <Reveal className="md:col-span-7" delay={0.1}>
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="grid gap-8 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="readout">Your name</label>
                <input id="name" name="name" value={formData.name} onChange={handleChange} placeholder="John Doe" required autoComplete="name" className={field} />
              </div>
              <div>
                <label htmlFor="email" className="readout">Your email</label>
                <input id="email" name="email" type="email" value={formData.email} onChange={handleChange} placeholder="john@example.com" required autoComplete="email" className={field} />
              </div>
            </div>
            <div>
              <label htmlFor="subject" className="readout">Subject</label>
              <input id="subject" name="subject" value={formData.subject} onChange={handleChange} placeholder="Project inquiry" required className={field} />
            </div>
            <div>
              <label htmlFor="message" className="readout">Message</label>
              <textarea id="message" name="message" value={formData.message} onChange={handleChange} placeholder="Tell me about your project..." rows={5} required className={`${field} resize-none`} />
            </div>

            <div className="flex flex-wrap items-center gap-5">
              <button type="submit" className="btn-solid disabled:opacity-60" disabled={status === "sending"}>
                <Send className="h-4 w-4" />
                {status === "sending" ? "Sending…" : "Send message"}
              </button>
              <p role="status" aria-live="polite" className="text-sm text-muted-foreground">
                {status === "sent" && "Message received. I’ll get back to you soon."}
                {status === "error" && "That didn’t go through. Please try again, or email me directly."}
              </p>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  )
}
