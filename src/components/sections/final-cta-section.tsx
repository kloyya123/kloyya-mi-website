import { ArrowUpRight, Check, Sparkles } from "lucide-react";
import { EarlyAccessForm } from "@/components/early-access/early-access-form";
import { Reveal } from "@/components/ui/reveal";
import { SectionLabel } from "@/components/ui/section-label";

const assurances = ["Founder-led onboarding", "Direct input into the product", "No commitment or card required"];

export function FinalCtaSection() {
  return (
    <section id="early-access" className="py-20 sm:py-24 lg:py-32">
      <div className="container-wide">
        <Reveal>
          <div className="relative overflow-hidden rounded-[28px] bg-ink px-5 py-10 text-white shadow-float sm:px-8 sm:py-12 lg:px-12 lg:py-14">
            <div className="pointer-events-none absolute inset-0 dark-grid opacity-60" aria-hidden="true" />
            <div
              className="pointer-events-none absolute bottom-[-260px] left-[-100px] h-[520px] w-[520px] rounded-full bg-[radial-gradient(closest-side,rgba(99,102,241,0.18),transparent)]"
              aria-hidden="true"
            />

            <div className="relative grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-14">
              <div>
                <SectionLabel index="09" inverse>
                  Early access
                </SectionLabel>

                <h2 className="section-heading mt-7 max-w-[560px] text-[clamp(2.2rem,4.7vw,3.9rem)] text-white">
                  Stop managing every task. Start running your business.
                </h2>

                <p className="mt-5 max-w-[460px] text-[14px] leading-6 text-white/55">
                  Let Kloyya handle the daily operations while you focus on growing your business.
                </p>

                <ul className="mt-7 space-y-2.5">
                  {assurances.map((item) => (
                    <li key={item} className="flex items-center gap-2.5 text-[12px] text-white/70">
                      <span className="flex h-5 w-5 items-center justify-center rounded-full border border-white/12 bg-white/[0.05]">
                        <Check className="h-2.5 w-2.5 text-[#a5a3ff]" aria-hidden="true" />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="mt-9 flex flex-wrap items-center gap-4 border-t border-white/10 pt-5">
                  <a
                    href="mailto:hello@kloyya.com"
                    className="inline-flex items-center gap-1.5 text-[11px] font-medium text-white/60 transition-colors hover:text-white"
                  >
                    hello@kloyya.com
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </a>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[8px] uppercase tracking-[0.1em] text-white/30">
                    <Sparkles className="h-2.5 w-2.5" aria-hidden="true" />
                    Small cohort · onboarding now
                  </span>
                </div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white p-5 text-ink shadow-[0_28px_90px_rgba(0,0,0,0.28)] sm:p-6 lg:p-7">
                <div className="flex items-center justify-between border-b border-line pb-4">
                  <div>
                    <span className="eyebrow text-accent">Request access</span>
                    <h3 className="mt-1.5 text-[20px] font-semibold tracking-[-0.035em] text-ink">
                      Tell us about your business.
                    </h3>
                  </div>
                  <span className="hidden rounded-full border border-line bg-paper px-2 py-1 font-mono text-[7px] uppercase tracking-[0.06em] text-faint sm:inline">
                    No card
                  </span>
                </div>

                <div className="pt-5">
                  <EarlyAccessForm source="final-cta" />
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
