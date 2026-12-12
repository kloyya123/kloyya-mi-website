import { Check, GitBranch, Layers3, ShieldCheck, Sparkles } from "lucide-react";
import { KloyyaMark } from "@/components/ui/logo";
import { Reveal } from "@/components/ui/reveal";
import { SectionLabel } from "@/components/ui/section-label";

const engines = [
  {
    number: "01",
    name: "Job Engine",
    code: "ENGINE_JOB",
    flow: "request → complete",
    description:
      "Manages every job from first request to signed-off completion. Maintains one source of truth for status, notes and proof of work.",
    tags: ["Lifecycle", "Proof of work", "Exceptions"],
  },
  {
    number: "02",
    name: "Pricing Engine",
    code: "ENGINE_PRICING",
    flow: "rules → quote",
    description:
      "Turns services, rates and business rules into consistent quotes. Tracks cost and margin signals as the job changes.",
    tags: ["Rate cards", "Rules", "Margin"],
  },
  {
    number: "03",
    name: "Workflow Engine",
    code: "ENGINE_WORKFLOW",
    flow: "constraints → plan",
    description:
      "Coordinates bookings, people and tasks. Applies availability, skills, travel and priority constraints before work is committed.",
    tags: ["Scheduling", "Dispatch", "Constraints"],
  },
  {
    number: "04",
    name: "Monitoring Engine",
    code: "ENGINE_MONITORING",
    flow: "signals → action",
    description:
      "Watches the operation for delays, missed tasks and exceptions. Raises issues before they become customer problems.",
    tags: ["Delays", "Check-ins", "Escalation"],
  },
  {
    number: "05",
    name: "Payment Engine",
    code: "ENGINE_PAYMENT",
    flow: "invoice → settled",
    description:
      "Moves completed work to invoice, tracks payment status and follows up on outstanding balances with the right level of firmness.",
    tags: ["Invoicing", "Reminders", "Status"],
  },
];

export function ArchitectureSection() {
  return (
    <section id="architecture" className="border-y border-line bg-white py-20 sm:py-24 lg:py-32">
      <div className="container-wide">
        <Reveal>
          <SectionLabel index="04">The architecture</SectionLabel>
        </Reveal>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-end lg:gap-16">
          <Reveal delay={0.04}>
            <h2 className="section-heading max-w-[650px] text-[clamp(2.35rem,5.3vw,4.35rem)] text-ink">
              One system. Every daily operation.
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="max-w-[450px] text-[15px] leading-7 text-muted lg:pb-1">
              Kloyya is built as an operating layer, not a collection of disconnected tools. Five engines
              share context, rules and a single operational record.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.08}>
          <div className="mt-12 overflow-hidden rounded-[26px] border border-line-strong bg-white shadow-soft lg:mt-16">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-[#fcfcfa] px-4 py-3 sm:px-5">
              <div className="flex items-center gap-2.5">
                <Layers3 className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
                <span className="font-mono text-[9px] uppercase tracking-[0.13em] text-muted">
                  Kloyya operations layer
                </span>
                <span className="hidden rounded-full border border-line bg-white px-2 py-0.5 font-mono text-[8px] text-faint sm:inline">
                  v1.0
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-1.5 font-mono text-[8px] uppercase tracking-[0.1em] text-success">
                  <span className="h-1.5 w-1.5 rounded-full bg-success animate-pulse-dot" />
                  All engines running
                </span>
                <span className="hidden font-mono text-[8px] uppercase tracking-[0.1em] text-faint sm:inline">
                  Event-driven
                </span>
              </div>
            </div>

            <div className="grid lg:grid-cols-[0.82fr_1.18fr]">
              <div className="relative overflow-hidden border-b border-white/10 bg-ink p-6 text-white sm:p-8 lg:border-b-0 lg:border-r">
                <div className="pointer-events-none absolute inset-0 dark-grid opacity-60" aria-hidden="true" />

                <div className="relative">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-white/35">
                      Operations kernel
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-2 py-1 font-mono text-[7px] uppercase tracking-[0.08em] text-white/45">
                      <span className="h-1 w-1 rounded-full bg-accent" />
                      Active
                    </span>
                  </div>

                  <div className="relative mx-auto mt-8 flex h-[250px] w-[250px] items-center justify-center sm:h-[285px] sm:w-[285px]">
                    <div className="absolute inset-0 rounded-full border border-dashed border-white/15 animate-spin-slow" aria-hidden="true" />
                    <div className="absolute inset-[38px] rounded-full border border-white/10" aria-hidden="true" />
                    <div className="absolute inset-[78px] rounded-full border border-dashed border-white/[0.08]" aria-hidden="true" />

                    <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10 bg-ink px-2 py-1 font-mono text-[7px] uppercase tracking-[0.1em] text-white/50">
                      Request
                    </div>
                    <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 rounded-full border border-white/10 bg-ink px-2 py-1 font-mono text-[7px] uppercase tracking-[0.1em] text-white/50">
                      People
                    </div>
                    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 rounded-full border border-white/10 bg-ink px-2 py-1 font-mono text-[7px] uppercase tracking-[0.1em] text-white/50">
                      Payment
                    </div>
                    <div className="absolute left-0 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10 bg-ink px-2 py-1 font-mono text-[7px] uppercase tracking-[0.1em] text-white/50">
                      Rules
                    </div>

                    <div className="relative flex h-[112px] w-[112px] flex-col items-center justify-center rounded-[28px] border border-white/12 bg-white/[0.06] shadow-[0_0_80px_rgba(99,102,241,0.16)] backdrop-blur">
                      <KloyyaMark inverted className="h-8 w-8" />
                      <span className="mt-2 text-[10px] font-semibold tracking-[-0.01em]">Kloyya core</span>
                      <span className="mt-0.5 font-mono text-[6.5px] uppercase tracking-[0.12em] text-white/35">
                        shared context
                      </span>
                    </div>
                  </div>

                  <div className="mt-7 border-t border-white/10 pt-4">
                    <p className="text-[12px] leading-5 text-white/55">
                      Reads the operation, applies your rules, moves work forward and records what happened.
                    </p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {["Event stream", "Business rules", "Permissions", "Operational record"].map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-white/10 bg-white/[0.04] px-2 py-1 font-mono text-[7px] uppercase tracking-[0.07em] text-white/45"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="divide-y divide-line">
                {engines.map((engine) => (
                  <div
                    key={engine.name}
                    className="group grid gap-3 px-4 py-5 transition-colors hover:bg-paper/70 sm:grid-cols-[36px_165px_minmax(0,1fr)] sm:px-5 sm:py-5"
                  >
                    <span className="font-mono text-[9px] tracking-[0.1em] text-faint">{engine.number}</span>
                    <div>
                      <h3 className="text-[14px] font-semibold tracking-[-0.02em] text-ink">{engine.name}</h3>
                      <div className="mt-1.5 flex items-center gap-1.5">
                        <span className="font-mono text-[7px] uppercase tracking-[0.08em] text-faint">
                          {engine.code}
                        </span>
                      </div>
                      <span className="mt-2 inline-flex rounded-full border border-line bg-white px-2 py-0.5 font-mono text-[7px] uppercase tracking-[0.05em] text-muted">
                        {engine.flow}
                      </span>
                    </div>
                    <div>
                      <p className="text-[12px] leading-5 text-muted">{engine.description}</p>
                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {engine.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-line bg-paper px-2 py-0.5 font-mono text-[7px] uppercase tracking-[0.05em] text-faint"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-3 border-t border-line bg-paper/70 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-5">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                <span className="text-[10px] text-muted">
                  Human approval layer above every engine. You define the boundaries.
                </span>
              </div>
              <div className="flex items-center gap-3 font-mono text-[8px] uppercase tracking-[0.08em] text-faint">
                <span className="inline-flex items-center gap-1">
                  <GitBranch className="h-2.5 w-2.5" aria-hidden="true" />
                  shared state
                </span>
                <span className="inline-flex items-center gap-1">
                  <Sparkles className="h-2.5 w-2.5" aria-hidden="true" />
                  agentic execution
                </span>
                <span className="inline-flex items-center gap-1">
                  <Check className="h-2.5 w-2.5" aria-hidden="true" />
                  audited
                </span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
