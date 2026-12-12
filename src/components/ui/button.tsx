import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "inverse" | "outline-inverse" | "ghost";
type Size = "sm" | "md" | "lg";

export function buttonClass({
  variant = "primary",
  size = "md",
  className,
}: {
  variant?: Variant;
  size?: Size;
  className?: string;
} = {}) {
  return cn(
    "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border font-medium transition-[background-color,border-color,color,transform,box-shadow] duration-300 focus-visible:outline-2 focus-visible:outline-offset-3 disabled:pointer-events-none disabled:opacity-55",
    "active:translate-y-px",
    variant === "primary" &&
      "border-ink bg-ink text-white shadow-[0_1px_0_rgba(255,255,255,0.16)_inset] hover:border-ink-soft hover:bg-ink-soft",
    variant === "secondary" &&
      "border-line-strong bg-white text-ink hover:border-ink/30 hover:bg-paper",
    variant === "inverse" && "border-white bg-white text-ink hover:bg-paper",
    variant === "outline-inverse" &&
      "border-white/22 bg-white/[0.04] text-white hover:border-white/40 hover:bg-white/10",
    variant === "ghost" && "border-transparent bg-transparent text-ink hover:bg-ink/[0.05]",
    size === "sm" && "h-9 px-4 text-[13px]",
    size === "md" && "h-11 px-5 text-sm",
    size === "lg" && "h-[50px] px-6 text-[15px]",
    className,
  );
}

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  size?: Size;
};

export function Button({ variant = "primary", size = "md", className, type = "button", ...props }: ButtonProps) {
  return <button type={type} className={buttonClass({ variant, size, className })} {...props} />;
}
