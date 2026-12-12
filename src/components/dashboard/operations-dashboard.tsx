import {
  AlertTriangle,
  ArrowRight,
  Briefcase,
  CalendarCheck2,
  CheckCircle2,
  ChevronDown,
  CircleDollarSign,
  Clock3,
  CreditCard,
  FileText,
  Inbox,
  LayoutDashboard,
  MapPin,
  MessageSquare,
  ReceiptText,
  Sparkles,
  UserRoundCheck,
  UsersRound,
  type LucideIcon,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { dateFromToday, formatDayMonth, formatFullDate, SCENARIO_TODAY } from "@/lib/date";
import { cn } from "@/lib/cn";

type View = "overview" | "requests" | "jobs" | "payments";

type JobStatus = "In progress" | "Assigned" | "Unassigned" | "Completed" | "Scheduled";

type Job = {
  id: string;
  time: string;
  title: string;
  customer: string;
  location: string;
  worker: string;
  initials: string;
  status: JobStatus;
  amount: string;
};

type Request = {
  id: string;
  name: string;
  service: string;
  channel: string;
  received: string;
  value: string;
  status: "Qualified" | "Quote sent" | "Needs detail";
};

type Invoice = {
  id: string;
  customer: string;
  dueInDays: number;
  amount: string;
  status: "Paid" | "Sent" | "Overdue" | "Draft";
};

type Activity = {
  title: string;
  detail: string;
  time: string;
  icon: LucideIcon;
  tone: "indigo" | "success" | "neutral" | "warning";
};

const navItems: Array<{ id: View; label: string; icon: LucideIcon; count?: number }> = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "requests", label: "Requests", icon: Inbox, count: 7 },
  { id: "jobs", label: "Jobs", icon: Briefcase, count: 18 },
  { id: "payments", label: "Payments", icon: CreditCard, count: 5 },
];

const kpis = [
  { label: "Today's jobs", value: "18", detail: "4 in progress", icon: CalendarCheck2 },
  { label: "New requests", value: "7", detail: "2 need review", icon: Inbox },
  { label: "Awaiting assignment", value: "3", detail: "Oldest 38m", icon: UserRoundCheck },
  { label: "Workers active", value: "9", detail: "of 12 scheduled", icon: UsersRound },
  { label: "Completed today", value: "11", detail: "2 awaiting sign-off", icon: CheckCircle2 },
  { label: "Outstanding", value: "$4,280", detail: "Across 5 invoices", icon: CircleDollarSign },
];

const jobs: Job[] = [
  {
    id: "2841",
    time: "08:00",
    title: "End-of-lease clean",
    customer: "Mercer Residence",
    location: "Bondi",
    worker: "Maya Reyes",
    initials: "MR",
    status: "In progress",
    amount: "$780",
  },
  {
    id: "2842",
    time: "09:30",
    title: "Equipment maintenance",
    customer: "Harbor Dental Studio",
    location: "Surry Hills",
    worker: "Tom Hale",
    initials: "TH",
    status: "Assigned",
    amount: "$180",
  },
  {
    id: "2843",
    time: "11:00",
    title: "Common area clean",
    customer: "Waverley Apartments",
    location: "Waverley",
    worker: "Crew B",
    initials: "CB",
    status: "In progress",
    amount: "$620",
  },
  {
    id: "2844",
    time: "13:30",
    title: "Plumbing inspection",
    customer: "Marlow & Co",
    location: "Alexandria",
    worker: "Unassigned",
    initials: "—",
    status: "Unassigned",
    amount: "$95",
  },
  {
    id: "2845",
    time: "15:00",
    title: "Office deep clean",
    customer: "Birchwood Offices",
    location: "Pyrmont",
    worker: "Maya Reyes",
    initials: "MR",
    status: "Scheduled",
    amount: "$240",
  },
];

const requests: Request[] = [
  {
    id: "REQ-318",
    name: "Priya Shah",
    service: "Oven + rangehood clean",
    channel: "Website form",
    received: "2m ago",
    value: "$180",
    status: "Qualified",
  },
  {
    id: "REQ-317",
    name: "Northpoint Cafe",
    service: "Weekly commercial clean",
    channel: "Email",
    received: "18m ago",
    value: "$420 / visit",
    status: "Quote sent",
  },
  {
    id: "REQ-316",
    name: "Samuel Whitfield",
    service: "Blocked kitchen drain",
    channel: "Phone note",
    received: "31m ago",
    value: "$150",
    status: "Needs detail",
  },
  {
    id: "REQ-315",
    name: "Lark Property Group",
    service: "Garden maintenance",
    channel: "Partner portal",
    received: "1h ago",
    value: "$360",
    status: "Qualified",
  },
];

const invoices: Invoice[] = [
  { id: "INV-1048", customer: "Mercer Residence", dueInDays: 14, amount: "$780", status: "Sent" },
  { id: "INV-1047", customer: "Harbor Dental Studio", dueInDays: -2, amount: "$180", status: "Paid" },
  { id: "INV-1046", customer: "Waverley Apartments", dueInDays: -3, amount: "$620", status: "Overdue" },
  { id: "INV-1045", customer: "Marlow & Co", dueInDays: -8, amount: "$1,240", status: "Overdue" },
  { id: "INV-1044", customer: "Birchwood Offices", dueInDays: -12, amount: "$1,460", status: "Paid" },
  { id: "INV-1043", customer: "Lark Property Group", dueInDays: 6, amount: "$820", status: "Sent" },
  { id: "INV-1042", customer: "Northpoint Cafe", dueInDays: 21, amount: "$820", status: "Sent" },
];

const activities: Activity[] = [
  {
    title: "New request received",
    detail: "Priya Shah · oven + rangehood clean",
    time: "Just now",
    icon: MessageSquare,
    tone: "indigo",
  },
  {
    title: "Quote prepared and sent",
    detail: "Northpoint Cafe · $420 / visit",
    time: "2m ago",
    icon: FileText,
    tone: "indigo",
  },
  {
    title: "Job scheduled",
    detail: "Birchwood Offices · 15:00 today",
    time: "6m ago",
    icon: CalendarCheck2,
    tone: "neutral",
  },
  {
    title: "Worker assigned",
    detail: "Tom Hale · Harbor Dental Studio",
    time: "14m ago",
    icon: UserRoundCheck,
    tone: "neutral",
  },
  {
    title: "Invoice payment received",
    detail: "INV-1047 · $180.00",
    time: "22m ago",
    icon: ReceiptText,
    tone: "success",
  },
];

const statusClasses: Record<JobStatus | Request["status"] | Invoice["status"], string> = {
  "In progress": "border-accent/15 bg-accent-soft text-accent-deep",
  Assigned: "border-line bg-paper-deep text-muted",
  Unassigned: "border-warning/20 bg-warning-soft text-warning",
  Completed: "border-success/15 bg-success-soft text-success",
  Scheduled: "border-line bg-white text-muted",
  Qualified: "border-success/15 bg-success-soft text-success",
  "Quote sent": "border-accent/15 bg-accent-soft text-accent-deep",
  "Needs detail": "border-warning/20 bg-warning-soft text-warning",
  Paid: "border-success/15 bg-success-soft text-success",
  Sent: "border-line bg-paper-deep text-muted",
  Overdue: "border-danger/15 bg-[#fef3f2] text-danger",
  Draft: "border-line bg-white text-faint",
};

function StatusChip({ status }: { status: JobStatus | Request["status"] | Invoice["status"] }) {
  return (
    <span
      className={cn(
        "inline-flex h-5 shrink-0 items-center rounded-full border px-2 text-[9px] font-medium",
        statusClasses[status],
      )}
    >
      {status}
    </span>
  );
}

function PanelHeader({
  title,
  meta,
  action,
  actionLabel,
}: {
  title: string;
  meta?: string;
  action?: () => void;
  actionLabel?: string;
}) {
  return (
    <div className="flex items-center justify-between border-b border-line px-3 py-2.5 sm:px-4">
      <div className="flex items-baseline gap-2">
        <h4 className="text-[12px] font-semibold tracking-[-0.01em] text-ink">{title}</h4>
        {meta && <span className="font-mono text-[9px] text-faint">{meta}</span>}
      </div>
      {action && actionLabel && (
        <button
          type="button"
          onClick={action}
          className="inline-flex items-center gap-1 text-[10px] font-medium text-muted transition-colors hover:text-ink"
        >
          {actionLabel}
          <ArrowRight className="h-3 w-3" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}

function ActivityFeed() {
  return (
    <div className="flex min-w-0 flex-col rounded-xl border border-line bg-white">
      <div className="flex items-center justify-between border-b border-line px-3 py-2.5 sm:px-4">
        <div className="flex items-center gap-2">
          <h4 className="text-[12px] font-semibold tracking-[-0.01em] text-ink">Kloyya activity</h4>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-success/15 bg-success-soft px-1.5 py-0.5 font-mono text-[8px] uppercase tracking-[0.08em] text-success">
            <span className="h-1 w-1 rounded-full bg-success animate-pulse-dot" />
            Live
          </span>
        </div>
        <Sparkles className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
      </div>

      <ol className="flex-1 px-3 py-1 sm:px-4">
        {activities.map((item, index) => {
          const Icon = item.icon;
          return (
            <li
              key={`${item.title}-${item.time}`}
              className={cn("flex gap-2.5 py-2.5", index !== activities.length - 1 && "border-b border-line/70")}
            >
              <span
                className={cn(
                  "mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border",
                  item.tone === "indigo" && "border-accent/15 bg-accent-soft text-accent",
                  item.tone === "success" && "border-success/15 bg-success-soft text-success",
                  item.tone === "neutral" && "border-line bg-paper text-muted",
                  item.tone === "warning" && "border-warning/15 bg-warning-soft text-warning",
                )}
              >
                <Icon className="h-3 w-3" aria-hidden="true" strokeWidth={1.8} />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline justify-between gap-2">
                  <p className="truncate text-[10.5px] font-medium text-ink">{item.title}</p>
                  <span className="shrink-0 font-mono text-[8px] text-faint">{item.time}</span>
                </div>
                <p className="mt-0.5 truncate text-[9.5px] text-muted">{item.detail}</p>
              </div>
            </li>
          );
        })}
      </ol>

      <div className="border-t border-line px-3 py-2 sm:px-4">
        <p className="flex items-center gap-1.5 font-mono text-[8px] uppercase tracking-[0.1em] text-faint">
          <span className="h-1 w-1 rounded-full bg-accent" />
          Monitoring 18 active jobs
        </p>
      </div>
    </div>
  );
}

function JobList({
  data,
  onViewAll,
  compact = false,
}: {
  data: Job[];
  onViewAll?: () => void;
  compact?: boolean;
}) {
  return (
    <div className="min-w-0 rounded-xl border border-line bg-white">
      <PanelHeader
        title={compact ? "Today's jobs" : "Job board"}
        meta={compact ? "18 scheduled" : `${data.length} shown`}
        action={onViewAll}
        actionLabel={compact ? "View all" : undefined}
      />
      <ul className="divide-y divide-line/80">
        {data.map((job) => (
          <li
            key={job.id}
            className="group grid grid-cols-[42px_minmax(0,1fr)_auto] items-center gap-x-2.5 gap-y-1 px-3 py-2.5 transition-colors hover:bg-paper/70 sm:px-4"
          >
            <div className="row-span-2">
              <span className="font-mono text-[10px] font-medium text-ink">{job.time}</span>
            </div>
            <div className="min-w-0">
              <p className="truncate text-[10.5px] font-medium text-ink">{job.title}</p>
              <p className="mt-0.5 flex items-center gap-1 truncate text-[9px] text-muted">
                <MapPin className="h-2.5 w-2.5 shrink-0" aria-hidden="true" />
                {job.customer} · {job.location}
              </p>
            </div>
            <span className="text-right font-mono text-[10px] font-medium text-ink">{job.amount}</span>
            <div className="col-start-2 flex min-w-0 items-center gap-2">
              <span className="inline-flex items-center gap-1 text-[9px] text-muted">
                <span className="flex h-3.5 w-3.5 items-center justify-center rounded-full bg-paper-deep font-mono text-[6px] font-semibold text-muted">
                  {job.initials}
                </span>
                <span className="truncate">{job.worker}</span>
              </span>
              <StatusChip status={job.status} />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

function RequestList({ filter }: { filter: "all" | "new" | "quoted" }) {
  const filtered = requests.filter((request) => {
    if (filter === "new") return request.status === "Qualified" || request.status === "Needs detail";
    if (filter === "quoted") return request.status === "Quote sent";
    return true;
  });

  return (
    <div className="flex flex-col gap-2">
      {filtered.map((request) => (
        <div
          key={request.id}
          className="rounded-xl border border-line bg-white p-3 transition-colors hover:border-line-strong"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="font-mono text-[8px] uppercase tracking-[0.08em] text-faint">{request.id}</span>
                <StatusChip status={request.status} />
              </div>
              <p className="mt-1.5 truncate text-[11px] font-medium text-ink">{request.name}</p>
              <p className="mt-0.5 truncate text-[9.5px] text-muted">{request.service}</p>
            </div>
            <div className="text-right">
              <p className="font-mono text-[10px] font-medium text-ink">{request.value}</p>
              <p className="mt-1 text-[8px] text-faint">{request.received}</p>
            </div>
          </div>
          <div className="mt-2 flex items-center justify-between border-t border-line/70 pt-2">
            <span className="text-[8.5px] text-faint">{request.channel}</span>
            <span className="inline-flex items-center gap-1 text-[8.5px] text-muted">
              <Clock3 className="h-2.5 w-2.5" aria-hidden="true" />
              {request.status === "Needs detail" ? "Collecting details" : "Kloyya handling"}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}

function InvoiceTable() {
  return (
    <div className="min-w-0 overflow-hidden rounded-xl border border-line bg-white">
      <PanelHeader title="Invoices" meta="5 outstanding" />
      <div className="overflow-x-auto">
        <table className="w-full min-w-[420px] text-left">
          <thead>
            <tr className="border-b border-line bg-paper/70 font-mono text-[8px] uppercase tracking-[0.08em] text-faint">
              <th className="px-3 py-2 font-normal sm:px-4">Invoice</th>
              <th className="px-2 py-2 font-normal">Customer</th>
              <th className="px-2 py-2 font-normal">Due</th>
              <th className="px-2 py-2 font-normal">Amount</th>
              <th className="px-3 py-2 text-right font-normal sm:px-4">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line/80">
            {invoices.map((invoice) => (
              <tr key={invoice.id} className="transition-colors hover:bg-paper/70">
                <td className="whitespace-nowrap px-3 py-2.5 font-mono text-[9px] text-muted sm:px-4">{invoice.id}</td>
                <td className="px-2 py-2.5 text-[10px] font-medium text-ink">{invoice.customer}</td>
                <td className="whitespace-nowrap px-2 py-2.5 font-mono text-[9px] text-muted">
                  {formatDayMonth(dateFromToday(invoice.dueInDays))}
                </td>
                <td className="whitespace-nowrap px-2 py-2.5 font-mono text-[10px] text-ink">{invoice.amount}</td>
                <td className="px-3 py-2.5 text-right sm:px-4">
                  <StatusChip status={invoice.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function OperationsDashboard() {
  const [view, setView] = useState<View>("overview");
  const [requestFilter, setRequestFilter] = useState<"all" | "new" | "quoted">("all");
  const [jobFilter, setJobFilter] = useState<"all" | "in progress" | "unassigned">("all");
  const reduceMotion = useReducedMotion();

  const filteredJobs = jobs.filter((job) => {
    if (jobFilter === "in progress") return job.status === "In progress";
    if (jobFilter === "unassigned") return job.status === "Unassigned";
    return true;
  });

  const titles: Record<View, { title: string; description: string }> = {
    overview: {
      title: "Operations overview",
      description: "Kloyya is coordinating 18 jobs across 9 active workers.",
    },
    requests: {
      title: "Customer requests",
      description: "7 requests received today. Kloyya has qualified 5.",
    },
    jobs: {
      title: "Jobs in motion",
      description: "Every job, worker and dependency in one operational view.",
    },
    payments: {
      title: "Payments",
      description: "$4,280 outstanding. Kloyya is following up on 2 overdue invoices.",
    },
  };

  return (
    <div className="relative overflow-hidden rounded-[26px] border border-line-strong bg-white shadow-float ring-1 ring-white/60">
      <div className="flex h-12 items-center justify-between gap-3 border-b border-line bg-[#fcfcfa] px-3 sm:px-4">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="flex h-6 w-6 items-center justify-center rounded-[8px] bg-ink text-white">
            <span className="font-mono text-[10px] font-semibold">K</span>
          </span>
          <span className="hidden text-[11px] font-semibold tracking-[-0.02em] text-ink sm:inline">Kloyya</span>
          <span className="hidden h-4 w-px bg-line sm:inline-block" />
          <span className="hidden items-center gap-1 text-[10px] text-muted sm:inline-flex">
            Northshore Services
            <ChevronDown className="h-3 w-3" aria-hidden="true" />
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="hidden items-center gap-1.5 rounded-full border border-line bg-white px-2 py-1 text-[9px] text-muted md:inline-flex">
            <span className="h-1.5 w-1.5 rounded-full bg-success" />
            All systems operational
          </span>
          <div className="flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-ink font-mono text-[8px] font-semibold text-white">
              AM
            </span>
            <div className="hidden leading-tight sm:block">
              <p className="text-[9.5px] font-semibold text-ink">Alex Morgan</p>
              <p className="text-[7.5px] text-faint">Owner</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-[174px_minmax(0,1fr)]">
        <aside className="hidden flex-col border-r border-line bg-[#fbfbf8] p-2.5 md:flex">
          <p className="px-2 pb-2 pt-1 font-mono text-[8px] uppercase tracking-[0.12em] text-faint">Workspace</p>
          <nav aria-label="Operations navigation" className="space-y-0.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = view === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setView(item.id)}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-left text-[10.5px] font-medium transition-colors",
                    active ? "bg-white text-ink shadow-sm ring-1 ring-line" : "text-muted hover:bg-white/70 hover:text-ink",
                  )}
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" strokeWidth={1.7} />
                  <span className="flex-1">{item.label}</span>
                  {item.count !== undefined && (
                    <span
                      className={cn(
                        "rounded-full px-1.5 py-0.5 font-mono text-[7px]",
                        active ? "bg-paper-deep text-muted" : "bg-white text-faint",
                      )}
                    >
                      {item.count}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          <div className="mt-auto rounded-xl border border-line bg-white p-3">
            <div className="flex items-center gap-2">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-accent-soft">
                <Sparkles className="h-2.5 w-2.5 text-accent" aria-hidden="true" />
              </span>
              <span className="text-[9px] font-semibold text-ink">Kloyya is active</span>
            </div>
            <p className="mt-1.5 text-[8.5px] leading-4 text-muted">8 workflows running across today’s operation.</p>
            <div className="mt-2 flex items-center gap-1">
              {[0, 1, 2, 3, 4, 5].map((dot) => (
                <span
                  key={dot}
                  className={cn("h-1 flex-1 rounded-full", dot < 5 ? "bg-accent/70" : "bg-line")}
                />
              ))}
            </div>
          </div>
        </aside>

        <div className="min-w-0 bg-paper p-2 sm:p-2.5">
          <div className="min-w-0 overflow-hidden rounded-[18px] border border-line bg-white">
            <div className="flex flex-col gap-3 border-b border-line px-3 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-4">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <h3 className="truncate text-[13px] font-semibold tracking-[-0.02em] text-ink">{titles[view].title}</h3>
                  <span className="md:hidden inline-flex items-center gap-1 rounded-full border border-success/15 bg-success-soft px-1.5 py-0.5 font-mono text-[7px] uppercase tracking-[0.08em] text-success">
                    <span className="h-1 w-1 rounded-full bg-success animate-pulse-dot" />
                    Live
                  </span>
                </div>
                <p className="mt-0.5 truncate text-[9.5px] text-muted">{titles[view].description}</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="hidden items-center gap-1.5 rounded-full border border-line bg-paper px-2 py-1 font-mono text-[8px] uppercase tracking-[0.08em] text-muted sm:inline-flex">
                  <span className="h-1 w-1 rounded-full bg-success" />
                  Kloyya active
                </span>
                <span className="font-mono text-[8px] text-faint">
                  {formatFullDate(SCENARIO_TODAY)}
                </span>
              </div>
            </div>

            <div className="flex gap-1 overflow-x-auto border-b border-line px-2 py-1.5 md:hidden">
              {navItems.map((item) => {
                const Icon = item.icon;
                const active = view === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setView(item.id)}
                    className={cn(
                      "inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-[9px] font-medium transition-colors",
                      active ? "bg-ink text-white" : "text-muted hover:bg-paper",
                    )}
                  >
                    <Icon className="h-3 w-3" aria-hidden="true" />
                    {item.label}
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={view}
                initial={reduceMotion ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              >
                {view === "overview" && (
              <div className="p-2.5 sm:p-3.5">
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 xl:grid-cols-6">
                  {kpis.map((kpi) => {
                    const Icon = kpi.icon;
                    return (
                      <div
                        key={kpi.label}
                        className="rounded-xl border border-line bg-white px-2.5 py-2 transition-colors hover:border-line-strong"
                      >
                        <div className="flex items-center justify-between text-faint">
                          <span className="truncate text-[8px] font-medium">{kpi.label}</span>
                          <Icon className="h-3 w-3 shrink-0" aria-hidden="true" strokeWidth={1.6} />
                        </div>
                        <p className="mt-1 text-[17px] font-semibold tracking-[-0.04em] text-ink">{kpi.value}</p>
                        <p className="mt-0.5 truncate text-[7.5px] text-faint">{kpi.detail}</p>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-2.5 flex flex-col gap-2 rounded-xl border border-warning/15 bg-warning-soft px-3 py-2 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex min-w-0 items-center gap-2">
                    <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-warning" aria-hidden="true" />
                    <p className="truncate text-[9px] text-warning">
                      <span className="font-semibold">2 jobs need attention.</span> One is running 25m late; one
                      invoice is 3 days overdue.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setView("jobs")}
                    className="inline-flex shrink-0 items-center gap-1 self-start text-[9px] font-medium text-warning hover:text-ink sm:self-auto"
                  >
                    Review jobs
                    <ArrowRight className="h-3 w-3" aria-hidden="true" />
                  </button>
                </div>

                <div className="mt-2.5 grid gap-2.5 xl:grid-cols-[1.55fr_1fr]">
                  <JobList data={jobs.slice(0, 4)} compact onViewAll={() => setView("jobs")} />
                  <ActivityFeed />
                </div>
              </div>
            )}

            {view === "requests" && (
              <div className="grid gap-2.5 p-2.5 xl:grid-cols-[1.5fr_1fr] sm:p-3.5">
                <div>
                  <div className="mb-2.5 flex items-center justify-between gap-2">
                    <div className="flex gap-1">
                      {(
                        [
                          ["all", "All requests"],
                          ["new", "Needs review"],
                          ["quoted", "Quoted"],
                        ] as const
                      ).map(([id, label]) => (
                        <button
                          key={id}
                          type="button"
                          onClick={() => setRequestFilter(id)}
                          className={cn(
                            "rounded-full px-2.5 py-1 text-[9px] font-medium transition-colors",
                            requestFilter === id
                              ? "bg-ink text-white"
                              : "border border-line bg-white text-muted hover:text-ink",
                          )}
                        >
                          {label}
                        </button>
                      ))}
                    </div>
                    <span className="hidden font-mono text-[8px] text-faint sm:inline">7 TODAY</span>
                  </div>
                  <RequestList filter={requestFilter} />
                </div>

                <div className="rounded-xl border border-line bg-white">
                  <PanelHeader title="Request intake" meta="REQ-318" />
                  <div className="p-3">
                    <div className="rounded-xl rounded-tl-sm border border-line bg-paper px-3 py-2.5">
                      <p className="text-[9px] leading-4 text-ink">
                        “Hi, I need the oven and rangehood cleaned before an inspection on Friday. It’s a
                        3-bedroom place in Randwick.”
                      </p>
                      <p className="mt-1.5 font-mono text-[7px] uppercase tracking-[0.08em] text-faint">
                        Priya Shah · website form
                      </p>
                    </div>

                    <div className="mt-2 rounded-xl rounded-tr-sm border border-accent/15 bg-accent-soft px-3 py-2.5">
                      <p className="text-[9px] leading-4 text-accent-deep">
                        Kloyya identified the service, confirmed Friday availability and requested unit access
                        details.
                      </p>
                    </div>

                    <div className="mt-4 space-y-2">
                      {[
                        ["Service", "Oven + rangehood clean"],
                        ["Property", "3-bedroom apartment"],
                        ["Quote", "$180 · sent"],
                        ["Booking", "Fri 18 Dec · 10:00"],
                      ].map(([label, value]) => (
                        <div key={label} className="flex items-center justify-between border-b border-line/70 pb-2">
                          <span className="text-[8px] text-faint">{label}</span>
                          <span className="text-[8.5px] font-medium text-ink">{value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {view === "jobs" && (
              <div className="grid gap-2.5 p-2.5 xl:grid-cols-[1.55fr_1fr] sm:p-3.5">
                <div>
                  <div className="mb-2.5 flex items-center justify-between gap-2">
                    <div className="flex gap-1">
                      {(
                        [
                          ["all", "All jobs"],
                          ["in progress", "In progress"],
                          ["unassigned", "Unassigned"],
                        ] as const
                      ).map(([id, label]) => (
                        <button
                          key={id}
                          type="button"
                          onClick={() => setJobFilter(id)}
                          className={cn(
                            "rounded-full px-2.5 py-1 text-[9px] font-medium transition-colors",
                            jobFilter === id
                              ? "bg-ink text-white"
                              : "border border-line bg-white text-muted hover:text-ink",
                          )}
                        >
                          {label}
                        </button>
                      ))}
                    </div>
                    <span className="hidden font-mono text-[8px] text-faint sm:inline">18 TODAY</span>
                  </div>
                  <JobList data={filteredJobs} />
                </div>

                <div className="rounded-xl border border-line bg-white">
                  <PanelHeader title="Worker coverage" meta="9 ACTIVE" />
                  <div className="space-y-2 p-3">
                    {[
                      ["Maya Reyes", "On site · Bondi", "In progress", "MR"],
                      ["Tom Hale", "En route · Surry Hills", "Assigned", "TH"],
                      ["Crew B", "On site · Waverley", "In progress", "CB"],
                      ["Jordan Kim", "Available · 14:20", "Scheduled", "JK"],
                    ].map(([name, detail, status, initials]) => (
                      <div key={name} className="flex items-center gap-2.5 rounded-lg border border-line/80 px-2.5 py-2">
                        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-paper-deep font-mono text-[7px] font-semibold text-muted">
                          {initials}
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-[9px] font-medium text-ink">{name}</p>
                          <p className="truncate text-[8px] text-faint">{detail}</p>
                        </div>
                        <StatusChip status={status as JobStatus} />
                      </div>
                    ))}
                    <div className="flex items-center justify-between border-t border-line pt-2">
                      <span className="text-[8px] text-faint">Coverage today</span>
                      <span className="font-mono text-[8px] font-medium text-ink">9 / 12 assigned</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {view === "payments" && (
              <div className="p-2.5 sm:p-3.5">
                <div className="grid gap-2 sm:grid-cols-3">
                  {[
                    { label: "Outstanding", value: "$4,280", detail: "5 invoices", icon: CircleDollarSign },
                    { label: "Overdue", value: "$1,860", detail: "2 invoices", icon: AlertTriangle },
                    { label: "Collected this week", value: "$8,940", detail: "14 payments", icon: CheckCircle2 },
                  ].map((metric) => {
                    const Icon = metric.icon;
                    return (
                      <div key={metric.label} className="rounded-xl border border-line bg-white px-3 py-2.5">
                        <div className="flex items-center justify-between text-faint">
                          <span className="text-[8px] font-medium">{metric.label}</span>
                          <Icon className="h-3 w-3" aria-hidden="true" />
                        </div>
                        <p className="mt-1 text-[18px] font-semibold tracking-[-0.04em] text-ink">{metric.value}</p>
                        <p className="text-[7.5px] text-faint">{metric.detail}</p>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-2.5 grid gap-2.5 xl:grid-cols-[1.6fr_1fr]">
                  <InvoiceTable />
                  <div className="rounded-xl border border-line bg-white">
                    <PanelHeader title="Payment follow-through" meta="AUTOMATED" />
                    <div className="p-3">
                      {[
                        ["Invoice sent", `INV-1048 · ${formatDayMonth(dateFromToday(-3))}`, "done"],
                        ["Reminder scheduled", "Due in 3 days", "done"],
                        ["Second reminder", "Automatically on due date", "pending"],
                        ["Owner review", "If unpaid after 7 days", "pending"],
                      ].map(([title, detail, state], index) => (
                        <div key={title} className="relative flex gap-2.5 pb-4 last:pb-0">
                          {index < 3 && <span className="absolute left-[5px] top-3 h-full w-px bg-line" />}
                          <span
                            className={cn(
                              "relative z-10 mt-0.5 h-2.5 w-2.5 shrink-0 rounded-full border-2",
                              state === "done" ? "border-success bg-success" : "border-line-strong bg-white",
                            )}
                          />
                          <div>
                            <p className="text-[9px] font-medium text-ink">{title}</p>
                            <p className="mt-0.5 text-[8px] text-faint">{detail}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
