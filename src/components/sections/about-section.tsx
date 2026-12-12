import { ArrowUpRight } from "lucide-react";
import { KloyyaMark } from "@/components/ui/logo";
import { Reveal } from "@/components/ui/reveal";
import { SectionLabel } from "@/components/ui/section-label";

const principles = [
  {
    number: "01",
    title: "Accountable by design",
    description:
      "Automation should make operations more legible, not less. Every action has a record, a reason and an owner.",
  },
  {
    number: "02",
    title: "Human control",
    description:
      "The owner sets the rules and keeps the decisions that matter. Kloyya handles the routine work in between.",
  },
  {
    number: "03",
    title: "Built to execute",
    description:
      "Not another dashboard that describes the work. A system designed to move it forward — reliably, and at the scale of a real business.",
  },
];

export function AboutSection() {
  return (
    <section id="about" className="relative overflow-hidden border-y border-line bg-white py-20 sm:py-24 lg:py-32">
      <div className="pointer-events-none absolute right-[-120px] top-[-80px] opacity-[0.06]" aria-hidden="true">
        <KloyyaMark className="h-[440px] w-[440px]" />
      </div>

      <div className="container-wide relative">
        <Reveal>
          <SectionLabel index="06">About Kloyya</SectionLabel>
        </Reveal>

        <div className="mt-8 grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <div>
            <Reveal delay={0.04}>
              <h2 className="section-heading max-w-[680px] text-[clamp(2.35rem,5.3vw,4.35rem)] text-ink">
                We’re building the layer between a service business and the work it does every day.
              </h2>
            </Reveal>
            <Reveal delay={0.12}>
              <div className="mt-7 max-w-[520px] space-y-4 text-[15px] leading-7 text-muted">
                <p>
                  Software for service businesses has spent twenty years getting better at recording work.
                  It has not taken responsibility for the work itself.
                </p>
                <p>
                  Kloyya is an independent technology company building an operating system that can execute
                  the everyday operation: receive the request, prepare the quote, book the job, coordinate the
                  person, watch the work and collect the payment.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.18}>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-line bg-paper px-3 py-1.5 font-mono text-[8px] uppercase tracking-[0.08em] text-muted">
                  <span className="h-1 w-1 rounded-full bg-accent" />
                  Independent
                </span>
                <span className="inline-flex items-center gap-2 rounded-full border border-line bg-paper px-3 py-1.5 font-mono text-[8px] uppercase tracking-[0.08em] text-muted">
                  <span className="h-1 w-1 rounded-full bg-accent" />
                  In active development
                </span>
                <a
                  href="mailto:hello@kloyya.com"
                  className="inline-flex items-center gap-1.5 text-[11px] font-medium text-ink underline decoration-line-strong underline-offset-4 transition-colors hover:decoration-ink"
                >
                  Talk to the team
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>
            </Reveal>
          </div>

          <div className="lg:pt-2">
            <div className="border-t border-line">
              {principles.map((principle, index) => (
                <Reveal key={principle.number} delay={0.05 * index}>
                  <div className="grid gap-4 border-b border-line py-6 sm:grid-cols-[34px_1fr] sm:gap-5">
                    <span className="font-mono text-[9px] tracking-[0.1em] text-faint">{principle.number}</span>
                    <div>
                      <h3 className="text-[15px] font-semibold tracking-[-0.02em] text-ink">{principle.title}</h3>
                      <p className="mt-2 text-[13px] leading-6 text-muted">{principle.description}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
            <p className="mt-5 font-mono text-[8px] uppercase tracking-[0.12em] text-faint">
              The operating system for service businesses
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
