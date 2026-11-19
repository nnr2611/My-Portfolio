"use client"

import { MaskedText } from "./masked-text"
import { Reveal, Rule } from "./reveal"

const skills = [
  { category: "Programming & Scripting", items: ["Python", "SQL", "PySpark", "R", "Shell Script", "C/C++", "MATLAB"] },
  {
    category: "ML & Advanced Analytics",
    items: [
      "Predictive Modeling", "Time-Series Forecasting", "Classification", "Clustering", "Anomaly Detection",
      "Statistical Modeling", "Feature Engineering", "Model Evaluation", "Survival Analysis", "Experimental Design",
      "A/B Testing", "NLP", "Computer Vision", "Segmentation", "EDA",
    ],
  },
  {
    category: "ML & AI Frameworks",
    items: ["Scikit-learn", "XGBoost", "LightGBM", "TensorFlow", "PyTorch", "Keras", "OpenCV", "NLTK", "SpaCy", "Transformers (HF)"],
  },
  {
    category: "Generative AI & Agents",
    items: [
      "Anthropic Claude", "Azure OpenAI", "LangChain", "LangGraph", "RAG", "Embeddings", "Vector Databases",
      "Agentic AI", "Prompt Engineering", "LLM Evaluation", "QLoRA Fine-Tuning",
    ],
  },
  {
    category: "Databricks, Azure & Data Platforms",
    items: ["Databricks", "MLflow", "Microsoft Fabric", "Azure ML", "GCP", "AWS (S3, Lambda, SageMaker)"],
  },
  {
    category: "MLOps & LLMOps",
    items: ["MLflow", "CI/CD (GitHub Actions)", "Docker", "Terraform", "Airflow", "ETL/ELT Pipelines", "Monitoring", "Git", "GitHub", "Vercel"],
  },
  { category: "Databases", items: ["MySQL", "PostgreSQL", "DuckDB"] },
  {
    category: "Visualization & BI",
    items: ["Power BI", "Tableau", "Plotly", "Excel", "Streamlit", "Flask", "JupyterLab", "Google Colab", "VS Code", "PyCharm"],
  },
  {
    category: "Embedded & IoT Systems",
    items: [
      "Embedded C", "RTOS", "ESP8266", "LoRa", "RF Sensors", "GSM Modules", "Smart Meter Data",
      "Task Scheduling", "IoT App Development", "Sensor Integration",
    ],
  },
]

export function Skills() {
  return (
    <section id="skills" className="section">
      <MaskedText as="h2" text="Capabilities" className="section-title block" />
      <Reveal as="p" className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
        Technologies and frameworks I’ve worked with, from modelling and agents to the pipelines that carry them to production.
      </Reveal>

      <dl className="mt-16 md:mt-24">
        <Rule />
        {skills.map((s) => (
          <div key={s.category}>
            <Reveal>
              <div className="group grid gap-3 py-8 md:grid-cols-12 md:gap-10 md:py-9">
                <dt className="text-lg font-light tracking-tight text-foreground transition-colors duration-300 group-hover:text-primary md:col-span-4">
                  {s.category}
                </dt>
                <dd className="md:col-span-8">
                  <ul className="flex flex-wrap gap-x-6 gap-y-2 text-[0.95rem] text-muted-foreground">
                    {s.items.map((item) => (
                      <li key={item} className="transition-colors duration-300 hover:text-foreground">
                        {item}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            </Reveal>
            <Rule />
          </div>
        ))}
      </dl>
    </section>
  )
}
