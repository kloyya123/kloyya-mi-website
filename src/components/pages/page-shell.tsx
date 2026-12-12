import { ArrowLeft, ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { Logo } from "@/components/ui/logo";
import { RouteLink } from "@/lib/router";

export function PageShell({
  eyebrow,
  title,
  intro,
  children,
  aside,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  children: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <div className="flex min-h-dvh flex-col bg-paper">
      <header className="border-b border-line bg-paper/80 backdrop-blur">
        <div className="container-wide flex h-[68px] items-center justify-between">
          <RouteLink href="/" aria-label="Kloyya home" className="rounded-lg">
            <Logo markClassName="h-[30px] w-[30px]" wordmarkClassName="text-[20px]" />
          </RouteLink>
          <RouteLink
            href="/"
            className="inline-flex items-center gap-2 text-[12px] font-medium text-muted transition-colors hover:text-ink"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Back to home
          </RouteLink>
        </div>
      </header>

      <main id="main" className="flex-1">
        <div className="container-wide py-14 sm:py-20">
          <div className="mx-auto max-w-[860px]">
            <span className="eyebrow text-accent">{eyebrow}</span>
            <h1 className="mt-4 text-[clamp(2.4rem,5.5vw,4.2rem)] font-medium leading-[1.02] tracking-[-0.05em] text-ink">
              {title}
            </h1>
            {intro && <p className="mt-5 max-w-[620px] text-[15px] leading-7 text-muted">{intro}</p>}
            <div className="mt-10 h-px w-full bg-line" />
            <div className={aside ? "grid gap-10 lg:grid-cols-[1fr_300px] lg:gap-16" : "max-w-[680px]"}>
              <div>{children}</div>
              {aside && <aside className="lg:pt-1">{aside}</aside>}
            </div>
          </div>
        </div>
      </main>

      <footer className="border-t border-line">
        <div className="container-wide flex flex-col gap-3 py-6 sm:flex-row sm:items-center sm:justify-between">
          <span className="font-mono text-[8px] uppercase tracking-[0.1em] text-faint">
            © {new Date().getFullYear()} Kloyya. All rights reserved.
          </span>
          <div className="flex items-center gap-5">
            <RouteLink
              href="/privacy"
              className="font-mono text-[8px] uppercase tracking-[0.1em] text-faint transition-colors hover:text-ink"
            >
              Privacy
            </RouteLink>
            <RouteLink
              href="/terms"
              className="font-mono text-[8px] uppercase tracking-[0.1em] text-faint transition-colors hover:text-ink"
            >
              Terms
            </RouteLink>
            <a
              href="mailto:hello@kloyya.com"
              className="inline-flex items-center gap-1 font-mono text-[8px] uppercase tracking-[0.1em] text-faint transition-colors hover:text-ink"
            >
              Contact
              <ArrowUpRight className="h-2.5 w-2.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
