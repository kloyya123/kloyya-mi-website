import { PageShell } from "@/components/pages/page-shell";

const sections = [
  {
    title: "What we collect",
    body: (
      <p>
        When you request early access, we collect the details you submit: your full name, work email, business
        name, type of service business, team size and any plan interest. We may also receive standard technical
        information from your browser, such as the pages you visit and the device you use.
      </p>
    ),
  },
  {
    title: "How we use it",
    body: (
      <>
        <p>
          We use early-access information to evaluate fit, contact you about the programme and understand which
          service businesses Kloyya should be built for first. We may use it to send relevant product updates.
        </p>
        <p>We do not sell your personal information.</p>
      </>
    ),
  },
  {
    title: "Storage and processing",
    body: (
      <p>
        Early-access submissions are stored in Supabase, a hosted database provider. We use service providers
        for infrastructure and communication where needed, and we require them to handle data appropriately.
        We retain early-access information for as long as it is needed to operate the programme, unless you ask
        us to delete it.
      </p>
    ),
  },
  {
    title: "Cookies and analytics",
    body: (
      <p>
        This website does not currently use advertising cookies. If we add analytics or product analytics in the
        future, we will update this policy and provide appropriate choices where required.
      </p>
    ),
  },
  {
    title: "Your choices",
    body: (
      <p>
        You can ask us to access, correct or delete the information you have submitted, or ask us to stop
        contacting you, by emailing{" "}
        <a className="font-medium text-ink underline decoration-line-strong underline-offset-4" href="mailto:hello@kloyya.com">
          hello@kloyya.com
        </a>
        . We may need to verify your request before acting on it.
      </p>
    ),
  },
  {
    title: "Changes to this policy",
    body: (
      <p>
        Kloyya is in active development. We may update this policy as the product and our data practices evolve.
        The latest version will always be published on this page.
      </p>
    ),
  },
];

export function PrivacyPage() {
  return (
    <PageShell
      eyebrow="Legal"
      title="Privacy policy"
      intro="This policy explains how Kloyya handles information collected through this website and the early-access programme. It is written in plain language because privacy should be understandable."
    >
      <div className="space-y-9">
        <div className="rounded-xl border border-line bg-white px-4 py-3">
          <p className="font-mono text-[9px] uppercase tracking-[0.1em] text-faint">
            Last updated · December 2026
          </p>
        </div>
        {sections.map((section) => (
          <section key={section.title}>
            <h2 className="text-[17px] font-semibold tracking-[-0.025em] text-ink">{section.title}</h2>
            <div className="mt-3 space-y-3 text-[13px] leading-6 text-muted">{section.body}</div>
          </section>
        ))}
        <section className="rounded-xl border border-line bg-white p-5">
          <h2 className="text-[15px] font-semibold tracking-[-0.02em] text-ink">Contact</h2>
          <p className="mt-2 text-[13px] leading-6 text-muted">
            Questions about privacy can be sent to{" "}
            <a
              className="font-medium text-ink underline decoration-line-strong underline-offset-4"
              href="mailto:hello@kloyya.com"
            >
              hello@kloyya.com
            </a>
            .
          </p>
        </section>
      </div>
    </PageShell>
  );
}
