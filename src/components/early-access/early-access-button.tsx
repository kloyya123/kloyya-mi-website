import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { useEarlyAccess } from "@/components/early-access/early-access-context";
import { buttonClass } from "@/components/ui/button";

type EarlyAccessButtonProps = {
  children?: ReactNode;
  className?: string;
  variant?: "primary" | "secondary" | "inverse" | "outline-inverse" | "ghost";
  size?: "sm" | "md" | "lg";
  plan?: string;
  source?: string;
  withArrow?: boolean;
};

export function EarlyAccessButton({
  children = "Get early access",
  className,
  variant = "primary",
  size = "md",
  plan,
  source = "website",
  withArrow = true,
}: EarlyAccessButtonProps) {
  const { open } = useEarlyAccess();

  return (
    <button
      type="button"
      onClick={() => open({ plan, source })}
      className={buttonClass({ variant, size, className })}
    >
      {children}
      {withArrow && <ArrowRight aria-hidden="true" className="h-4 w-4" strokeWidth={1.8} />}
    </button>
  );
}
