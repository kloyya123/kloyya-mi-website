import { ArrowRight, KeyRound, LockKeyhole, Mail, ShieldCheck } from "lucide-react";
import { EarlyAccessButton } from "@/components/early-access/early-access-button";
import { PageShell } from "@/components/pages/page-shell";

export function SignInPage() {
  return (
    <PageShell
      eyebrow="Workspace"
      title="Sign in to Kloyya."
      intro="Kloyya is currently onboarding a small group of early-access partners. Workspace access is provisioned manually while we build."
      aside={
        <div className="rounded-2xl border border-line bg-ink p-5 text-white">
          <span className="font-mono text-[8px] uppercase tracking-[0.12em] text-white/35">Access status</span>
          <div className="mt-4 flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#7c79ff] animate-pulse-dot" />
            <span className="text-[12px] font-medium text-white/75">Private early access</span>
          </div>
          <p className="mt-3 text-[11px] leading-5 text-white/45">
            Invitations are sent directly to the workspace email provided during onboarding.
          </p>
          <div className="mt-5 border-t border-white/10 pt-4">
            <a
              href="mailto:hello@kloyya.com"
              className="inline-flex items-center gap-1.5 text-[11px] font-medium text-white/60 transition-colors hover:text-white"
            >
              Contact the team
              <ArrowRight className="h-3 w-3" aria-hidden="true" />
            </a>
          </div>
        </div>
      }
    >
      <div className="space-y-6">
        <div className="rounded-2xl border border-line bg-white p-6 sm:p-8">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-paper text-ink">
            <LockKeyhole className="h-5 w-5" aria-hidden="true" strokeWidth={1.6} />
          </div>
          <h2 className="mt-5 text-[22px] font-semibold tracking-[-0.035em] text-ink">Workspace access is invite-only.</h2>
          <p className="mt-3 max-w-[520px] text-[13px] leading-6 text-muted">
            If your business has been invited, use the secure sign-in link in your invitation email. If you
            don’t have an invite yet, request early access and we’ll be in touch when the next cohort opens.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <EarlyAccessButton source="sign-in" size="md">
              Request early access
            </EarlyAccessButton>
            <a
              href="mailto:hello@kloyya.com"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-line-strong bg-white px-5 text-sm font-medium text-ink transition-colors hover:border-ink/30 hover:bg-paper"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              Email support
            </a>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          {[
            {
              icon: KeyRound,
              title: "Invite only",
              detail: "Access is linked to your workspace email.",
            },
            {
              icon: ShieldCheck,
              title: "Secure by default",
              detail: "The product is being hardened with design partners.",
            },
            {
              icon: LockKeyhole,
              title: "No public login",
              detail: "We will open workspace sign-in more broadly at launch.",
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="rounded-xl border border-line bg-white p-4">
                <Icon className="h-4 w-4 text-accent" aria-hidden="true" strokeWidth={1.6} />
                <h3 className="mt-3 text-[12px] font-semibold text-ink">{item.title}</h3>
                <p className="mt-1 text-[10.5px] leading-5 text-muted">{item.detail}</p>
              </div>
            );
          })}
        </div>

        <p className="text-[11px] leading-5 text-faint">
          If you believe you should already have access, email{" "}
          <a
            href="mailto:hello@kloyya.com"
            className="font-medium text-ink underline decoration-line-strong underline-offset-4"
          >
            hello@kloyya.com
          </a>{" "}
          and we’ll help.
        </p>
      </div>
    </PageShell>
  );
}
