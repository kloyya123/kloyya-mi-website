import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  AlertTriangle,
  ArrowRight,
  BellRing,
  CalendarCheck2,
  Check,
  CheckCircle2,
  CircleDollarSign,
  FileText,
  Inbox,
  MapPin,
  MessageSquare,
  ReceiptText,
  Send,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { SectionLabel } from "@/components/ui/section-label";
import { cn } from "@/lib/cn";

type Step = {
  id: string;
  number: string;
  title: string;
  summary: string;
  icon: LucideIcon;
  status: string;
  trace: string;
};

const steps: Step[] = [
  {
    id: "request",
    number: "01",
    title: "A customer requests a service",
    summary: "Phone, email, website or message. Kloyya picks it up from any channel.",
    icon: Inbox,
    status: "Request received",
    trace: "REQUEST_RECEIVED",
  },
  {
    id: "understand",
    number: "02",
    title: "Kloyya understands the request",
    summary: "It asks the missing questions, captures the details and confirms the scope.",
    icon: MessageSquare,
    status: "Details gathered",
    trace: "DETAILS_EXTRACTED",
  },
  {
    id: "quote",
    number: "03",
    title: "The price is calculated and sent",
    summary: "Your services, rates and rules produce a consistent quote in seconds.",
    icon: FileText,
    status: "Quote prepared",
    trace: "QUOTE_SENT",
  },
  {
    id: "book",
    number: "04",
    title: "The job is booked and assigned",
    summary: "Availability, travel and skills are checked before the job is placed.",
    icon: CalendarCheck2,
    status: "Job scheduled",
    trace: "JOB_ASSIGNED",
  },
  {
    id: "monitor",
    number: "05",
    title: "Kloyya monitors the job",
    summary: "It tracks progress, handles routine issues and flags what needs a human.",
    icon: Workflow,
    status: "In progress",
    trace: "JOB_MONITORED",
  },
  {
    id: "payment",
    number: "06",
    title: "Completion, invoice and payment",
    summary: "Work is confirmed, invoiced and followed through until payment is settled.",
    icon: ReceiptText,
    status: "Payment received",
    trace: "PAYMENT_SETTLED",
  },
];

function PanelShell({
  title,
  status,
  children,
  icon: Icon,
}: {
  title: string;
  status?: string;
  children: ReactNode;
  icon?: LucideIcon;
}) {
  return (
    <div className="rounded-xl border border-line bg-white p-3.5 shadow-[0_12px_40px_-28px_rgba(11,11,14,0.4)] sm:p-4">
      <div className="flex items-center justify-between gap-3 border-b border-line pb-2.5">
        <div className="flex items-center gap-2">
          {Icon && <Icon className="h-3.5 w-3.5 text-muted" aria-hidden="true" />}
          <span className="text-[10px] font-semibold text-ink">{title}</span>
        </div>
        {status && (
          <span className="inline-flex items-center gap-1 rounded-full border border-accent/15 bg-accent-soft px-1.5 py-0.5 font-mono text-[7px] uppercase tracking-[0.06em] text-accent-deep">
            <span className="h-1 w-1 rounded-full bg-accent animate-pulse-dot" />
            {status}
          </span>
        )}
      </div>
      <div className="pt-3">{children}</div>
    </div>
  );
}

function StepContent({ step }: { step: string }) {
  if (step === "request") {
    return (
      <div className="space-y-2.5">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[7px] uppercase tracking-[0.1em] text-faint">Incoming request · web form</span>
          <span className="font-mono text-[7px] text-faint">10:42</span>
        </div>
        <div className="rounded-xl rounded-tl-sm border border-line bg-paper px-3.5 py-3">
          <p className="text-[11px] leading-5 text-ink">
            “Hi — I need a clean for a 2-bedroom apartment in Bondi. It’s an end-of-lease clean and we need
            it done before Friday.”
          </p>
          <p className="mt-2 font-mono text-[7px] uppercase tracking-[0.08em] text-faint">Elena Mercer · New customer</p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {["Service: end-of-lease", "Property: 2 bed", "Location: Bondi", "Deadline: Friday"].map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-line bg-white px-2 py-1 font-mono text-[7px] uppercase tracking-[0.05em] text-muted"
            >
              {tag}
            </span>
          ))}
        </div>
        <div className="flex items-center gap-2 rounded-lg bg-accent-soft px-2.5 py-2">
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent animate-pulse-dot" />
          <p className="text-[8.5px] text-accent-deep">Kloyya picked up the request and started qualification.</p>
        </div>
      </div>
    );
  }

  if (step === "understand") {
    return (
      <div className="space-y-2.5">
        <div className="ml-auto max-w-[94%] rounded-xl rounded-br-sm border border-line bg-paper px-3.5 py-2.5">
          <p className="text-[10px] leading-4 text-ink">“It’s a 2-bed, 2-bath apartment. There’s a balcony too.”</p>
        </div>
        <div className="max-w-[96%] rounded-xl rounded-bl-sm border border-accent/15 bg-accent-soft px-3.5 py-2.5">
          <p className="text-[10px] leading-4 text-accent-deep">
            Thanks Elena. Do you need the inside of the oven and the balcony cleaned as well?
          </p>
        </div>
        <div className="rounded-xl border border-line bg-white p-2.5">
          <p className="font-mono text-[7px] uppercase tracking-[0.1em] text-faint">Structured details</p>
          <div className="mt-2 space-y-1.5">
            {[
              ["Property", "2 bed · 2 bath"],
              ["Extras", "Oven + balcony"],
              ["Access", "Keys with building manager"],
              ["Deadline", "Friday, 18 December"],
            ].map(([label, value]) => (
              <div key={label} className="flex items-center justify-between border-b border-line/70 pb-1 last:border-0 last:pb-0">
                <span className="text-[8px] text-faint">{label}</span>
                <span className="inline-flex items-center gap-1 text-[8.5px] font-medium text-ink">
                  <Check className="h-2.5 w-2.5 text-success" aria-hidden="true" />
                  {value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (step === "quote") {
    return (
      <div className="space-y-2.5">
        <PanelShell title="Quote QT-482" status="Sent" icon={FileText}>
          <div className="space-y-1.5">
            {[
              ["End-of-lease clean · 2 bed", "$680"],
              ["Oven detail", "$100"],
            ].map(([label, amount]) => (
              <div key={label} className="flex items-center justify-between">
                <span className="text-[9px] text-muted">{label}</span>
                <span className="font-mono text-[9px] text-ink">{amount}</span>
              </div>
            ))}
            <div className="flex items-center justify-between border-t border-line pt-2">
              <span className="text-[8.5px] font-medium text-muted">Total incl. tax</span>
              <span className="font-mono text-[12px] font-semibold text-ink">$780.00</span>
            </div>
          </div>
        </PanelShell>
        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-lg border border-line bg-white px-2.5 py-2">
            <p className="font-mono text-[6.5px] uppercase tracking-[0.08em] text-faint">Pricing basis</p>
            <p className="mt-1 text-[8px] text-ink">Business rate card</p>
          </div>
          <div className="rounded-lg border border-line bg-white px-2.5 py-2">
            <p className="font-mono text-[6.5px] uppercase tracking-[0.08em] text-faint">Sent</p>
            <p className="mt-1 text-[8px] text-ink">32 seconds after request</p>
          </div>
        </div>
        <div className="flex items-center gap-2 rounded-lg bg-accent-soft px-2.5 py-2">
          <Send className="h-3 w-3 text-accent" aria-hidden="true" />
          <p className="text-[8.5px] text-accent-deep">Quote sent to Elena. Awaiting acceptance.</p>
        </div>
      </div>
    );
  }

  if (step === "book") {
    return (
      <div className="space-y-2.5">
        <div className="grid grid-cols-[1.1fr_0.9fr] gap-2">
          <div className="rounded-xl border border-line bg-white p-3">
            <div className="flex items-center gap-1.5">
              <CalendarCheck2 className="h-3 w-3 text-muted" aria-hidden="true" />
              <span className="text-[8.5px] font-semibold text-ink">Scheduled</span>
            </div>
            <p className="mt-2 text-[12px] font-semibold tracking-[-0.02em] text-ink">Fri, 18 December</p>
            <p className="mt-0.5 font-mono text-[8px] text-muted">10:00 – 13:00</p>
            <p className="mt-2 flex items-center gap-1 text-[7.5px] text-faint">
              <MapPin className="h-2.5 w-2.5" aria-hidden="true" />
              Bondi · 2-bed apartment
            </p>
          </div>
          <div className="rounded-xl border border-accent/20 bg-accent-soft p-3">
            <p className="font-mono text-[6.5px] uppercase tracking-[0.08em] text-accent-deep">Assigned</p>
            <div className="mt-2 flex items-center gap-1.5">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-accent font-mono text-[7px] font-semibold text-white">
                MR
              </span>
              <div>
                <p className="text-[9px] font-semibold text-ink">Maya Reyes</p>
                <p className="text-[7px] text-muted">8.4 km away</p>
              </div>
            </div>
            <p className="mt-2 text-[7px] leading-3 text-accent-deep">Availability and travel checked.</p>
          </div>
        </div>
        <div className="rounded-xl border border-line bg-white p-2.5">
          <div className="flex items-center justify-between">
            <span className="text-[8px] font-medium text-ink">Booking confirmed</span>
            <span className="inline-flex items-center gap-1 font-mono text-[7px] text-success">
              <CheckCircle2 className="h-2.5 w-2.5" aria-hidden="true" />
              Sent to customer
            </span>
          </div>
          <div className="mt-2 flex items-center gap-1">
            {[0, 1, 2, 3, 4].map((item) => (
              <span key={item} className="h-1 flex-1 rounded-full bg-success/65" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (step === "monitor") {
    return (
      <div className="space-y-2.5">
        <div className="flex items-center justify-between rounded-xl border border-line bg-white px-3 py-2.5">
          <div>
            <p className="text-[9px] font-semibold text-ink">Job #2841 · On site</p>
            <p className="mt-0.5 text-[7.5px] text-faint">Maya checked in at 10:04</p>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full border border-accent/15 bg-accent-soft px-1.5 py-0.5 font-mono text-[7px] uppercase tracking-[0.06em] text-accent-deep">
            <span className="h-1 w-1 rounded-full bg-accent animate-pulse-dot" />
            Live
          </span>
        </div>
        <div className="rounded-xl border border-warning/20 bg-warning-soft p-3">
          <div className="flex items-start gap-2">
            <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-warning" aria-hidden="true" />
            <div>
              <p className="text-[8.5px] font-semibold text-warning">Running 12 minutes behind</p>
              <p className="mt-1 text-[7.5px] leading-3.5 text-warning/90">
                Kloyya notified the customer and adjusted the next assignment.
              </p>
            </div>
          </div>
        </div>
        <PanelShell title="Kloyya handled it" icon={BellRing}>
          <div className="space-y-1.5">
            {[
              ["10:16", "Delay detected"],
              ["10:17", "Customer notified"],
              ["10:18", "Next job reassigned"],
            ].map(([time, action]) => (
              <div key={time} className="flex items-center gap-2">
                <span className="font-mono text-[7px] text-faint">{time}</span>
                <span className="h-px flex-1 bg-line" />
                <span className="text-[7.5px] text-ink">{action}</span>
                <Check className="h-2.5 w-2.5 text-success" aria-hidden="true" />
              </div>
            ))}
          </div>
        </PanelShell>
      </div>
    );
  }

  return (
    <div className="space-y-2.5">
      <div className="rounded-xl border border-line bg-white p-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <ReceiptText className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
            <span className="text-[9px] font-semibold text-ink">Invoice INV-1048</span>
          </div>
          <span className="rounded-full bg-success-soft px-1.5 py-0.5 font-mono text-[7px] uppercase tracking-[0.06em] text-success">
            Paid
          </span>
        </div>
        <div className="mt-3 flex items-end justify-between">
          <div>
            <p className="font-mono text-[6.5px] uppercase tracking-[0.08em] text-faint">Amount received</p>
            <p className="mt-1 font-mono text-[18px] font-semibold tracking-[-0.04em] text-ink">$780.00</p>
          </div>
          <CircleDollarSign className="h-6 w-6 text-success/60" aria-hidden="true" />
        </div>
      </div>
      <div className="space-y-2">
        {[
          ["Completion confirmed", "Photos and checklist verified", true],
          ["Invoice sent", "Automatically on sign-off", true],
          ["Payment received", "2 days after invoice", true],
        ].map(([title, detail, done]) => (
          <div key={String(title)} className="flex items-center gap-2 rounded-lg border border-line bg-white px-2.5 py-2">
            <span className={cn("flex h-4 w-4 items-center justify-center rounded-full", done ? "bg-success-soft" : "bg-paper")}>
              <Check className="h-2.5 w-2.5 text-success" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="text-[8px] font-medium text-ink">{title}</p>
              <p className="text-[7px] text-faint">{detail}</p>
            </div>
          </div>
        ))}
      </div>
      <p className="flex items-center gap-1.5 rounded-lg bg-success-soft px-2.5 py-2 text-[7.5px] text-success">
        <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
        Job complete. Payment settled. Record closed.
      </p>
    </div>
  );
}

const ADVANCE_MS = 5200;

export function WorkflowSection() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduceMotion = useReducedMotion();
  const step = steps[active];
  const ActiveIcon = step.icon;

  useEffect(() => {
    if (reduceMotion || paused) return;
    const interval = window.setInterval(() => {
      setActive((current) => (current + 1) % steps.length);
    }, ADVANCE_MS);
    return () => window.clearInterval(interval);
  }, [reduceMotion, paused]);

  return (
    <section id="how-it-works" className="relative overflow-hidden bg-ink py-20 text-white sm:py-24 lg:py-32">
      <div className="pointer-events-none absolute inset-0 dark-grid opacity-80" aria-hidden="true" />
      <div
        className="pointer-events-none absolute right-[-20%] top-[-20%] h-[600px] w-[600px] rounded-full bg-[radial-gradient(closest-side,rgba(99,102,241,0.14),transparent)]"
        aria-hidden="true"
      />

      <div className="container-wide relative">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <SectionLabel index="03" inverse>
              How it works
            </SectionLabel>
            <h2 className="section-heading mt-7 max-w-[700px] text-[clamp(2.35rem,5.3vw,4.35rem)] text-white">
              From customer request to payment. Automatically.
            </h2>
          </div>
          <p className="max-w-[380px] text-[14px] leading-6 text-white/55 lg:pb-1">
            One continuous workflow. Every step handled, recorded and visible — with human approval where
            your business needs it.
          </p>
        </div>

        <div
          className="mt-10 grid gap-5 lg:mt-16 lg:grid-cols-[0.82fr_1.18fr] lg:gap-10"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          <div>
            <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1 lg:hidden">
              {steps.map((item, index) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActive(index)}
                    aria-current={active === index ? "step" : undefined}
                    className={cn(
                      "flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-2 text-[10px] font-medium transition-colors",
                      active === index
                        ? "border-white/20 bg-white text-ink"
                        : "border-white/10 bg-white/[0.04] text-white/60",
                    )}
                  >
                    <Icon className="h-3 w-3" aria-hidden="true" />
                    {item.number}
                  </button>
                );
              })}
            </div>

            <div
              className="relative mt-5 hidden flex-col lg:flex"
              role="tablist"
              aria-label="How Kloyya handles a job"
              aria-orientation="vertical"
            >
              <div
                className="pointer-events-none absolute bottom-10 left-[9px] top-10 w-px"
                aria-hidden="true"
              >
                <span className="absolute inset-0 bg-white/10" />
                <motion.span
                  className="absolute left-0 top-0 w-px bg-accent/70"
                  animate={{ height: `${(active / (steps.length - 1)) * 100}%` }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                />
                <motion.span
                  className="absolute -left-[2px] h-1.5 w-1.5 rounded-full bg-accent"
                  animate={{ top: `${(active / (steps.length - 1)) * 100}%` }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>
              {steps.map((item, index) => {
                const Icon = item.icon;
                const selected = active === index;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    aria-controls={`workflow-panel-${item.id}`}
                    id={`workflow-tab-${item.id}`}
                    onClick={() => setActive(index)}
                    className={cn(
                      "group relative flex w-full gap-4 border-l px-5 py-4 text-left transition-colors",
                      selected
                        ? "border-accent bg-white/[0.055]"
                        : "border-white/10 hover:border-white/25 hover:bg-white/[0.025]",
                    )}
                  >
                    <span
                      className={cn(
                        "mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border font-mono text-[8px] transition-colors",
                        selected
                          ? "animate-pulse-dot border-accent/30 bg-accent text-white"
                          : "border-white/15 bg-white/[0.04] text-white/45",
                      )}
                    >
                      {item.number}
                    </span>
                    <span className="min-w-0">
                      <span className={cn("block text-[13px] font-medium tracking-[-0.015em]", selected ? "text-white" : "text-white/70")}>
                        {item.title}
                      </span>
                      <span className={cn("mt-1 block text-[11px] leading-5", selected ? "text-white/55" : "text-white/35")}>
                        {item.summary}
                      </span>
                    </span>
                    <Icon
                      className={cn(
                        "ml-auto h-3.5 w-3.5 shrink-0 transition-colors",
                        selected ? "text-white/60" : "text-white/20 group-hover:text-white/40",
                      )}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>

            <div className="mt-5 hidden items-center justify-between border-t border-white/10 pt-4 lg:flex">
              <span className="font-mono text-[8px] uppercase tracking-[0.12em] text-white/35">
                Job #2841 · request to payment
              </span>
              <span className="font-mono text-[8px] uppercase tracking-[0.12em] text-white/35">
                0{active + 1} / 06
              </span>
            </div>
          </div>

          <div className="min-w-0">
            <div className="rounded-[26px] border border-white/10 bg-white/[0.035] p-1.5 shadow-panel">
              <div className="overflow-hidden rounded-[19px] bg-white text-ink">
                <div className="flex items-center justify-between border-b border-line bg-[#fcfcfa] px-3 py-2.5 sm:px-4">
                  <div className="flex min-w-0 items-center gap-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-[8px] bg-ink text-white">
                      <span className="font-mono text-[10px] font-semibold">K</span>
                    </span>
                    <span className="truncate text-[10px] font-semibold text-ink">Job #2841</span>
                    <span className="hidden font-mono text-[8px] text-faint sm:inline">Mercer Residence · Bondi</span>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-line bg-white px-2 py-0.5 font-mono text-[7px] uppercase tracking-[0.06em] text-muted">
                    <span className="h-1 w-1 rounded-full bg-accent animate-pulse-dot" />
                    {step.status}
                  </span>
                </div>

                <div className="h-0.5 w-full overflow-hidden bg-line/70">
                  {!reduceMotion && !paused && (
                    <motion.span
                      key={active}
                      className="block h-full bg-accent"
                      initial={{ width: "0%" }}
                      animate={{ width: "100%" }}
                      transition={{ duration: ADVANCE_MS / 1000, ease: "linear" }}
                    />
                  )}
                </div>

                <div className="px-3 py-3 sm:px-4 sm:py-4">
                  <div className="mb-3 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <ActiveIcon className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                      <span className="text-[10px] font-semibold tracking-[-0.01em] text-ink">{step.title}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      {steps.map((item, index) => (
                        <span
                          key={item.id}
                          className={cn(
                            "h-1 rounded-full transition-all duration-300",
                            index === active ? "w-4 bg-accent" : index < active ? "w-1 bg-accent/30" : "w-1 bg-line",
                          )}
                        />
                      ))}
                    </div>
                  </div>

                  <div
                    id={`workflow-panel-${step.id}`}
                    role="tabpanel"
                    aria-labelledby={`workflow-tab-${step.id}`}
                    className="min-h-[320px] sm:min-h-[300px]"
                  >
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.div
                        key={step.id}
                        initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <StepContent step={step.id} />
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-line bg-paper px-3 py-2 sm:px-4">
                  <span className="font-mono text-[7px] uppercase tracking-[0.1em] text-faint">
                    kloyya/ops · event log
                  </span>
                  <span className="font-mono text-[7px] uppercase tracking-[0.1em] text-muted">{step.trace}</span>
                </div>
              </div>
            </div>

            <div className="mt-3 flex items-center justify-between gap-3 px-1">
              <span className="font-mono text-[8px] uppercase tracking-[0.12em] text-white/30">
                Every step recorded · automatic hand-offs
              </span>
              <span className="hidden items-center gap-1.5 font-mono text-[8px] uppercase tracking-[0.12em] text-white/30 sm:inline-flex">
                {reduceMotion ? "Choose a step" : paused ? "Paused — choose a step" : "Auto-advancing"}
                <ArrowRight className="h-3 w-3" aria-hidden="true" />
              </span>
            </div>
            <div className="mt-2 h-px overflow-hidden bg-white/10" aria-hidden="true">
              <span className="block h-full w-1/4 bg-gradient-to-r from-transparent via-accent to-transparent animate-flow" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
