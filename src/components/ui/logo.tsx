import logoMark from "@/assets/kloyya-logo.png";
import logoMarkInverted from "@/assets/kloyya-logo-white.png";
import { cn } from "@/lib/cn";

type LogoProps = {
  inverted?: boolean;
  markOnly?: boolean;
  className?: string;
  markClassName?: string;
  wordmarkClassName?: string;
};

export function KloyyaMark({ className, inverted = false }: { className?: string; inverted?: boolean }) {
  return (
    <img
      src={inverted ? logoMarkInverted : logoMark}
      alt=""
      aria-hidden="true"
      draggable={false}
      className={cn("h-8 w-8 select-none object-contain", className)}
    />
  );
}

export function Logo({
  inverted = false,
  markOnly = false,
  className,
  markClassName,
  wordmarkClassName,
}: LogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <KloyyaMark inverted={inverted} className={markClassName} />
      {!markOnly && (
        <span
          className={cn(
            "text-[21px] font-semibold leading-none tracking-[-0.045em]",
            inverted ? "text-white" : "text-ink",
            wordmarkClassName,
          )}
        >
          Kloyya
        </span>
      )}
    </span>
  );
}
