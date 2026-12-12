import { Check, ShieldCheck, UserRoundCheck, X } from "lucide-react";
import { useState } from "react";
import { Reveal } from "@/components/ui/reveal";
import { SectionLabel } from "@/components/ui/section-label";
import { cn } from "@/lib/cn";

type PolicyRow = {
  id: string;
  label: string;
  detail: string;
  automatic: boolean;
};

const initialPolicies: PolicyRow[] = [
  {
    id: "quotes",
    label: "Quotes above $1,500",
    detail: "Escalate to owner",
    automatic: false,
  },
  {
    id: "discounts",
    label: "Same-day discounts",
    detail: "Escalate to owner",
    automatic: false,
  },
  {
    id: "requests",
    label: "New customer requests",
    detail: "Respond automatically",
    automatic: true,
  },
  {
    id: "reassignment",
    label: "Worker reassignment",
    detail: "Operations manager",
    automatic: true,
  },
];

type Approval = {
  id: string;
  title: string;
  detail: string;
  amount: string;
  tone: string;
};

const approvals: Approval[] = [
  {
    id: "quote",
    title: "Approve quote",
    detail: "Waverley Apartments · above threshold",
    amount: "$2,480",
    tone: "Quote",
  },
  {
    id: "refund",
    title: "Approve refund",
    detail: "Harbor Dental Studio · service complaint",
    amount: "$180",
    tone: "Refund",
  },
];

function Toggle({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={`${label}: ${checked ? "automatic" : "owner approval"}`}
      onClick={onChange}
      className={cn(
        "relative h-5 w-9 shrink-0 rounded-full border transition-colors duration-200",
        checked ? "border-accent bg-accent" : "border-line-strong bg-paper-deep",
      )}
    >
      <span
        className={cn(
          "absolute top-0.5 h-3.5 w-3.5 rounded-full bg-white shadow-sm transition-transform duration-200",
          checked ? "translate-x-[17px]" : "translate-x-0.5",
        )}
      />
    </button>
  );
}

export function OversightSection() {
  const [policies, setPolicies] = useState(initialPolicies);
  const [decisions, setDecisions] = useState<Record<string, "approved" | "declined">>({});

  const togglePolicy = (id: string) => {
    setPolicies((current) =>
      current.map((policy) => (policy.id === id ? { ...policy, automatic: !policy.automatic } : policy)),
    );
  };

  const decide = (id: string, decision: "approved" | "declined") => {
    setDecisions((current) => ({ ...current, [id]: decision }));
  };

  return (
    <section id="oversight" className="relative overflow-hidden py-20 sm:py-24 lg:py-32">
      <div className="pointer-events-none absolute inset-y-0 left-1/2 w-px bg-line/60" aria-hidden="true" />
      <div className="container-wide relative">
        <Reveal>
          <SectionLabel index="07">Human oversight</SectionLabel>
        </Reveal>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-end lg:gap-16">
          <Reveal delay={0.04}>
            <h2 className="section-heading max-w-[680px] text-[clamp(2.35rem,5.3vw,4.35rem)] text-ink">
              You set the rules. Kloyya handles the work.
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="max-w-[440px] text-[15px] leading-7 text-muted lg:pb-1">
              Automation without control is a liability. Kloyya operates inside the boundaries you define —
              and brings decisions back to you when they fall outside them.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-8 lg:mt-16 lg:grid-cols-[0.86fr_1.14fr] lg:gap-14">
          <div>
            <div className="space-y-0 border-t border-line">
              {[
                {
                  title: "Owners control pricing and business policies",
                  detail: "Set margins, discount limits, service rules and escalation thresholds.",
                },
                {
                  title: "Owners define roles and permissions",
                  detail: "Decide what each person and each automated process is allowed to do.",
                },
                {
                  title: "Kloyya executes approved operations",
                  detail: "Routine work moves forward without waiting for a manual hand-off.",
                },
                {
                  title: "Unusual situations are escalated",
                  detail: "Out-of-policy requests come to a human with context and a recommendation.",
                },
                {
                  title: "Owners retain visibility and control",
                  detail: "Every action is recorded. You can inspect, adjust and intervene at any point.",
                },
              ].map((item, index) => (
                <Reveal key={item.title} delay={0.035 * index}>
                  <div className="group flex gap-4 border-b border-line py-5">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-line bg-white font-mono text-[8px] text-muted">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="text-[13px] font-semibold tracking-[-0.01em] text-ink">{item.title}</h3>
                      <p className="mt-1 text-[12px] leading-5 text-muted">{item.detail}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            <div className="mt-6 flex items-center gap-3 rounded-xl border border-line bg-white px-4 py-3">
              <ShieldCheck className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
              <p className="text-[11px] leading-5 text-muted">
                The approval layer sits above every operational engine. Control is not an add-on.
              </p>
            </div>
          </div>

          <Reveal delay={0.1}>
            <div className="relative">
              <div className="overflow-hidden rounded-2xl border border-line-strong bg-white shadow-float">
                <div className="flex items-center justify-between border-b border-line bg-[#fcfcfa] px-4 py-3">
                  <div className="flex items-center gap-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-ink text-white">
                      <span className="font-mono text-[9px] font-semibold">K</span>
                    </span>
                    <span className="text-[11px] font-semibold text-ink">Approval policy</span>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-success/15 bg-success-soft px-2 py-0.5 font-mono text-[7px] uppercase tracking-[0.06em] text-success">
                    <span className="h-1 w-1 rounded-full bg-success" />
                    Active
                  </span>
                </div>

                <div className="p-3 sm:p-4">
                  <div className="mb-2 flex items-center justify-between px-1">
                    <span className="font-mono text-[8px] uppercase tracking-[0.1em] text-faint">Rule</span>
                    <span className="font-mono text-[8px] uppercase tracking-[0.1em] text-faint">
                      Approval
                    </span>
                  </div>
                  <div className="divide-y divide-line rounded-xl border border-line">
                    {policies.map((policy) => (
                      <div key={policy.id} className="flex items-center gap-3 px-3 py-2.5">
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-[10.5px] font-medium text-ink">{policy.label}</p>
                          <p className="mt-0.5 text-[8.5px] text-faint">{policy.detail}</p>
                        </div>
                        <span
                          className={cn(
                            "hidden whitespace-nowrap rounded-full px-2 py-0.5 font-mono text-[7px] uppercase tracking-[0.04em] sm:inline",
                            policy.automatic
                              ? "bg-accent-soft text-accent-deep"
                              : "bg-warning-soft text-warning",
                          )}
                        >
                          {policy.automatic ? "Automatic" : "Human"}
                        </span>
                        <Toggle
                          checked={policy.automatic}
                          onChange={() => togglePolicy(policy.id)}
                          label={policy.label}
                        />
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 rounded-xl border border-line bg-paper/60">
                    <div className="flex items-center justify-between border-b border-line px-3 py-2">
                      <div className="flex items-center gap-1.5">
                        <UserRoundCheck className="h-3 w-3 text-accent" aria-hidden="true" />
                        <span className="text-[10px] font-semibold text-ink">Waiting for you</span>
                      </div>
                      <span className="rounded-full bg-ink px-1.5 py-0.5 font-mono text-[7px] text-white">
                        {approvals.filter((approval) => !decisions[approval.id]).length}
                      </span>
                    </div>

                    <div className="divide-y divide-line">
                      {approvals.map((approval) => {
                        const decision = decisions[approval.id];
                        return (
                          <div key={approval.id} className="px-3 py-2.5">
                            <div className="flex items-start justify-between gap-3">
                              <div className="min-w-0">
                                <div className="flex items-center gap-1.5">
                                  <span className="rounded-full border border-line bg-white px-1.5 py-0.5 font-mono text-[6.5px] uppercase tracking-[0.05em] text-faint">
                                    {approval.tone}
                                  </span>
                                  <span className="text-[9.5px] font-medium text-ink">{approval.title}</span>
                                </div>
                                <p className="mt-1 truncate text-[8px] text-muted">{approval.detail}</p>
                              </div>
                              <span className="font-mono text-[9px] font-medium text-ink">{approval.amount}</span>
                            </div>

                            {decision ? (
                              <div
                                className={cn(
                                  "mt-2 flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-[8px] font-medium",
                                  decision === "approved"
                                    ? "bg-success-soft text-success"
                                    : "bg-[#fef3f2] text-danger",
                                )}
                              >
                                {decision === "approved" ? (
                                  <Check className="h-2.5 w-2.5" aria-hidden="true" />
                                ) : (
                                  <X className="h-2.5 w-2.5" aria-hidden="true" />
                                )}
                                {decision === "approved"
                                  ? "Approved — Kloyya will proceed"
                                  : "Declined — back to operations"}
                              </div>
                            ) : (
                              <div className="mt-2 flex items-center gap-1.5">
                                <button
                                  type="button"
                                  onClick={() => decide(approval.id, "approved")}
                                  className="inline-flex h-6 items-center gap-1 rounded-full bg-ink px-2.5 text-[8px] font-medium text-white transition-colors hover:bg-ink-soft"
                                >
                                  <Check className="h-2.5 w-2.5" aria-hidden="true" />
                                  Approve
                                </button>
                                <button
                                  type="button"
                                  onClick={() => decide(approval.id, "declined")}
                                  className="inline-flex h-6 items-center gap-1 rounded-full border border-line bg-white px-2.5 text-[8px] font-medium text-muted transition-colors hover:border-line-strong hover:text-ink"
                                >
                                  Decline
                                </button>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-line bg-paper px-4 py-2.5">
                  <span className="font-mono text-[7px] uppercase tracking-[0.1em] text-faint">
                    Policy engine · owner controlled
                  </span>
                  <span className="flex items-center gap-1 font-mono text-[7px] uppercase tracking-[0.1em] text-muted">
                    Owner access
                    <Check className="h-2.5 w-2.5" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
