import { cn } from "@/lib/cn";

export type IndustryMarkKind =
  | "cleaning"
  | "maintenance"
  | "plumbing"
  | "landscaping"
  | "home"
  | "construction"
  | "network";

const accent = "#4f46e5";

/**
 * Custom sector emblems. These are abstract industry marks drawn for the
 * marketing site — not customer or partner logos — and each one carries a
 * small looping motion so the "who it's for" cards feel operational.
 */
export function IndustryMark({ kind, className }: { kind: IndustryMarkKind; className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      className={cn("h-6 w-6", className)}
      fill="none"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      {kind === "cleaning" && (
        <>
          <path
            d="M20 5.5l2.6 9.9 9.9 2.6-9.9 2.6L20 30.5l-2.6-9.9L7.5 18l9.9-2.6z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <g className="animate-orbit" style={{ transformOrigin: "20px 20px" }}>
            <circle cx="31" cy="9" r="1.8" fill={accent} />
            <circle cx="9" cy="31" r="1.2" fill="currentColor" />
          </g>
          <circle cx="10" cy="11" r="1" fill={accent} className="animate-glow" />
        </>
      )}

      {kind === "maintenance" && (
        <>
          <g className="animate-gear" style={{ transformOrigin: "25px 15px" }}>
            <circle cx="25" cy="15" r="5.5" stroke="currentColor" strokeWidth="1.5" />
            <path
              d="M25 5.5v3M25 21.5v3M15.5 15h3M31.5 15h3M18.3 8.3l2.1 2.1M29.6 19.6l2.1 2.1M31.7 8.3l-2.1 2.1M20.4 19.6l-2.1 2.1"
              stroke="currentColor"
              strokeWidth="1.3"
              strokeLinecap="round"
            />
          </g>
          <path d="M10 31l9.5-9.5" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" />
          <path
            d="M7.5 33.5l2.5-2.5 1.5 1.5-2.5 2.5z"
            fill="currentColor"
            stroke="currentColor"
            strokeWidth="1"
            strokeLinejoin="round"
          />
        </>
      )}

      {kind === "plumbing" && (
        <>
          <path
            d="M20 5.5s-9.5 11-9.5 17a9.5 9.5 0 0 0 19 0c0-6-9.5-17-9.5-17z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M22.5 15.5L17 23h4.5l-3 7 8.5-10.5h-5z"
            fill={accent}
            className="animate-glow"
          />
        </>
      )}

      {kind === "landscaping" && (
        <>
          <circle cx="30" cy="9" r="3" stroke="currentColor" strokeWidth="1.3" className="animate-glow" />
          <path d="M20 33V21" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
          <path d="M20 26l-5-4M20 28l5-4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          <g className="animate-sway" style={{ transformOrigin: "20px 24px" }}>
            <path
              d="M20 20c-5.5 0-9-3.5-9-8 5.5 0 9 3.5 9 8z"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
            <path
              d="M20 18c5.5 0 9-3.5 9-8-5.5 0-9 3.5-9 8z"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
            <path
              d="M20 13c-2.5-2-2.5-5 0-7 2.5 2 2.5 5 0 7z"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
          </g>
        </>
      )}

      {kind === "home" && (
        <>
          <path d="M8 19L20 8l12 11" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M11 17.5V33h18V17.5" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M17 33v-7h6v7" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
          <rect x="24.5" y="20.5" width="3" height="3" fill={accent} className="animate-glow" />
          <path d="M24 13V9h3v6" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
          <circle cx="26" cy="7" r="1.2" fill="currentColor" opacity="0.55" className="animate-rise" />
        </>
      )}

      {kind === "construction" && (
        <>
          <path d="M6 34h28" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
          <path d="M13 34V11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M13 18l-5 5M13 24l-4 4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
          <path d="M9 11h25" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M13 11V7h20" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
          <circle cx="13" cy="11" r="1.5" fill={accent} />
          <g className="animate-crane" style={{ transformOrigin: "29px 11px" }}>
            <path d="M29 11v8" stroke="currentColor" strokeWidth="1.2" />
            <path d="M27 19h4l-2 3z" fill={accent} />
          </g>
        </>
      )}

      {kind === "network" && (
        <>
          <g
            stroke={accent}
            strokeWidth="1.2"
            strokeDasharray="3 3"
            opacity="0.65"
            className="animate-dash"
          >
            <path d="M20 12l-8 15M20 12l8 15M12 28h16" />
          </g>
          <circle cx="20" cy="10" r="3.2" stroke="currentColor" strokeWidth="1.5" fill="white" />
          <circle cx="11" cy="28" r="3.2" stroke="currentColor" strokeWidth="1.5" fill="white" />
          <circle cx="29" cy="28" r="3.2" stroke="currentColor" strokeWidth="1.5" fill="white" />
          <circle cx="20" cy="10" r="1.3" fill={accent} className="animate-glow" />
          <circle cx="11" cy="28" r="1.3" fill={accent} className="animate-glow" />
          <circle cx="29" cy="28" r="1.3" fill={accent} className="animate-glow" />
        </>
      )}
    </svg>
  );
}
