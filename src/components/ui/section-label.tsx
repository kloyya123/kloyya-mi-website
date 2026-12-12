import { cn } from "@/lib/cn";

type SectionLabelProps = {
  index: string;
  children: string;
  inverse?: boolean;
  className?: string;
};

export function SectionLabel({ index, children, inverse = false, className }: SectionLabelProps) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <span
        className={cn(
          "eyebrow inline-flex h-6 min-w-7 items-center justify-center rounded-full border px-2",
          inverse ? "border-white/15 text-white/55" : "border-line-strong bg-white text-muted",
        )}
      >
        {index}
      </span>
      <span className={cn("eyebrow", inverse ? "text-white/50" : "text-muted")}>{children}</span>
      <span className={cn("h-px w-8 sm:w-14", inverse ? "bg-white/15" : "bg-line-strong")} />
    </div>
  );
}
