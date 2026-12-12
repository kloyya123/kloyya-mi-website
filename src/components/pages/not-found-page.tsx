import { ArrowLeft } from "lucide-react";
import { PageShell } from "@/components/pages/page-shell";
import { RouteLink } from "@/lib/router";

export function NotFoundPage() {
  return (
    <PageShell
      eyebrow="404"
      title="This page doesn’t exist."
      intro="The link may be outdated, or the page may have moved. The operating system is still under construction."
    >
      <RouteLink
        href="/"
        className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-ink bg-ink px-5 text-sm font-medium text-white transition-colors hover:bg-ink-soft"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to Kloyya
      </RouteLink>
    </PageShell>
  );
}
