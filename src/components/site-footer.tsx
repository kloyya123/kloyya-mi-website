import { ArrowUpRight } from "lucide-react";
import { EarlyAccessButton } from "@/components/early-access/early-access-button";
import { Logo } from "@/components/ui/logo";
import { RouteLink } from "@/lib/router";

const columns = [
  {
    title: "Product",
    links: [
      { label: "Platform", href: "#product" },
      { label: "How it works", href: "#how-it-works" },
      { label: "Architecture", href: "#architecture" },
      { label: "Pricing", href: "#pricing" },
    ],
  },
  {
    title: "Solutions",
    links: [
      { label: "Cleaning companies", href: "#solutions" },
      { label: "Maintenance", href: "#solutions" },
      { label: "Plumbing & electrical", href: "#solutions" },
      { label: "Construction & trades", href: "#solutions" },
      { label: "Home services", href: "#solutions" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "#about" },
      { label: "Human oversight", href: "#oversight" },
      { label: "Contact", href: "mailto:hello@kloyya.com" },
      { label: "Sign in", href: "/sign-in" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-ink text-white">
      <div className="pointer-events-none absolute inset-0 dark-grid opacity-30" aria-hidden="true" />
      <div className="container-wide relative">
        <div className="grid gap-12 py-14 sm:py-16 lg:grid-cols-[1.2fr_1.8fr] lg:gap-20 lg:py-20">
          <div>
            <Logo inverted markClassName="h-8 w-8" wordmarkClassName="text-[22px]" />
            <p className="mt-5 max-w-[280px] text-[13px] leading-6 text-white/45">
              The operating system for service businesses. From the first customer request to a completed,
              paid job.
            </p>

            <div className="mt-7">
              <EarlyAccessButton
                variant="outline-inverse"
                size="sm"
                source="footer"
                className="text-[12px]"
              >
                Get early access
              </EarlyAccessButton>
            </div>

            <div className="mt-8 flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#7c79ff] animate-pulse-dot" />
              <span className="font-mono text-[8px] uppercase tracking-[0.12em] text-white/35">
                Early access · Onboarding now
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {columns.map((column) => (
              <div key={column.title}>
                <h2 className="font-mono text-[8px] uppercase tracking-[0.14em] text-white/30">{column.title}</h2>
                <ul className="mt-4 space-y-3">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      {link.href.startsWith("/") ? (
                        <RouteLink
                          href={link.href}
                          className="inline-flex items-center gap-1 text-[12px] text-white/55 transition-colors hover:text-white"
                        >
                          {link.label}
                        </RouteLink>
                      ) : (
                        <a
                          href={link.href}
                          className="inline-flex items-center gap-1 text-[12px] text-white/55 transition-colors hover:text-white"
                        >
                          {link.label}
                          {link.href.startsWith("mailto:") && (
                            <ArrowUpRight className="h-2.5 w-2.5" aria-hidden="true" />
                          )}
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-white/10 py-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span className="font-mono text-[8px] uppercase tracking-[0.1em] text-white/30">
              © 2026–2027 Kloyya. All rights reserved.
            </span>
            <RouteLink
              href="/privacy"
              className="font-mono text-[8px] uppercase tracking-[0.1em] text-white/30 transition-colors hover:text-white/70"
            >
              Privacy policy
            </RouteLink>
            <RouteLink
              href="/terms"
              className="font-mono text-[8px] uppercase tracking-[0.1em] text-white/30 transition-colors hover:text-white/70"
            >
              Terms of service
            </RouteLink>
          </div>
          <span className="font-mono text-[8px] uppercase tracking-[0.1em] text-white/25">
            Built for service businesses
          </span>
        </div>
      </div>
    </footer>
  );
}
