import { ArrowRight, Blocks } from "lucide-react"
import Link from "next/link"

import { CopyButton } from "@/components/copy-button"
import { Button } from "@/components/ui/button"

const INSTALL_CMD = "npx shadcn@latest add https://shadcn.izakcode.com/r"
const COMPONENT_COUNT = 2

export default function HomePage() {
  return (
    <section className="hero-grid-bg flex flex-1 flex-col items-center justify-center px-6 py-24 md:py-32">
      {/* ── Badge ── */}
      <div className="hero-animate relative z-10 mb-8" style={{ animationDelay: "0ms" }}>
        <span className="bg-secondary text-secondary-foreground inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium tracking-wide">
          <Blocks className="text-accent-gold size-3.5" />
          {COMPONENT_COUNT} components available
        </span>
      </div>

      {/* ── Headline ── */}
      <h1
        className="hero-animate relative z-10 max-w-2xl text-center text-4xl leading-[1.1] font-bold tracking-tight md:text-5xl lg:text-6xl"
        style={{ animationDelay: "80ms" }}
      >
        Build forms <span className="text-accent-gold">faster</span>
        <br className="hidden sm:block" /> with battle-tested components
      </h1>

      {/* ── Description ── */}
      <p
        className="hero-animate text-muted-foreground relative z-10 mt-6 max-w-lg text-center text-base leading-relaxed md:text-lg"
        style={{ animationDelay: "160ms" }}
      >
        A curated shadcn/ui registry of form components built on{" "}
        <span className="text-foreground font-medium">react-hook-form</span>. Copy, paste, and ship.
      </p>

      {/* ── CTAs ── */}
      <div
        className="hero-animate relative z-10 mt-10 flex flex-col items-center gap-4 sm:flex-row"
        style={{ animationDelay: "240ms" }}
      >
        <Button asChild size="lg" className="gap-2">
          <Link href="/docs">
            Browse Components
            <ArrowRight className="size-4" />
          </Link>
        </Button>

        <div className="bg-secondary/60 flex items-center gap-2 rounded-lg border px-4 py-2.5">
          <code className="text-muted-foreground font-mono text-[13px]">{INSTALL_CMD}</code>
          <CopyButton value={INSTALL_CMD} />
        </div>
      </div>

      {/* ── Install hint ── */}
      <p
        className="hero-animate text-muted-foreground/60 relative z-10 mt-6 text-center text-xs"
        style={{ animationDelay: "320ms" }}
      >
        Requires shadcn CLI v4+
      </p>
    </section>
  )
}
