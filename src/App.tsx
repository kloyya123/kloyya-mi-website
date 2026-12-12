import { useEffect, type ReactNode } from "react";
import { EarlyAccessProvider } from "@/components/early-access/early-access-context";
import { NotFoundPage } from "@/components/pages/not-found-page";
import { PrivacyPage } from "@/components/pages/privacy-page";
import { SignInPage } from "@/components/pages/sign-in-page";
import { TermsPage } from "@/components/pages/terms-page";
import { AboutSection } from "@/components/sections/about-section";
import { ArchitectureSection } from "@/components/sections/architecture-section";
import { FinalCtaSection } from "@/components/sections/final-cta-section";
import { HeroSection } from "@/components/sections/hero-section";
import { OversightSection } from "@/components/sections/oversight-section";
import { PricingSection } from "@/components/sections/pricing-section";
import { ProblemSection } from "@/components/sections/problem-section";
import { SolutionSection } from "@/components/sections/solution-section";
import { SolutionsSection } from "@/components/sections/solutions-section";
import { WorkflowSection } from "@/components/sections/workflow-section";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { RouterProvider, useRouter } from "@/lib/router";

const routeMeta: Record<string, { title: string; description: string }> = {
  "/": {
    title: "Kloyya — The operating system for service businesses",
    description:
      "Kloyya manages the daily operations of service businesses — from customer requests and bookings to worker coordination, job completion and payments.",
  },
  "/privacy": {
    title: "Privacy policy — Kloyya",
    description:
      "How Kloyya handles information collected through the website and the early-access programme.",
  },
  "/terms": {
    title: "Terms of service — Kloyya",
    description: "The terms that govern use of the Kloyya website and early-access programme.",
  },
  "/sign-in": {
    title: "Workspace sign-in — Kloyya",
    description: "Kloyya workspace sign-in is currently limited to early-access partners.",
  },
};

function HomePage() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <HeroSection />
        <ProblemSection />
        <SolutionSection />
        <WorkflowSection />
        <ArchitectureSection />
        <SolutionsSection />
        <AboutSection />
        <OversightSection />
        <PricingSection />
        <FinalCtaSection />
      </main>
      <SiteFooter />
    </>
  );
}

function AppContent() {
  const { pathname } = useRouter();
  const normalizedPath = pathname.replace(/\/+$/, "") || "/";
  const meta = routeMeta[normalizedPath];

  useEffect(() => {
    document.title = meta?.title ?? "Page not found — Kloyya";
    const descriptionTag = document.querySelector('meta[name="description"]');
    descriptionTag?.setAttribute("content", meta?.description ?? "The requested page could not be found.");
    window.scrollTo(0, 0);
  }, [normalizedPath, meta]);

  let content: ReactNode;

  if (normalizedPath === "/") content = <HomePage />;
  else if (normalizedPath === "/privacy") content = <PrivacyPage />;
  else if (normalizedPath === "/terms") content = <TermsPage />;
  else if (normalizedPath === "/sign-in") content = <SignInPage />;
  else content = <NotFoundPage />;

  return (
    <>
      <a
        href="#main"
        className="sr-only z-[200] rounded-full bg-ink px-4 py-2 text-sm text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      {content}
    </>
  );
}

export function App() {
  return (
    <RouterProvider>
      <EarlyAccessProvider>
        <AppContent />
      </EarlyAccessProvider>
    </RouterProvider>
  );
}
