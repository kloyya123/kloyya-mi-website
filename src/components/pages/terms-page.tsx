import { PageShell } from "@/components/pages/page-shell";

const sections = [
  {
    title: "Using this website",
    body: (
      <p>
        This website provides information about Kloyya and the early-access programme. You may use it for
        lawful, personal or internal business purposes. You may not attempt to disrupt the site, access
        systems you are not authorised to use, or copy the site in a way that infringes our rights.
      </p>
    ),
  },
  {
    title: "Early access",
    body: (
      <p>
        Requesting early access is an expression of interest, not a binding agreement. It does not create an
        entitlement to the product, a specific launch date or a particular price. We may invite businesses based
        on fit, capacity and stage of development, and we may change the programme as we learn.
      </p>
    ),
  },
  {
    title: "Product information",
    body: (
      <p>
        Kloyya is in active development. Product screens and workflows shown on this website are
        representative of the Kloyya product. Features, pricing and availability may change before general
        availability. Early-access pricing is not an offer and will be confirmed separately.
      </p>
    ),
  },
  {
    title: "Intellectual property",
    body: (
      <p>
        The Kloyya name, logo, website design, written content and product concepts are owned by Kloyya or its
        licensors. You may not use them for commercial purposes without written permission. Third-party names
        and marks remain the property of their respective owners.
      </p>
    ),
  },
  {
    title: "No warranties",
    body: (
      <p>
        This website and its content are provided on an “as is” basis. To the extent permitted by law, we make
        no warranties about accuracy, availability or fitness for a particular purpose. Nothing in these terms
        excludes rights that cannot legally be excluded.
      </p>
    ),
  },
  {
    title: "Contact",
    body: (
      <p>
        Questions about these terms can be sent to{" "}
        <a
          className="font-medium text-ink underline decoration-line-strong underline-offset-4"
          href="mailto:hello@kloyya.com"
        >
          hello@kloyya.com
        </a>
        .
      </p>
    ),
  },
];

export function TermsPage() {
  return (
    <PageShell
      eyebrow="Legal"
      title="Terms of service"
      intro="These terms govern your use of the Kloyya website and early-access programme. They are intended to be clear, fair and proportionate to a product that is still being built."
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
      </div>
    </PageShell>
  );
}
