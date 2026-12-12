import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  CalendarCheck2,
  FileText,
  Inbox,
  ReceiptText,
  UserRoundCheck,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";

type Stage = {
  id: string;
  label: string;
  icon: LucideIcon;
  title: string;
  detail: string;
};

const stages: Stage[] = [
  {
    id: "capture",
    label: "Capture",
    icon: Inbox,
    title: "Every enquiry is caught.",
    detail:
      "Phone, email, website or message. Kloyya picks it up, asks what is missing and keeps the customer moving.",
  },
  {
    id: "quote",
    label: "Quote",
    icon: FileText,
    title: "Every quote is consistent.",
    detail:
      "Kloyya prices the work from your services, rates and rules — in seconds, not between jobs.",
  },
  {
    id: "book",
    label: "Book",
    icon: CalendarCheck2,
    title: "Every booking is checked.",
    detail:
      "Availability, travel time and site access are confirmed before anything is promised to a customer.",
  },
  {
    id: "dispatch",
    label: "Dispatch",
    icon: UserRoundCheck,
    title: "Every job finds the right person.",
    detail:
      "Skills, location and workload decide who gets the work. The whole team sees the same plan.",
  },
  {
    id: "monitor",
    label: "Monitor",
    icon: Workflow,
    title: "Every job is watched.",
    detail:
      "Kloyya tracks progress, handles routine delays and brings you the decisions that need a human.",
  },
  {
    id: "collect",
    label: "Collect",
    icon: ReceiptText,
    title: "Every payment is followed through.",
    detail:
      "Completion becomes an invoice, then a reminder, then a settled payment — without the chasing.",
  },
];

const ADVANCE_MS = 3600;

export function OperatingLoop() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduceMotion = useReducedMotion();
  const stage = stages[active];
  const ActiveIcon = stage.icon;

  useEffect(() => {
    if (reduceMotion || paused) return;
    const interval = window.setInterval(() => {
      setActive((current) => (current + 1) % stages.length);
    }, ADVANCE_MS);
    return () => window.clearInterval(interval);
  }, [reduceMotion, paused]);

  return (
    <section
      aria-label="What Kloyya handles"
      className="mt-10 border-y border-line bg-white/70 sm:mt-14"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="grid gap-7 py-7 lg:grid-cols-[0.92fr_1.08fr] lg:items-center lg:gap-16 lg:py-9">
        <div className="min-w-0">
          <div className="flex items-center gap-2.5">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-ink text-white">
              <ActiveIcon className="h-3 w-3" aria-hidden="true" strokeWidth={1.8} />
            </span>
            <p className="font-mono text-[8.5px] uppercase tracking-[0.14em] text-muted">
              What Kloyya handles
            </p>
          </div>

          <div className="relative mt-4 min-h-[104px] sm:min-h-[92px]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={stage.id}
                initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -7 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="max-w-[520px] text-[clamp(1.4rem,2.5vw,1.95rem)] font-semibold leading-[1.12] tracking-[-0.04em] text-ink">
                  {stage.title}
                </p>
                <p className="mt-2.5 max-w-[460px] text-[12.5px] leading-6 text-muted">{stage.detail}</p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-2 flex items-center gap-2">
            <span className="h-px w-6 bg-line-strong" aria-hidden="true" />
            <span className="font-mono text-[8px] uppercase tracking-[0.12em] text-faint">
              One system · request to payment
            </span>
          </div>
        </div>

        <div>
          <div className="grid grid-cols-3 gap-x-2 gap-y-3 sm:grid-cols-6 sm:gap-x-1.5">
            {stages.map((item, index) => {
              const Icon = item.icon;
              const selected = index === active;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActive(index)}
                  aria-pressed={selected}
                  className={cn(
                    "group relative flex flex-col items-start gap-2 border-t pt-2.5 text-left transition-colors",
                    selected ? "border-ink" : "border-line hover:border-line-strong",
                  )}
                >
                  <span
                    className={cn(
                      "flex h-6 w-6 items-center justify-center rounded-full transition-colors duration-300",
                      selected
                        ? "bg-ink text-white"
                        : "text-faint group-hover:bg-paper-deep group-hover:text-ink",
                    )}
                  >
                    <Icon className="h-3 w-3" aria-hidden="true" strokeWidth={1.8} />
                  </span>
                  <span
                    className={cn(
                      "font-mono text-[8px] uppercase tracking-[0.1em] transition-colors duration-300",
                      selected ? "text-ink" : "text-faint",
                    )}
                  >
                    {item.label}
                  </span>
                  {selected && (
                    <motion.span
                      layoutId="operating-loop-marker"
                      className="absolute -top-px left-0 right-0 h-px bg-accent"
                      transition={{ type: "spring", stiffness: 420, damping: 40 }}
                    />
                  )}
                  {selected && !reduceMotion && !paused && (
                    <motion.span
                      key={`${item.id}-progress`}
                      className="absolute -top-px left-0 h-px bg-ink"
                      initial={{ width: "0%" }}
                      animate={{ width: "100%" }}
                      transition={{ duration: ADVANCE_MS / 1000, ease: "linear" }}
                    />
                  )}
                </button>
              );
            })}
          </div>
          <p className="mt-4 text-[10.5px] text-faint">
            Select a stage to see how the work moves.
          </p>
        </div>
      </div>
    </section>
  );
}
