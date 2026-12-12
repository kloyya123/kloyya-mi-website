import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Check, Sparkles } from "lucide-react";
import { useState } from "react";
import { EarlyAccessButton } from "@/components/early-access/early-access-button";
import { Reveal } from "@/components/ui/reveal";
import { SectionLabel } from "@/components/ui/section-label";
import { cn } from "@/lib/cn";

type Billing = "monthly" | "yearly";

type Plan = {
  name: string;
  price: string;
  yearlyMonthly: string;
  yearlyTotal: string;
  yearlySaving: string;
  cadence?: string;
  description: string;
  features: string[];
  cta: string;
  highlighted?: boolean;
};

const plans: Plan[] = [
  {
    name: "Starter",
    price: "$49",
    yearlyMonthly: "$41.65",
    yearlyTotal: "$499.80",
    yearlySaving: "$88.20",
    cadence: "/month",
    description: "For small service businesses starting to automate daily operations.",
    features: [
      "Up to 3 team members",
      "Customer requests and quoting",
      "Bookings and scheduling",
      "Job tracking and completion",
      "Core payments and reminders",
      "Email support",
    ],
    cta: "Get early access",
  },
  {
    name: "Growth",
    price: "$149",
    yearlyMonthly: "$126.65",
    yearlyTotal: "$1,519.80",
    yearlySaving: "$268.20",
    cadence: "/month",
    description: "For growing businesses managing more jobs, workers and customers.",
    features: [
      "Everything in Starter",
      "Up to 15 team members",
      "Worker coordination and dispatch",
      "Automated operational workflows",
      "Monitoring, alerts and exceptions",
      "Priority support",
    ],
    cta: "Get early access",
    highlighted: true,
  },
  {
    name: "Scale",
    price: "$399",
    yearlyMonthly: "$339.15",
    yearlyTotal: "$4,069.80",
    yearlySaving: "$718.20",
    cadence: "/month",
    description: "For businesses with larger operational workloads and advanced automation.",
    features: [
      "Everything in Growth",
      "Unlimited team members",
      "Advanced workflow rules",
      "Multi-team operations",
      "Custom integrations",
      "Dedicated onboarding",
    ],
    cta: "Get early access",
  },
];

export function PricingSection() {
  const [billing, setBilling] = useState<Billing>("monthly");
  const reduceMotion = useReducedMotion();
  const isYearly = billing === "yearly";

  return (
    <section id="pricing" className="border-y border-line bg-white py-20 sm:py-24 lg:py-32">
      <div className="container-wide">
        <Reveal>
          <SectionLabel index="08">Pricing</SectionLabel>
        </Reveal>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-16">
          <Reveal delay={0.04}>
            <h2 className="section-heading max-w-[720px] text-[clamp(2.35rem,5.3vw,4.35rem)] text-ink">
              Start with the work that matters most.
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <div className="max-w-[430px] lg:pb-1">
              <p className="text-[15px] leading-7 text-muted">
                Simple plans for early access. Choose monthly or yearly billing, and we’ll confirm the right
                plan for your operation.
              </p>
              <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-warning/20 bg-warning-soft px-3 py-1.5 text-[10px] font-medium text-warning">
                <span className="h-1 w-1 rounded-full bg-warning" />
                Early-access pricing — final plans may change
              </div>
            </div>
          </Reveal>
        </div>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between lg:mt-12">
          <div
            role="group"
            aria-label="Billing period"
            className="relative inline-grid grid-cols-2 self-start rounded-full border border-line bg-white p-1 shadow-sm"
          >
            <motion.span
              aria-hidden="true"
              className="absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-full bg-ink"
              animate={reduceMotion ? undefined : { x: isYearly ? "100%" : "0%" }}
              transition={{ type: "spring", stiffness: 380, damping: 34 }}
            />
            <button
              type="button"
              onClick={() => setBilling("monthly")}
              aria-pressed={!isYearly}
              className={cn(
                "relative z-10 h-9 rounded-full px-5 text-[11px] font-medium transition-colors duration-300",
                !isYearly ? "text-white" : "text-muted hover:text-ink",
              )}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setBilling("yearly")}
              aria-pressed={isYearly}
              className={cn(
                "relative z-10 h-9 rounded-full px-5 text-[11px] font-medium transition-colors duration-300",
                isYearly ? "text-white" : "text-muted hover:text-ink",
              )}
            >
              Yearly
            </button>
          </div>

          <div className="flex items-center gap-2 text-[11px] text-muted">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/15 bg-accent-soft px-2.5 py-1 font-medium text-accent-deep">
              <Sparkles className="h-3 w-3" aria-hidden="true" />
              Save 15%
            </span>
            <span>with yearly billing</span>
          </div>
        </div>

        <div className="mt-5 grid gap-3.5 lg:mt-7 lg:grid-cols-3">
          {plans.map((plan, index) => {
            const displayPrice = isYearly ? plan.yearlyMonthly : plan.price;

            return (
              <Reveal key={plan.name} delay={0.05 * index} className="h-full">
                <article
                  className={cn(
                    "relative flex h-full flex-col overflow-hidden rounded-2xl border p-6 sm:p-7",
                    plan.highlighted
                      ? "border-ink bg-ink text-white shadow-float"
                      : "border-line bg-white transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:border-line-strong hover:shadow-soft",
                  )}
                >
                  {plan.highlighted && (
                    <>
                      <div
                        className="pointer-events-none absolute right-[-20%] top-[-30%] h-64 w-64 rounded-full bg-[radial-gradient(closest-side,rgba(99,102,241,0.22),transparent)]"
                        aria-hidden="true"
                      />
                      <div className="pointer-events-none absolute inset-0 dark-grid opacity-30" aria-hidden="true" />
                    </>
                  )}

                  <div className="relative flex items-start justify-between">
                    <div>
                      <h3
                        className={cn(
                          "text-[17px] font-semibold tracking-[-0.025em]",
                          plan.highlighted ? "text-white" : "text-ink",
                        )}
                      >
                        {plan.name}
                      </h3>
                      {plan.highlighted && (
                        <span className="mt-2 inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/[0.07] px-2 py-0.5 font-mono text-[7px] uppercase tracking-[0.08em] text-white/65">
                          <Sparkles className="h-2.5 w-2.5" aria-hidden="true" />
                          Recommended
                        </span>
                      )}
                    </div>
                    <span
                      className={cn(
                        "rounded-full border px-2 py-0.5 font-mono text-[7px] uppercase tracking-[0.06em]",
                        plan.highlighted
                          ? "border-white/15 bg-white/[0.06] text-white/50"
                          : "border-line bg-paper text-faint",
                      )}
                    >
                      {isYearly ? "Yearly" : "Monthly"}
                    </span>
                  </div>

                  <div className="relative mt-8 flex items-end gap-1">
                    <motion.span
                      key={billing}
                      initial={reduceMotion ? false : { opacity: 0, x: 14 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                      className={cn(
                        "text-[46px] font-semibold leading-none tracking-[-0.06em]",
                        plan.highlighted ? "text-white" : "text-ink",
                      )}
                    >
                      {displayPrice}
                    </motion.span>
                    <span
                      className={cn("pb-1 text-[12px]", plan.highlighted ? "text-white/45" : "text-faint")}
                    >
                      {plan.cadence}
                    </span>
                  </div>

                  <p
                    className={cn(
                      "relative mt-3 max-w-[300px] text-[12px] leading-5",
                      plan.highlighted ? "text-white/55" : "text-muted",
                    )}
                  >
                    {plan.description}
                  </p>

                  <AnimatePresence initial={false}>
                    {isYearly && (
                      <motion.div
                        key="yearly-card"
                        initial={reduceMotion ? false : { opacity: 0, x: 14, height: 0 }}
                        animate={{ opacity: 1, x: 0, height: "auto" }}
                        exit={{ opacity: 0, x: 8, height: 0 }}
                        transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                        className="relative overflow-hidden"
                      >
                        <div
                          className={cn(
                            "mt-4 rounded-xl border px-3 py-2.5",
                            plan.highlighted
                              ? "border-white/12 bg-white/[0.06]"
                              : "border-accent/15 bg-accent-soft",
                          )}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span
                              className={cn(
                                "font-mono text-[7px] uppercase tracking-[0.08em]",
                                plan.highlighted ? "text-white/45" : "text-accent-deep/70",
                              )}
                            >
                              15% off · billed yearly
                            </span>
                            <span
                              className={cn(
                                "font-mono text-[8px] font-medium",
                                plan.highlighted ? "text-[#c7c5ff]" : "text-accent-deep",
                              )}
                            >
                              Save {plan.yearlySaving}
                            </span>
                          </div>
                          <div className="mt-1.5 flex items-baseline justify-between gap-2">
                            <span
                              className={cn(
                                "text-[13px] font-semibold tracking-[-0.02em]",
                                plan.highlighted ? "text-white" : "text-ink",
                              )}
                            >
                              {plan.yearlyTotal}
                            </span>
                            <span
                              className={cn("text-[9px]", plan.highlighted ? "text-white/45" : "text-faint")}
                            >
                              per year
                            </span>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div
                    className={cn(
                      "relative mt-7 border-t pt-5",
                      plan.highlighted ? "border-white/10" : "border-line",
                    )}
                  >
                    <ul className="space-y-2.5">
                      {plan.features.map((feature) => (
                        <li
                          key={feature}
                          className={cn(
                            "flex items-start gap-2 text-[11.5px] leading-5",
                            plan.highlighted ? "text-white/72" : "text-muted",
                          )}
                        >
                          <Check
                            className={cn(
                              "mt-0.5 h-3 w-3 shrink-0",
                              plan.highlighted ? "text-[#a5a3ff]" : "text-accent",
                            )}
                            aria-hidden="true"
                            strokeWidth={2}
                          />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="relative mt-auto pt-8">
                    <EarlyAccessButton
                      variant={plan.highlighted ? "inverse" : "secondary"}
                      size="md"
                      source={`pricing-${plan.name.toLowerCase()}-${billing}`}
                      plan={plan.name}
                      className="w-full"
                    >
                      {plan.cta}
                    </EarlyAccessButton>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-3.5 overflow-hidden rounded-2xl border border-line bg-paper">
            <div className="grid gap-6 p-6 sm:p-8 lg:grid-cols-[0.9fr_1.1fr_auto] lg:items-center lg:gap-10">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[17px] font-semibold tracking-[-0.025em] text-ink">Enterprise</span>
                  <span className="rounded-full border border-line bg-white px-2 py-0.5 font-mono text-[7px] uppercase tracking-[0.06em] text-faint">
                    Custom
                  </span>
                </div>
                <p className="mt-2 max-w-[280px] text-[12px] leading-5 text-muted">
                  For larger operations with complex teams, controls and integration requirements.
                </p>
              </div>

              <ul className="grid gap-x-6 gap-y-2 sm:grid-cols-2">
                {["Custom pricing", "SSO and advanced permissions", "Custom SLAs", "Dedicated onboarding"].map(
                  (feature) => (
                    <li key={feature} className="flex items-center gap-2 text-[11px] text-muted">
                      <Check className="h-3 w-3 shrink-0 text-accent" aria-hidden="true" />
                      {feature}
                    </li>
                  ),
                )}
              </ul>

              <EarlyAccessButton
                variant="primary"
                size="md"
                source="pricing-enterprise"
                plan="Enterprise"
                className="w-full lg:w-auto"
              >
                Talk to us
              </EarlyAccessButton>
            </div>
          </div>
        </Reveal>

        <div className="mt-6 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
          <p className="text-[10px] leading-5 text-faint">
            Prices shown in USD. Yearly billing is 15% off the monthly price and is billed annually.
            Early-access pricing is subject to change before general availability; final limits and inclusions
            will be confirmed with your plan.
          </p>
          <span className="inline-flex shrink-0 items-center gap-1.5 text-[10px] font-medium text-muted">
            No card required
            <ArrowRight className="h-3 w-3" aria-hidden="true" />
          </span>
        </div>
      </div>
    </section>
  );
}
