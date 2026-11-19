import Link from "next/link"
import { ArrowUp, Github, Linkedin } from "lucide-react"

export function Footer() {
  return (
    <footer className="relative border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-5 py-10 md:flex-row md:px-8">
        <p className="readout normal-case tracking-[0.04em]">
          © {new Date().getFullYear()} Nithish Ragav Narayana Shankar
        </p>
        <div className="flex items-center gap-1">
          <Link
            href="https://github.com/nnr2611"
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-11 w-11 items-center justify-center rounded-full text-muted-foreground transition-colors duration-300 hover:text-primary"
          >
            <Github className="h-5 w-5" />
            <span className="sr-only">GitHub</span>
          </Link>
          <Link
            href="https://linkedin.com/in/nithish-ragav-narayana-shankar-6a1a491a5"
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-11 w-11 items-center justify-center rounded-full text-muted-foreground transition-colors duration-300 hover:text-primary"
          >
            <Linkedin className="h-5 w-5" />
            <span className="sr-only">LinkedIn</span>
          </Link>
          <Link
            href="#hero"
            className="ml-3 flex h-11 items-center gap-2 text-sm text-muted-foreground transition-colors duration-300 hover:text-primary"
          >
            Back to top <ArrowUp className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </footer>
  )
}
