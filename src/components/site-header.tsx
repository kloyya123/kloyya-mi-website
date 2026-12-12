import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { EarlyAccessButton } from "@/components/early-access/early-access-button";
import { Logo } from "@/components/ui/logo";
import { RouteLink } from "@/lib/router";
import { cn } from "@/lib/cn";
import { useLockBodyScroll } from "@/lib/use-lock-body-scroll";

const navLinks = [
  { label: "Product", href: "#product" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Solutions", href: "#solutions" },
  { label: "Pricing", href: "#pricing" },
  { label: "About", href: "#about" },
];

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const reduceMotion = useReducedMotion();
  useLockBodyScroll(mobileOpen);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const ids = ["product", "how-it-works", "solutions", "pricing", "about"];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => Boolean(element));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveSection(`#${visible.target.id}`);
      },
      { rootMargin: "-28% 0px -58% 0px", threshold: [0, 0.15, 0.4] },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [mobileOpen]);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-50 border-b transition-[background-color,border-color,box-shadow] duration-300",
          scrolled
            ? "border-line/90 bg-white/88 shadow-[0_8px_30px_-24px_rgba(11,11,14,0.35)] backdrop-blur-xl"
            : "border-transparent bg-paper/70 backdrop-blur-md",
        )}
      >
        <div className="container-wide grid h-[68px] grid-cols-[1fr_auto_1fr] items-center">
          <a href="#top" className="w-fit rounded-lg" aria-label="Kloyya home">
            <Logo markClassName="h-[30px] w-[30px]" wordmarkClassName="text-[20px]" />
          </a>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-1 rounded-full border border-transparent px-1">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={cn(
                      "relative inline-flex h-8 items-center rounded-full px-3 text-[13px] font-medium transition-colors",
                      activeSection === link.href
                        ? "text-ink"
                        : "text-muted hover:bg-ink/[0.04] hover:text-ink",
                    )}
                  >
                    {link.label}
                    {activeSection === link.href && (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-x-2.5 -bottom-[1px] h-px bg-ink"
                        transition={{ type: "spring", stiffness: 380, damping: 34 }}
                      />
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center justify-end gap-2 sm:gap-3">
            <RouteLink
              href="/sign-in"
              className="hidden rounded-full px-3 py-2 text-[13px] font-medium text-muted transition-colors hover:text-ink sm:inline-flex"
            >
              Sign in
            </RouteLink>
            <EarlyAccessButton
              size="sm"
              source="header"
              className="hidden sm:inline-flex"
              withArrow={false}
            >
              Get early access
            </EarlyAccessButton>
            <button
              type="button"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-line-strong bg-white text-ink lg:hidden"
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              onClick={() => setMobileOpen((value) => !value)}
            >
              {mobileOpen ? (
                <X className="h-[18px] w-[18px]" aria-hidden="true" />
              ) : (
                <Menu className="h-[18px] w-[18px]" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation"
            className="fixed inset-x-0 bottom-0 top-[68px] z-40 overflow-y-auto border-t border-line bg-paper lg:hidden"
            initial={reduceMotion ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="container-wide flex min-h-full flex-col pb-8 pt-7">
              <nav aria-label="Mobile primary">
                <ul className="divide-y divide-line border-y border-line">
                  {navLinks.map((link, index) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        onClick={() => setMobileOpen(false)}
                        className="flex items-center justify-between py-5 text-[26px] font-medium tracking-[-0.035em] text-ink"
                      >
                        <span className="flex items-baseline gap-3">
                          <span className="font-mono text-[10px] font-normal tracking-[0.1em] text-faint">
                            0{index + 1}
                          </span>
                          {link.label}
                        </span>
                        <ArrowUpRight className="h-4 w-4 text-faint" aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="mt-8 flex flex-col gap-3">
                <EarlyAccessButton
                  size="lg"
                  source="mobile-menu"
                  className="w-full"
                >
                  Get early access
                </EarlyAccessButton>
                <RouteLink
                  href="/sign-in"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex h-11 items-center justify-center rounded-full border border-line-strong bg-white text-sm font-medium text-ink"
                >
                  Sign in
                </RouteLink>
              </div>

              <div className="mt-auto flex items-center justify-between pt-10 text-faint">
                <span className="eyebrow">The operating system for service businesses</span>
                <span className="eyebrow">2026–2027</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
