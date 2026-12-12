import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Check, X } from "lucide-react";
import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { EarlyAccessForm } from "@/components/early-access/early-access-form";
import type { EarlyAccessOptions } from "@/components/early-access/early-access-context";
import { Logo } from "@/components/ui/logo";
import { useLockBodyScroll } from "@/lib/use-lock-body-scroll";

type EarlyAccessDialogProps = {
  open: boolean;
  onClose: () => void;
  options: EarlyAccessOptions;
  instance: number;
};

const benefits = [
  "Founder-led onboarding",
  "Direct input into the product",
  "No commitment or card required",
];

export function EarlyAccessDialog({ open, onClose, options, instance }: EarlyAccessDialogProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  useLockBodyScroll(open);

  useEffect(() => {
    if (!open) return;

    const previousActiveElement = document.activeElement as HTMLElement | null;
    const focusTimer = window.setTimeout(() => {
      const firstField = panelRef.current?.querySelector<HTMLElement>("[data-autofocus]");
      const closeButton = panelRef.current?.querySelector<HTMLElement>('button[aria-label="Close early access form"]');
      (firstField ?? closeButton)?.focus();
    }, 40);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== "Tab") return;

      const focusable = panelRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (!focusable || focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;

      if (event.shiftKey && active === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener("keydown", handleKeyDown);
      previousActiveElement?.focus();
    };
  }, [open, onClose]);

  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-end justify-center bg-ink/45 p-0 backdrop-blur-[6px] sm:items-center sm:p-5"
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
        >
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="early-access-title"
            aria-describedby="early-access-description"
            className="relative flex max-h-[94dvh] w-full max-w-[980px] flex-col overflow-hidden rounded-t-[26px] border border-line bg-white shadow-[0_40px_140px_rgba(0,0,0,0.35)] sm:max-h-[90dvh] sm:rounded-[28px] lg:grid lg:grid-cols-[0.86fr_1.14fr]"
            initial={reduceMotion ? false : { opacity: 0, y: 24, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 18, scale: 0.99 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          >
            <aside className="relative hidden overflow-hidden bg-ink p-8 text-white lg:flex lg:flex-col">
              <div className="pointer-events-none absolute inset-0 dark-grid opacity-70" aria-hidden="true" />
              <div className="relative flex h-full flex-col">
                <Logo inverted markClassName="h-7 w-7" wordmarkClassName="text-[19px]" />

                <div className="mt-auto pb-3 pt-20">
                  <span className="eyebrow inline-flex items-center gap-2 text-white/50">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse-dot" />
                    Private early access
                  </span>

                  <h3 className="mt-5 text-[34px] font-medium leading-[1.02] tracking-[-0.045em]">
                    Build the operating system with us.
                  </h3>

                  <p className="mt-4 text-[13px] leading-6 text-white/58">
                    We’re onboarding a small group of service businesses to shape the system that will run
                    their daily operations.
                  </p>

                  <ul className="mt-7 space-y-3">
                    {benefits.map((benefit) => (
                      <li key={benefit} className="flex items-center gap-2.5 text-[13px] text-white/78">
                        <span className="flex h-5 w-5 items-center justify-center rounded-full border border-white/15 bg-white/[0.06]">
                          <Check className="h-3 w-3" aria-hidden="true" />
                        </span>
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-10 flex items-center justify-between border-t border-white/10 pt-5">
                  <span className="font-mono text-[9px] uppercase tracking-[0.15em] text-white/35">
                    Kloyya / 2026
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.15em] text-white/35">
                    Small cohort
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </aside>

            <div className="flex min-h-0 flex-1 flex-col overflow-y-auto">
              <div className="flex items-center justify-between border-b border-line px-5 py-4 lg:hidden">
                <Logo markClassName="h-7 w-7" wordmarkClassName="text-[19px]" />
                <span className="eyebrow text-muted">Early access</span>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close early access form"
                className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-line bg-white/90 text-muted shadow-sm backdrop-blur transition-colors hover:border-line-strong hover:text-ink lg:right-5 lg:top-5"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>

              <div className="px-5 pb-7 pt-12 sm:px-8 lg:px-10 lg:pb-9 lg:pt-10">
                <span className="eyebrow text-accent">Request access</span>
                <h2
                  id="early-access-title"
                  className="mt-3 text-[30px] font-semibold leading-[1.04] tracking-[-0.045em] text-ink sm:text-[34px]"
                >
                  Get early access to Kloyya.
                </h2>
                <p id="early-access-description" className="mt-3 max-w-md text-[13px] leading-5 text-muted">
                  Tell us a little about your business. We’ll contact you when there’s a fit for the early
                  access programme.
                </p>

                <div className="mt-7">
                  <EarlyAccessForm
                    key={instance}
                    source={options.source ?? "modal"}
                    plan={options.plan}
                    onDone={onClose}
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
