import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { Skills } from "@/components/skills"
import { Projects } from "@/components/projects"
import { Publications } from "@/components/publications"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"
import { Whoami } from "@/components/whoami"

export default function Home() {
  return (
    <div className="relative z-10">
      <Header />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Publications />
        <Whoami />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
