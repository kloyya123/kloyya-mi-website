import { motion, useReducedMotion } from "framer-motion";
import { Inbox, KeyRound, MessageSquare, Wrench } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";

const interruptions = [
  {
    initials: "EM",
    name: "Elena Mercer",
    role: "Customer",
    message: "Is Friday still available?",
    time: "07:10",
    icon: MessageSquare,
  },
  {
    initials: "MR",
    name: "Maya Reyes",
    role: "Cleaner",
    message: "What’s the access code for Bondi?",
    time: "07:18",
    icon: KeyRound,
  },
  {
    initials: "TH",
    name: "Tom Hale",
    role: "Maintenance",
    message: "Can I start the Harbor Dental job?",
    time: "07:26",
    icon: Wrench,
  },
  {
    initials: "NP",
    name: "Northpoint Cafe",
    role: "Customer",
    message: "Any update on that quote?",
    time: "07:41",
    icon: Inbox,
  },
];

function OwnerScene() {
  return (
    <svg
      viewBox="0 0 760 360"
      className="h-auto w-full"
      role="img"
      aria-label="Illustration of a stressed business owner at a desk, connected by tangled lines to two workers waiting for instructions."
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g className="opacity-70" stroke="#d8d8d1" strokeWidth="1">
        <path d="M40 312h680" />
        <path d="M64 64v92M64 156h132" />
      </g>

      <g stroke="#0b0b0e" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        {/* window */}
        <rect x="64" y="64" width="132" height="92" rx="3" fill="#ffffff" />
        <path d="M130 64v92M64 110h132" />
        <path d="M56 156h148" strokeWidth="2" />
        <path d="M86 84v20M96 92v12M178 78v26M160 87v17" stroke="#d3d3cb" strokeWidth="2" />

        {/* owner chair */}
        <rect x="194" y="158" width="82" height="126" rx="28" fill="#f1f1ec" />

        {/* desk */}
        <rect x="62" y="232" width="280" height="8" rx="4" fill="#ffffff" />
        <path d="M80 240v58M326 240v58" />
        <path d="M72 298h264" stroke="#d3d3cb" />

        {/* laptop */}
        <rect x="98" y="190" width="66" height="42" rx="3" fill="#ffffff" />
        <path d="M90 232h82l8 7H82z" fill="#f1f1ec" />
        <path d="M108 201h18M108 208h28" stroke="#b9b9b1" />
        <circle cx="153" cy="201" r="2" fill="#4f46e5" stroke="none" />

        {/* paperwork */}
        <path d="M178 224l40-7 4 15-40 7z" fill="#ffffff" />
        <path d="M186 227l24-4M188 231l18-3" stroke="#d3d3cb" />

        {/* coffee */}
        <path d="M292 212h20v18a6 6 0 0 1-6 6h-8a6 6 0 0 1-6-6z" fill="#ffffff" />
        <path d="M312 217h5a5 5 0 0 1 0 10h-5" />

        {/* owner */}
        <circle cx="234" cy="124" r="26" fill="#ffffff" />
        <path d="M209 116c5-19 45-21 51 0" />
        <path d="M228 149v9M241 149v9" />
        <path d="M206 168c8-10 48-10 56 0l13 64H193z" fill="#ffffff" />
        <path d="M206 176c-18 16-17 38-1 51" />
        <path d="M262 176c18 3 22 12 19 22" />
        <path d="M207 226h21M242 226h20" stroke="#d3d3cb" />

        {/* raised phone */}
        <g className="animate-buzz" style={{ transformOrigin: "286px 190px" }}>
          <rect x="277" y="168" width="16" height="27" rx="3" fill="#0b0b0e" stroke="#0b0b0e" />
          <path d="M281 173h8" stroke="#8b8bff" />
          <circle cx="285" cy="189" r="1.4" fill="#ffffff" stroke="none" />
        </g>

        {/* stress marks */}
        <g stroke="#a3520a" strokeWidth="1.8" className="animate-stress">
          <path d="M220 88l-6-10 10-2" />
          <path d="M236 84l-2-12 10 2" />
          <path d="M250 91l8-10-8-4" />
        </g>

        {/* worker one */}
        <ellipse cx="452" cy="313" rx="34" ry="3" fill="#e5e5df" stroke="none" />
        <circle cx="452" cy="151" r="22" fill="#ffffff" />
        <path d="M430 145c4-14 32-16 41-2" />
        <path d="M446 172v8M458 172v8" />
        <path d="M436 180c6-8 26-8 32 0l6 78h-44z" fill="#ffffff" />
        <path d="M436 188l-16 36M468 188c17 6 21 18 17 29" />
        <g className="animate-buzz" style={{ transformOrigin: "486px 205px" }}>
          <rect x="479" y="197" width="12" height="21" rx="2.5" fill="#0b0b0e" stroke="#0b0b0e" />
          <path d="M482 201h6" stroke="#8b8bff" />
        </g>
        <path d="M452 258l-14 53M452 258l14 53" />
        <rect x="394" y="287" width="43" height="24" rx="3" fill="#f1f1ec" />
        <path d="M405 287v-5a5 5 0 0 1 5-5h11a5 5 0 0 1 5 5v5M405 298h21" />
        <circle cx="415" cy="300" r="1.5" fill="#0b0b0e" stroke="none" />

        {/* worker two */}
        <ellipse cx="635" cy="313" rx="32" ry="3" fill="#e5e5df" stroke="none" />
        <circle cx="635" cy="161" r="21" fill="#ffffff" />
        <path d="M614 155c4-13 30-15 39-2" />
        <path d="M629 181v8M641 181v8" />
        <path d="M619 189c6-8 25-8 31 0l5 68h-41z" fill="#ffffff" />
        <path d="M620 197l-16 34M650 197l13 28" />
        <path d="M635 257l-13 54M635 257l13 54" />
        <g transform="rotate(-8 603 245)">
          <rect x="591" y="225" width="24" height="33" rx="2" fill="#ffffff" />
          <path d="M596 233h13M596 239h13M596 245h9" stroke="#b9b9b1" />
          <rect x="599" y="222" width="8" height="5" rx="1.5" fill="#f1f1ec" />
        </g>

        {/* coordination lines */}
        <g stroke="#4f46e5" strokeWidth="1.4" strokeDasharray="4 6" opacity="0.6" className="animate-dash">
          <path d="M292 184c42-42 92-43 138-6 18 15 33 22 48 27" />
          <path d="M293 200c63 52 152 42 227 29 24-4 45-2 61 6" />
        </g>
        <circle cx="288" cy="184" r="3" fill="#4f46e5" stroke="none" />
        <circle cx="288" cy="200" r="3" fill="#4f46e5" stroke="none" />
        <circle cx="478" cy="205" r="3" fill="#4f46e5" stroke="none" />
        <circle cx="589" cy="229" r="3" fill="#4f46e5" stroke="none" />
      </g>

      {/* waiting labels */}
      <g>
        <rect x="401" y="104" width="102" height="22" rx="11" fill="#ffffff" stroke="#d3d3cb" />
        <circle cx="414" cy="115" r="2.5" fill="#a3520a" />
        <text x="424" y="118" fill="#65656f" fontFamily="ui-monospace, monospace" fontSize="7" letterSpacing="0.7">
          WAITING TO START
        </text>
        <rect x="577" y="105" width="116" height="22" rx="11" fill="#ffffff" stroke="#d3d3cb" />
        <circle cx="590" cy="116" r="2.5" fill="#a3520a" />
        <text x="600" y="119" fill="#65656f" fontFamily="ui-monospace, monospace" fontSize="7" letterSpacing="0.7">
          WAITING FOR ADDRESS
        </text>
      </g>

      <g>
        <rect x="72" y="276" width="99" height="22" rx="11" fill="#ffffff" stroke="#d3d3cb" />
        <circle cx="85" cy="287" r="2.5" fill="#a3520a" className="animate-pulse-dot" />
        <text x="94" y="290" fill="#65656f" fontFamily="ui-monospace, monospace" fontSize="7" letterSpacing="0.7">
          OWNER · ROUTING
        </text>
      </g>
    </svg>
  );
}

export function RelatableScene() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion || paused) return;
    const interval = window.setInterval(() => {
      setActive((current) => (current + 1) % interruptions.length);
    }, 2800);
    return () => window.clearInterval(interval);
  }, [reduceMotion, paused]);

  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-[#fbfbf8]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line bg-white/60 px-4 py-2.5 sm:px-5">
        <div className="flex items-center gap-2.5">
          <span className="font-mono text-[8px] uppercase tracking-[0.13em] text-muted">
            A normal morning · 07:10
          </span>
          <span className="hidden h-3 w-px bg-line-strong sm:inline-block" />
          <span className="hidden font-mono text-[8px] uppercase tracking-[0.13em] text-faint sm:inline">
            The owner’s morning
          </span>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-warning/20 bg-warning-soft px-2 py-1 font-mono text-[7px] uppercase tracking-[0.08em] text-warning">
          <span className="h-1 w-1 rounded-full bg-warning animate-pulse-dot" />
          Coordination load: high
        </span>
      </div>

      <div className="grid lg:grid-cols-[1.14fr_0.86fr]">
        <div className="relative overflow-hidden border-b border-line p-2 sm:p-4 lg:border-b-0 lg:border-r">
          <div className="pointer-events-none absolute inset-0 dot-field opacity-30" aria-hidden="true" />
          <div className="relative">
            <OwnerScene />
          </div>
          <div className="pointer-events-none absolute right-4 top-4 hidden rounded-xl border border-line bg-white/90 px-2.5 py-1.5 shadow-sm backdrop-blur sm:block">
            <p className="font-mono text-[7px] uppercase tracking-[0.08em] text-faint">Unread</p>
            <p className="mt-0.5 font-mono text-[14px] font-semibold text-ink">06</p>
          </div>
        </div>

        <div className="flex flex-col p-4 sm:p-6">
          <span className="eyebrow text-accent">The owner’s morning</span>
          <h3 className="mt-2.5 text-[22px] font-semibold leading-[1.1] tracking-[-0.04em] text-ink sm:text-[26px]">
            The business is running through you.
          </h3>
          <p className="mt-2.5 max-w-[360px] text-[12px] leading-5 text-muted">
            Before the first coffee, the day is already asking for answers. Some from customers. Some from the
            team.
          </p>

          <div
            className="mt-5 space-y-1.5"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
          >
            {interruptions.map((item, index) => {
              const Icon = item.icon;
              const isActive = index === active;
              return (
                <motion.div
                  key={item.name}
                  animate={{
                    backgroundColor: isActive ? "rgba(255,255,255,1)" : "rgba(255,255,255,0)",
                    borderColor: isActive ? "rgba(211,211,203,1)" : "rgba(229,229,223,0)",
                    boxShadow: isActive ? "0 8px 28px -22px rgba(11,11,14,0.4)" : "0 0 0 rgba(0,0,0,0)",
                  }}
                  transition={{ duration: reduceMotion ? 0 : 0.35 }}
                  className={cn(
                    "flex items-center gap-2.5 rounded-lg border px-2.5 py-2",
                    isActive ? "opacity-100" : "opacity-55",
                  )}
                >
                  <span
                    className={cn(
                      "flex h-7 w-7 shrink-0 items-center justify-center rounded-full border font-mono text-[7px] font-semibold transition-colors",
                      isActive
                        ? "border-accent/20 bg-accent-soft text-accent-deep"
                        : "border-line bg-paper-deep text-muted",
                    )}
                  >
                    {item.initials}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <span className="truncate text-[9px] font-semibold text-ink">{item.name}</span>
                      <span className="font-mono text-[6.5px] uppercase tracking-[0.06em] text-faint">{item.role}</span>
                    </div>
                    <p className="truncate text-[8.5px] text-muted">“{item.message}”</p>
                  </div>
                  <div className="flex shrink-0 items-center gap-1.5">
                    <span className="font-mono text-[7px] text-faint">{item.time}</span>
                    <Icon
                      className={cn("h-3 w-3", isActive ? "text-accent" : "text-faint")}
                      aria-hidden="true"
                      strokeWidth={1.7}
                    />
                  </div>
                </motion.div>
              );
            })}
          </div>

          <div className="mt-auto border-t border-line pt-4">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center">
                {["MR", "TH", "JK"].map((initials, index) => (
                  <span
                    key={initials}
                    className={cn(
                      "flex h-6 w-6 items-center justify-center rounded-full border-2 border-[#fbfbf8] bg-paper-deep font-mono text-[6px] font-semibold text-muted",
                      index > 0 && "-ml-1.5",
                    )}
                  >
                    {initials}
                  </span>
                ))}
                <span className="ml-2 text-[9px] font-medium text-ink">3 workers waiting on you</span>
              </div>
              <span className="hidden font-mono text-[7px] uppercase tracking-[0.08em] text-faint sm:inline">
                + 2 customers
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-2 border-t border-line bg-white/60 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-5">
        <div className="flex items-start gap-2.5">
          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
          <p className="text-[11px] leading-5 text-muted">
            No one is doing anything wrong. <span className="font-medium text-ink">The system is held together by one person.</span>
          </p>
        </div>
        <span className="shrink-0 font-mono text-[7px] uppercase tracking-[0.1em] text-faint">
          Before Kloyya · one morning
        </span>
      </div>
    </div>
  );
}
