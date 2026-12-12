import {
  ArrowRight,
  CalendarDays,
  Check,
  CheckCircle2,
  CircleDollarSign,
  FileText,
  MessageSquare,
  ReceiptText,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  UserRoundCheck,
  UsersRound,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import type { ReactNode } from "react";
import { Reveal } from "@/components/ui/reveal";
import { SectionLabel } from "@/components/ui/section-label";
import { cn } from "@/lib/cn";

function VisualFrame({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "relative flex min-h-[190px] items-center justify-center overflow-hidden border-b border-line bg-paper p-4 lg:min-h-[230px] lg:border-b-0 lg:border-r",
        className,
      )}
    >
      <div className="pointer-events-none absolute inset-0 dot-field opacity-[0.35]" aria-hidden="true" />
      <div className="relative w-full max-w-[260px]">{children}</div>
    </div>
  );
}

function IntakeVisual() {
  return (
    <div className="space-y-2">
      <div className="ml-auto max-w-[90%] rounded-2xl rounded-br-sm border border-line bg-white px-3 py-2.5 shadow-sm">
        <p className="text-[9.5px] leading-4 text-ink">
          “Can you clean a 2-bed apartment this Friday? Bondi area.”
        </p>
        <p className="mt-1.5 font-mono text-[7px] uppercase tracking-[0.08em] text-faint">Inbound · web form</p>
      </div>
      <div className="max-w-[92%] rounded-2xl rounded-bl-sm border border-accent/15 bg-accent-soft px-3 py-2.5">
        <p className="text-[9.5px] leading-4 text-accent-deep">
          Yes — Friday 10:00 is available. I’ve prepared a quote based on the property details.
        </p>
      </div>
      <div className="flex flex-wrap gap-1.5 pt-1">
        {["Qualified", "2-bed", "Friday"].map((tag) => (
          <span
            key={tag}
            className="inline-flex items-center gap-1 rounded-full border border-line bg-white px-2 py-1 font-mono text-[7px] uppercase tracking-[0.06em] text-muted"
          >
            <span className="h-1 w-1 rounded-full bg-accent" />
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}

function QuoteVisual() {
  return (
    <div className="rounded-xl border border-line bg-white p-3 shadow-sm">
      <div className="flex items-center justify-between border-b border-line pb-2">
        <div className="flex items-center gap-1.5">
          <FileText className="h-3 w-3 text-muted" aria-hidden="true" />
          <span className="text-[9px] font-semibold text-ink">Quote #QT-482</span>
        </div>
        <span className="rounded-full bg-success-soft px-1.5 py-0.5 font-mono text-[7px] uppercase tracking-[0.06em] text-success">
          Sent
        </span>
      </div>
      <div className="py-2">
        {[
          ["End-of-lease clean", "$680"],
          ["Oven detail", "$100"],
        ].map(([label, amount]) => (
          <div key={label} className="flex items-center justify-between py-1">
            <span className="text-[8.5px] text-muted">{label}</span>
            <span className="font-mono text-[8.5px] text-ink">{amount}</span>
          </div>
        ))}
      </div>
      <div className="flex items-center justify-between border-t border-line pt-2">
        <span className="text-[8px] font-medium text-muted">Total incl. tax</span>
        <span className="font-mono text-[11px] font-semibold text-ink">$780.00</span>
      </div>
    </div>
  );
}

function BookingVisual() {
  return (
    <div className="rounded-xl border border-line bg-white p-3 shadow-sm">
      <div className="mb-2 flex items-center justify-between">
        <span className="text-[9px] font-semibold text-ink">December 2026</span>
        <CalendarDays className="h-3 w-3 text-muted" aria-hidden="true" />
      </div>
      <div className="grid grid-cols-5 gap-1">
        {["M", "T", "W", "T", "F"].map((day, index) => (
          <div key={`${day}-${index}`} className="text-center">
            <p className="font-mono text-[6.5px] uppercase text-faint">{day}</p>
            <p
              className={cn(
                "mt-1 rounded-md py-1.5 font-mono text-[8px]",
                index === 4 ? "bg-ink font-semibold text-white" : "bg-paper text-muted",
              )}
            >
              {14 + index}
            </p>
          </div>
        ))}
      </div>
      <div className="mt-2 flex items-center gap-1.5 rounded-lg bg-accent-soft px-2 py-1.5">
        <ClockGlyph />
        <span className="text-[7.5px] font-medium text-accent-deep">Fri 18 Dec · 10:00–12:30</span>
      </div>
      <p className="mt-2 flex items-center gap-1 text-[7px] text-muted">
        <Check className="h-2.5 w-2.5 text-success" aria-hidden="true" />
        No travel conflict. Crew available.
      </p>
    </div>
  );
}

function ClockGlyph() {
  return (
    <svg viewBox="0 0 12 12" className="h-2.5 w-2.5 text-accent" fill="none" aria-hidden="true">
      <circle cx="6" cy="6" r="4.5" stroke="currentColor" strokeWidth="1.1" />
      <path d="M6 3.5V6l1.6 1" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
    </svg>
  );
}

function WorkerVisual() {
  return (
    <div className="space-y-1.5">
      {[
        { name: "Maya Reyes", detail: "Available · 8.4 km", selected: true, initials: "MR" },
        { name: "Jordan Kim", detail: "Available · 12.1 km", selected: false, initials: "JK" },
        { name: "Crew B", detail: "Busy until 11:30", selected: false, initials: "CB" },
      ].map((worker) => (
        <div
          key={worker.name}
          className={cn(
            "flex items-center gap-2 rounded-lg border px-2.5 py-2",
            worker.selected ? "border-accent/25 bg-accent-soft" : "border-line bg-white",
          )}
        >
          <span
            className={cn(
              "flex h-6 w-6 items-center justify-center rounded-full font-mono text-[7px] font-semibold",
              worker.selected ? "bg-accent text-white" : "bg-paper-deep text-muted",
            )}
          >
            {worker.initials}
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-[8.5px] font-medium text-ink">{worker.name}</p>
            <p className="text-[7px] text-faint">{worker.detail}</p>
          </div>
          {worker.selected && (
            <span className="flex h-4 w-4 items-center justify-center rounded-full bg-accent text-white">
              <Check className="h-2.5 w-2.5" aria-hidden="true" />
            </span>
          )}
        </div>
      ))}
      <p className="flex items-center gap-1 pt-1 font-mono text-[7px] uppercase tracking-[0.08em] text-accent-deep">
        <Sparkles className="h-2.5 w-2.5" aria-hidden="true" />
        Best match assigned
      </p>
    </div>
  );
}

function MonitorVisual() {
  return (
    <div className="rounded-xl border border-line bg-white p-3 shadow-sm">
      <div className="flex items-center justify-between">
        <span className="text-[9px] font-semibold text-ink">Job #2841</span>
        <span className="rounded-full bg-accent-soft px-1.5 py-0.5 font-mono text-[7px] uppercase tracking-[0.06em] text-accent-deep">
          In progress
        </span>
      </div>
      <div className="mt-3 flex items-center gap-1">
        {["Arrived", "Started", "Check-in", "Complete"].map((stage, index) => (
          <div key={stage} className="flex flex-1 flex-col items-center gap-1">
            <span
              className={cn(
                "h-1.5 w-full rounded-full",
                index < 3 ? "bg-accent" : "bg-line",
              )}
            />
            <span className="font-mono text-[5.5px] uppercase tracking-[0.04em] text-faint">{stage}</span>
          </div>
        ))}
      </div>
      <div className="mt-3 flex items-start gap-1.5 rounded-lg border border-warning/20 bg-warning-soft px-2 py-1.5">
        <span className="mt-0.5 h-1 w-1 shrink-0 rounded-full bg-warning" />
        <p className="text-[7px] leading-3 text-warning">
          Running 12m behind. Customer notified. Next job adjusted.
        </p>
      </div>
      <p className="mt-2 flex items-center gap-1 text-[7px] text-muted">
        <RefreshCw className="h-2.5 w-2.5" aria-hidden="true" />
        Re-checking in 4 min
      </p>
    </div>
  );
}

function PaymentVisual() {
  return (
    <div className="rounded-xl border border-line bg-white p-3 shadow-sm">
      <div className="flex items-center justify-between border-b border-line pb-2">
        <div className="flex items-center gap-1.5">
          <ReceiptText className="h-3 w-3 text-muted" aria-hidden="true" />
          <span className="text-[9px] font-semibold text-ink">INV-1048</span>
        </div>
        <span className="rounded-full bg-success-soft px-1.5 py-0.5 font-mono text-[7px] uppercase tracking-[0.06em] text-success">
          Paid
        </span>
      </div>
      <div className="flex items-end justify-between py-2">
        <span className="text-[7px] text-muted">Amount received</span>
        <span className="font-mono text-[14px] font-semibold tracking-[-0.03em] text-ink">$780.00</span>
      </div>
      <div className="space-y-1.5 border-t border-line pt-2">
        {[
          ["Invoice sent", "Automatically on completion"],
          ["Payment received", "2 days later"],
          ["Receipt issued", "Sent to customer"],
        ].map(([title, detail]) => (
          <div key={title} className="flex items-center gap-1.5">
            <CheckCircle2 className="h-2.5 w-2.5 shrink-0 text-success" aria-hidden="true" />
            <span className="text-[7px] font-medium text-ink">{title}</span>
            <span className="ml-auto text-[6.5px] text-faint">{detail.split(" ")[0]}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

type Capability = {
  number: string;
  title: string;
  description: string;
  icon: LucideIcon;
  visual: ReactNode;
};

const capabilities: Capability[] = [
  {
    number: "01",
    title: "Customer management",
    description:
      "Kloyya receives and responds to customer requests, asks for missing details and keeps the conversation moving.",
    icon: MessageSquare,
    visual: <IntakeVisual />,
  },
  {
    number: "02",
    title: "Smart quoting",
    description:
      "Quotes are prepared from your services, rates and business rules — not guessed, and not left waiting for a free moment.",
    icon: FileText,
    visual: <QuoteVisual />,
  },
  {
    number: "03",
    title: "Booking management",
    description:
      "Kloyya checks availability, travel time and constraints before it puts a job on the schedule.",
    icon: CalendarDays,
    visual: <BookingVisual />,
  },
  {
    number: "04",
    title: "Worker coordination",
    description:
      "The right worker is matched to the job based on availability, skills and location — and everyone sees the plan.",
    icon: UsersRound,
    visual: <WorkerVisual />,
  },
  {
    number: "05",
    title: "Job monitoring",
    description:
      "Kloyya tracks progress, watches for delays and handles the routine issues that would otherwise interrupt your day.",
    icon: Workflow,
    visual: <MonitorVisual />,
  },
  {
    number: "06",
    title: "Payment follow-through",
    description:
      "Invoices go out on completion. Kloyya tracks payment status and follows up on anything outstanding.",
    icon: CircleDollarSign,
    visual: <PaymentVisual />,
  },
];

export function SolutionSection() {
  return (
    <section id="product" className="py-20 sm:py-24 lg:py-32">
      <div className="container-wide">
        <Reveal>
          <SectionLabel index="02">The operating system</SectionLabel>
        </Reveal>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-16">
          <Reveal delay={0.04}>
            <h2 className="section-heading max-w-[690px] text-[clamp(2.35rem,5.3vw,4.35rem)] text-ink">
              Meet your business’s operating system.
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <div className="max-w-[460px] lg:pb-1">
              <p className="text-[15px] leading-7 text-muted">
                Kloyya does not just show you what needs doing. It takes responsibility for the everyday
                operational workflow — with your rules, your people and your permissions in control.
              </p>
              <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-line bg-white px-3 py-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                <span className="font-mono text-[8px] uppercase tracking-[0.1em] text-muted">
                  Human-approved operations
                </span>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-3.5 lg:mt-16 lg:grid-cols-2">
          {capabilities.map((capability, index) => {
            const Icon = capability.icon;
            return (
              <Reveal key={capability.title} delay={0.03 * index}>
                <article className="group grid h-full overflow-hidden rounded-2xl border border-line bg-white transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:border-line-strong hover:shadow-soft lg:grid-cols-[0.88fr_1.12fr]">
                  <VisualFrame>{capability.visual}</VisualFrame>
                  <div className="flex flex-col p-6 sm:p-7 lg:p-7">
                    <div className="flex items-center justify-between">
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-line bg-paper text-ink">
                        <Icon className="h-4 w-4" aria-hidden="true" strokeWidth={1.65} />
                      </span>
                      <span className="font-mono text-[9px] tracking-[0.1em] text-faint">{capability.number}</span>
                    </div>
                    <h3 className="mt-6 text-[19px] font-semibold tracking-[-0.03em] text-ink">
                      {capability.title}
                    </h3>
                    <p className="mt-2.5 max-w-[340px] text-[13px] leading-6 text-muted">
                      {capability.description}
                    </p>
                    <div className="mt-auto flex items-center gap-1.5 pt-6 text-[10px] font-medium text-faint transition-colors group-hover:text-accent-deep">
                      <span>Handled inside Kloyya</span>
                      <ArrowRight className="h-3 w-3" aria-hidden="true" />
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.08}>
          <div className="mt-4 flex items-start gap-3 rounded-2xl border border-line bg-white px-5 py-4 sm:items-center">
            <UserRoundCheck className="mt-0.5 h-4 w-4 shrink-0 text-accent sm:mt-0" aria-hidden="true" />
            <p className="text-[12px] leading-5 text-muted">
              <span className="font-medium text-ink">The owner stays in control.</span> Kloyya executes the
              approved workflow and escalates decisions that fall outside your rules.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
