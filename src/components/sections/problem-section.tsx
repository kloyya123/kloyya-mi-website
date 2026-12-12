import { CalendarX2, Clock3, Inbox, ListChecks, ReceiptText, Users } from "lucide-react";
import { RelatableScene } from "@/components/sections/relatable-scene";
import { Reveal } from "@/components/ui/reveal";
import { SectionLabel } from "@/components/ui/section-label";

const problems = [
  {
    icon: Inbox,
    title: "Missed customer enquiries",
    description:
      "A request arrives by phone, text or email and waits while the day is already underway.",
  },
  {
    icon: Clock3,
    title: "Slow quotes and bookings",
    description:
      "Pricing sits with the owner. Momentum cools before the customer hears back.",
  },
  {
    icon: CalendarX2,
    title: "Scheduling conflicts",
    description:
      "Availability, travel time and worker skills live in different places — or in someone’s head.",
  },
  {
    icon: Users,
    title: "Constant worker coordination",
    description:
      "Every change becomes another call, message or manual update across the team.",
  },
  {
    icon: ListChecks,
    title: "Jobs without follow-through",
    description:
      "Work slips through the gaps between booking, delivery, quality checks and sign-off.",
  },
  {
    icon: ReceiptText,
    title: "Late invoices and payments",
    description:
      "The work gets done. Invoices go out late, and follow-up keeps getting postponed.",
  },
];

export function ProblemSection() {
  return (
    <section id="problem" className="relative border-y border-line bg-white py-20 sm:py-24 lg:py-32">
      <div className="container-wide">
        <Reveal>
          <SectionLabel index="01">The problem</SectionLabel>
        </Reveal>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1.25fr_0.75fr] lg:items-end lg:gap-16">
          <Reveal delay={0.04}>
            <h2 className="section-heading max-w-[760px] text-[clamp(2.35rem,5.3vw,4.35rem)] text-ink">
              Running a service business shouldn’t mean managing everything yourself.
            </h2>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="max-w-[430px] lg:pb-1">
              <p className="text-[15px] leading-7 text-muted">
                Owners spend their days coordinating other people’s work: chasing enquiries, fixing
                schedules, checking on jobs and collecting payment. The business grows when the owner is
                present for everything.
              </p>
              <div className="mt-6 flex items-center gap-3 border-t border-line pt-4">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                <p className="font-mono text-[9px] uppercase tracking-[0.13em] text-muted">
                  The work isn’t the problem. The coordination is.
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.06}>
          <div className="mt-12 lg:mt-16">
            <RelatableScene />
          </div>
        </Reveal>

        <div className="mt-4 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {problems.map((problem, index) => {
            const Icon = problem.icon;
            return (
              <Reveal key={problem.title} delay={0.04 * index} className="group relative h-full">
                <div className="h-full bg-white p-6 transition-colors duration-300 hover:bg-paper/70 sm:p-7 lg:p-8">
                  <div className="flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-paper text-ink transition-colors group-hover:border-line-strong">
                      <Icon className="h-4 w-4" aria-hidden="true" strokeWidth={1.65} />
                    </span>
                    <span className="font-mono text-[10px] tracking-[0.1em] text-faint">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mt-7 text-[17px] font-semibold tracking-[-0.025em] text-ink">
                    {problem.title}
                  </h3>
                  <p className="mt-2.5 text-[13px] leading-6 text-muted">{problem.description}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
