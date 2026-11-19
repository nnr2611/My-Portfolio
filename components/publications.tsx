"use client"
import { ArrowUpRight } from "lucide-react"
import { MaskedText } from "./masked-text"
import { Reveal, Rule } from "./reveal"

const papers = [
  {
    title: "Forecasting of Sea Surface Temperature using Machine Learning and its Applications",
    journal: "Journal of Earth System Science (Springer)",
    date: "Jan 2025",
    doi: "https://doi.org/10.1007/s12040-024-02483-0",
    summary:
      "Developed LSTM and ConvLSTM models for accurate 7-day sea surface temperature forecasting (0.2°C MAE). Ensemble learning improved reliability by 25%, supporting applications like cyclone prediction and sustainable fishing zones.",
    tags: ["Time Series", "LSTM", "Environmental Forecasting", "Deep Learning"],
  },
  {
    title: "Mathematical Models for Predicting COVID-19 Pandemic: A Review",
    journal: "Journal of Physics: Conference Series (IOP)",
    date: "Mar 2021",
    doi: "https://iopscience.iop.org/article/10.1088/1742-6596/1797/1/012009",
    summary:
      "Reviewed and compared 5 epidemic models (Gaussian, SIRD, SEIRD, θ-SEIHRD) with predictive accuracy up to 95%. Provided insights for real-world policymaking, cited 57+ times in global public health modeling research.",
    tags: ["Epidemiology", "Public Health AI", "Modeling", "COVID-19"],
  },
]

export function Publications() {
  return (
    <section id="publications" className="section">
      <MaskedText as="h2" text="Publications" className="section-title block" />

      <div className="mt-16 md:mt-24">
        <Rule />
        {papers.map((p) => (
          <div key={p.title}>
            <Reveal>
              <article className="group grid gap-6 py-12 md:grid-cols-12 md:gap-12 md:py-16">
                <div className="md:col-span-3">
                  <p className="readout">{p.date}</p>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{p.journal}</p>
                </div>
                <div className="md:col-span-9">
                  <h3 className="font-display text-[clamp(1.4rem,2.6vw,2.1rem)] font-light leading-[1.2] tracking-[0.005em] transition-colors duration-500 group-hover:text-primary">
                    {p.title}
                  </h3>
                  <p className="mt-5 max-w-[40rem] text-[0.98rem] leading-[1.75] text-muted-foreground">{p.summary}</p>
                  <ul className="mt-6 flex flex-wrap gap-2" aria-label="Topics">
                    {p.tags.map((t) => (
                      <li key={t} className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground">
                        {t}
                      </li>
                    ))}
                  </ul>
                  <a href={p.doi} target="_blank" rel="noopener noreferrer" className="link-arrow mt-8">
                    Read the full paper
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                </div>
              </article>
            </Reveal>
            <Rule />
          </div>
        ))}
      </div>
    </section>
  )
}
