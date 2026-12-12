import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { EarlyAccessButton } from "@/components/early-access/early-access-button";
import { OperationsDashboard } from "@/components/dashboard/operations-dashboard";
import { OperatingLoop } from "@/components/sections/operating-loop";
import { Reveal } from "@/components/ui/reveal";
import { buttonClass } from "@/components/ui/button";

export function HeroSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="top" className="relative overflow-hidden pb-16 pt-14 sm:pb-20 sm:pt-20 lg:pb-24 lg:pt-24">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[900px] hero-grid opacity-80"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute left-1/2 top-[-420px] h-[720px] w-[980px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(79,70,229,0.055),transparent)]"
        aria-hidden="true"
      />

      <div className="container-wide relative">
        <div className="mx-auto max-w-[1080px] text-center">
          <Reveal>
            <a
              href="#product"
              className="group inline-flex items-center gap-2.5 rounded-full border border-line-strong bg-white/80 py-1.5 pl-2 pr-3.5 text-[11px] font-medium text-muted shadow-[0_1px_0_rgba(255,255,255,0.8)_inset] backdrop-blur transition-colors hover:border-ink/20 hover:text-ink sm:text-[12px]"
            >
              <span className="inline-flex items-center gap-1.5 rounded-full bg-ink px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.1em] text-white">
                <span className="h-1 w-1 rounded-full bg-[#8b8bff] animate-pulse-dot" />
                Early access
              </span>
              Building the operating system for service businesses
              <ArrowUpRight
                className="h-3.5 w-3.5 text-faint transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          </Reveal>

          <Reveal delay={0.06}>
            <h1 className="display-heading mt-7 text-[clamp(3.2rem,8.9vw,7.6rem)] text-ink sm:mt-9">
              Your business
              <br />
              <span className="relative inline-block">
                should run itself
                <span className="absolute -right-2 top-[0.18em] hidden h-2 w-2 rounded-full bg-accent sm:block" aria-hidden="true" />
                <span className="text-accent">.</span>
              </span>
            </h1>
          </Reveal>

          <Reveal delay={0.12}>
            <p className="mx-auto mt-7 max-w-[660px] text-[16px] leading-7 text-muted sm:text-[18px] sm:leading-8">
              Kloyya manages the daily operations of service businesses — from customer requests and bookings
              to worker coordination, job completion and payments.
            </p>
          </Reveal>

          <Reveal delay={0.18}>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <EarlyAccessButton size="lg" source="hero" className="w-full sm:w-auto">
                Get early access
              </EarlyAccessButton>
              <a
                href="#how-it-works"
                className={buttonClass({ variant: "secondary", size: "lg", className: "w-full sm:w-auto" })}
              >
                See how it works
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.24}>
            <div className="mt-9 flex flex-col items-center gap-3 sm:mt-10">
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-line-strong sm:w-12" />
                <p className="text-[13px] font-medium tracking-[-0.01em] text-ink sm:text-sm">
                  Less managing. More running your business.
                </p>
                <span className="h-px w-8 bg-line-strong sm:w-12" />
              </div>
              <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-faint">
                Designed for cleaning, maintenance, trades, construction and home services
              </p>
            </div>
          </Reveal>
        </div>

        <motion.div
          className="relative mx-auto mt-12 max-w-[1180px] sm:mt-16 lg:mt-20"
          initial={reduceMotion ? false : { opacity: 0, y: 34, scale: 0.992 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="pointer-events-none absolute -inset-x-6 -bottom-10 top-16 -z-10 rounded-[48px] bg-gradient-to-b from-transparent via-paper-deep/60 to-transparent blur-2xl" />

          <OperationsDashboard />
        </motion.div>

        <OperatingLoop />
      </div>
    </section>
  );
}
