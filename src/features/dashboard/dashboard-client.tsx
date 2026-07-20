"use client";

import Link from "next/link";
import {
  Bell,
  CalendarDays,
  CheckCircle2,
  Clock3,
  Download,
  Eye,
  MoreHorizontal,
  Plus,
  RotateCcw,
  Target,
  Users,
} from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { format } from "date-fns";
import { useState } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  Legend,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { toast } from "sonner";

import { DepartmentBadge } from "@/components/data-display/department-badge";
import { UserAvatar } from "@/components/data-display/user-avatar";
import { EmptyState, ErrorState, LoadingState, RetryButton } from "@/components/feedback/states";
import { ResponsiveDrawer } from "@/components/layout/responsive-drawer";
import { Button } from "@/components/ui/button";
import {
  type DashboardData,
  type DashboardViewMode,
  type OverviewMetricBlock,
} from "@/features/dashboard/dashboard-data";
import { getDashboardData } from "@/features/dashboard/dashboard-service";
import { cn } from "@/lib/utils";

const numberFormatter = new Intl.NumberFormat("en-US");
const isDevelopment = process.env.NODE_ENV !== "production";

export function DashboardClient() {
  const [viewMode, setViewMode] = useState<DashboardViewMode>("success");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const forcedLoading = viewMode === "loading";
  const queryMode = viewMode === "loading" ? "success" : viewMode;

  const dashboardQuery = useQuery({
    queryKey: ["dashboard", queryMode],
    queryFn: () => getDashboardData(queryMode),
    enabled: !forcedLoading,
  });

  if (forcedLoading || dashboardQuery.isLoading) {
    return (
      <div className="mx-auto w-full max-w-7xl">
        <DevelopmentStateToggle mode={viewMode} onModeChange={setViewMode} />
        <DashboardSkeleton />
      </div>
    );
  }

  if (dashboardQuery.isError) {
    return (
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-4">
        <DevelopmentStateToggle mode={viewMode} onModeChange={setViewMode} />
        <ErrorState
          title="Dashboard unavailable"
          description="The mock dashboard service returned a simulated error."
          action={
            <RetryButton
              onClick={() => {
                setViewMode("success");
                void dashboardQuery.refetch();
              }}
            />
          }
        />
      </div>
    );
  }

  const data = dashboardQuery.data;

  if (!data) {
    return <LoadingState title="Preparing dashboard" />;
  }

  const empty =
    data.upcomingEvents.length === 0 &&
    data.pendingApprovals.length === 0 &&
    data.auditLogs.length === 0;

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-5">
      <DashboardHeaderControls mode={viewMode} onModeChange={setViewMode} />

      {empty ? (
        <EmptyState
          title="No dashboard activity yet"
          description="The dashboard shell is ready. Add mock events, approvals or attendance records to populate these cards."
          action={<Button type="button" onClick={() => setViewMode("success")}>Restore mock data</Button>}
          className="bg-white/85 shadow-sm"
        />
      ) : null}

      <section className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-12">
        <OverviewMetricsCard data={data.overview} className="xl:col-span-4" />
        <WeeklyAttendanceCard data={data.weeklyAttendance} className="xl:col-span-5" />
        <MonthlyReportCard data={data.monthlyReport} className="xl:col-span-3" />

        <UpcomingEventsCard data={data.upcomingEvents} className="xl:col-span-4" />
        <PendingApprovalsCards data={data.pendingApprovals} className="xl:col-span-4" />
        <AddEventCard className="xl:col-span-4" onOpen={() => setDrawerOpen(true)} />

        <RecentAuditLogsCard data={data.auditLogs} className="xl:col-span-4" />
        <EngagementLeaderboardCard data={data.leaderboard} className="xl:col-span-4" />
        <AnnouncementsCard data={data.announcements} className="xl:col-span-4" />
      </section>

      <ResponsiveDrawer
        open={drawerOpen}
        title="Create event"
        onClose={() => setDrawerOpen(false)}
      >
        <div className="space-y-4">
          <p className="text-sm leading-6 text-muted-foreground">
            This drawer is a mock create-event entry point. Full event forms will be implemented in the event-management stage.
          </p>
          <div className="rounded-lg border border-border bg-muted/50 p-4">
            <p className="font-medium">Computer Engineering Lecture</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Suggested template with attendance window, room and department.
            </p>
          </div>
          <Button
            type="button"
            className="w-full"
            onClick={() => {
              toast.success("Mock event draft created.");
              setDrawerOpen(false);
            }}
          >
            Save draft
          </Button>
        </div>
      </ResponsiveDrawer>
    </div>
  );
}

function DashboardHeaderControls({
  mode,
  onModeChange,
}: {
  mode: DashboardViewMode;
  onModeChange: (mode: DashboardViewMode) => void;
}) {
  if (!isDevelopment) {
    return null;
  }

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/60 bg-white/75 p-3 shadow-sm backdrop-blur">
      <div>
        <p className="text-sm font-semibold">Development dashboard state</p>
        <p className="text-sm text-muted-foreground">Simulate loading, error and empty responses.</p>
      </div>
      <div className="flex flex-wrap gap-2">
        {(["success", "loading", "error", "empty"] satisfies DashboardViewMode[]).map(
          (state) => (
            <Button
              key={state}
              type="button"
              size="sm"
              variant={mode === state ? "default" : "outline"}
              onClick={() => onModeChange(state)}
            >
              {state}
            </Button>
          ),
        )}
      </div>
    </div>
  );
}

function OverviewMetricsCard({
  data,
  className,
}: {
  data: DashboardData["overview"];
  className?: string;
}) {
  return (
    <DashboardPanel
      title="Overview Metrics"
      dark
      className={className}
      menuLabel="Overview metrics menu"
    >
      <div className="grid grid-cols-2 gap-4">
        <MetricHeadline value={data.ongoingEvents} label="Ongoing events" />
        <MetricHeadline value={data.eventsAndActivities} label="Events and activities" />
      </div>
      <div className="mt-5 h-3 rounded-full bg-white/25">
        <div
          className="h-3 rounded-full bg-[var(--paqad-cyan)]"
          style={{ width: `${data.progress}%` }}
        />
      </div>
      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        {data.blocks.map((block) => (
          <OverviewBlock key={block.label} block={block} />
        ))}
      </div>
    </DashboardPanel>
  );
}

function MetricHeadline({ value, label }: { value: number; label: string }) {
  return (
    <div>
      <p className="text-4xl font-semibold tracking-tight text-white">
        {numberFormatter.format(value)}
      </p>
      <p className="mt-1 max-w-[7rem] text-sm leading-5 text-white/65">{label}</p>
    </div>
  );
}

function OverviewBlock({ block }: { block: OverviewMetricBlock }) {
  const Icon =
    block.icon === "target" ? Target : block.icon === "clock" ? Clock3 : CheckCircle2;

  return (
    <div className="rounded-xl bg-white/92 p-4 text-[var(--deep-navy)] shadow-sm">
      <Icon className="h-5 w-5 text-primary" aria-hidden="true" />
      <p className="mt-3 text-2xl font-semibold">{block.value}</p>
      <p className="text-sm text-slate-600">{block.label}</p>
    </div>
  );
}

function WeeklyAttendanceCard({
  data,
  className,
}: {
  data: DashboardData["weeklyAttendance"];
  className?: string;
}) {
  return (
    <DashboardPanel
      title="Weekly Attendance"
      subtitle="Department: Computer Engineering"
      className={className}
      menuLabel="Weekly attendance menu"
    >
      <div className="h-[260px] min-w-0">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 8, right: 8, left: -22, bottom: 0 }}>
            <defs>
              <linearGradient id="presentGradient" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="#19d3f3" stopOpacity={0.35} />
                <stop offset="100%" stopColor="#19d3f3" stopOpacity={0.03} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#d5e3ef" />
            <XAxis
              dataKey="day"
              tickLine={false}
              axisLine={false}
              tick={({ x, y, payload }) => {
                const point = data.find((item) => item.day === payload.value);
                return (
                  <g transform={`translate(${x},${y})`}>
                    <text
                      x={0}
                      y={16}
                      textAnchor="middle"
                      fill={point?.current ? "#071b33" : "#64748b"}
                      fontSize={12}
                      fontWeight={point?.current ? 700 : 500}
                    >
                      {payload.value}
                    </text>
                    {point?.current ? (
                      <circle cx={0} cy={21} r={3} fill="#071b33" aria-hidden="true" />
                    ) : null}
                  </g>
                );
              }}
            />
            <YAxis tickLine={false} axisLine={false} tick={{ fontSize: 12, fill: "#64748b" }} />
            <Tooltip
              contentStyle={{
                borderRadius: "10px",
                border: "1px solid #dbe4ee",
                boxShadow: "0 12px 30px rgba(7, 27, 51, 0.12)",
              }}
              formatter={(value, name) => [
                `${numberFormatter.format(Number(value ?? 0))}%`,
                name === "present" ? "Present" : "Absent",
              ]}
            />
            <Legend wrapperStyle={{ fontSize: 13 }} />
            <Area
              type="monotone"
              dataKey="present"
              name="Present"
              stroke="#1266d6"
              strokeWidth={2.5}
              fill="url(#presentGradient)"
              activeDot={{ r: 5 }}
            />
            <Line
              type="monotone"
              dataKey="absent"
              name="Absent"
              stroke="#071b33"
              strokeWidth={2}
              dot={{ r: 3 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </DashboardPanel>
  );
}

function MonthlyReportCard({
  data,
  className,
}: {
  data: DashboardData["monthlyReport"];
  className?: string;
}) {
  const radius = 46;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (data.attendanceRate / 100) * circumference;

  return (
    <DashboardPanel
      title="Monthly Report"
      subtitle={data.month}
      className={className}
      menuLabel="Monthly report menu"
    >
      <div className="grid gap-4 sm:grid-cols-[1fr_auto] xl:grid-cols-1">
        <div className="space-y-2 text-sm">
          <ReportMetric label="Total check-ins" value={numberFormatter.format(data.totalCheckIns)} color="bg-[var(--paqad-cyan)]" />
          <ReportMetric label="Unique attendees" value={numberFormatter.format(data.uniqueAttendees)} color="bg-[var(--paqad-blue)]" />
          <ReportMetric label="Missed check-ins" value={numberFormatter.format(data.missedCheckIns)} color="bg-[var(--danger-red)]" />
        </div>
        <div className="mx-auto grid place-items-center">
          <svg viewBox="0 0 120 120" className="h-32 w-32" role="img" aria-label={`Attendance rate ${data.attendanceRate}%`}>
            <circle cx="60" cy="60" r={radius} fill="none" stroke="#e2e8f0" strokeWidth="12" />
            <circle
              cx="60"
              cy="60"
              r={radius}
              fill="none"
              stroke="#19d3f3"
              strokeLinecap="round"
              strokeWidth="12"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              transform="rotate(-90 60 60)"
            />
            <text x="60" y="55" textAnchor="middle" className="fill-foreground text-lg font-bold">
              {data.attendanceRate}%
            </text>
            <text x="60" y="74" textAnchor="middle" className="fill-muted-foreground text-xs">
              rate
            </text>
          </svg>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground">
          Change:{" "}
          <span className="font-semibold text-[var(--success-green)]">
            +{data.changeFromPreviousMonth.toFixed(1)}%
          </span>
        </p>
        <Button
          type="button"
          size="sm"
          variant="outline"
          onClick={() => toast.success("June 2026 report download started.")}
        >
          <Download className="h-4 w-4" aria-hidden="true" />
          Download report
        </Button>
      </div>
    </DashboardPanel>
  );
}

function ReportMetric({
  label,
  value,
  color,
}: {
  label: string;
  value: string;
  color: string;
}) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-lg bg-muted/70 px-3 py-2">
      <span className="flex items-center gap-2 text-muted-foreground">
        <span className={cn("h-2.5 w-2.5 rounded-full", color)} />
        {label}
      </span>
      <span className="font-semibold text-foreground">{value}</span>
    </div>
  );
}

function UpcomingEventsCard({
  data,
  className,
}: {
  data: DashboardData["upcomingEvents"];
  className?: string;
}) {
  return (
    <DashboardPanel title="Upcoming Events" menuLabel="Upcoming events menu" className={className}>
      <div className="space-y-3">
        {data.slice(0, 6).map((event) => (
          <div key={event.id} className="flex items-start gap-3 rounded-lg border border-border bg-background p-3">
            <span className="rounded-md bg-secondary p-2 text-primary">
              <CalendarDays className="h-4 w-4" aria-hidden="true" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold">{event.name}</p>
              <p className="mt-1 text-sm text-muted-foreground">
                {event.time} / {event.venue}
              </p>
            </div>
          </div>
        ))}
      </div>
      <Link
        href="/events"
        className="mt-4 inline-flex rounded-md text-sm font-semibold text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        onClick={() => toast.info("Opening full event management.")}
      >
        View more events
      </Link>
    </DashboardPanel>
  );
}

function PendingApprovalsCards({
  data,
  className,
}: {
  data: DashboardData["pendingApprovals"];
  className?: string;
}) {
  return (
    <div className={cn("grid gap-4 md:grid-cols-2 xl:grid-cols-1", className)}>
      {data.map((approval) => (
        <article key={approval.id} className="rounded-2xl border border-border bg-card p-5 shadow-sm">
          <div className="flex items-start justify-between gap-3">
            <span className="rounded-lg bg-secondary p-2.5 text-primary">
              <Users className="h-5 w-5" aria-hidden="true" />
            </span>
            <CardMenu label={`${approval.title} menu`} />
          </div>
          <p className="mt-4 text-3xl font-semibold">{approval.count}</p>
          <h2 className="mt-1 text-base font-semibold">{approval.title}</h2>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">{approval.summary}</p>
          <div className="mt-4 flex items-center justify-between gap-3">
            <div className="flex -space-x-2">
              {approval.people.map((person) => (
                <UserAvatar key={person} name={person} size="sm" />
              ))}
            </div>
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={() => toast.info(`${approval.title} opened.`)}
            >
              View
            </Button>
          </div>
        </article>
      ))}
    </div>
  );
}

function AddEventCard({
  className,
  onOpen,
}: {
  className?: string;
  onOpen: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onOpen}
      className={cn(
        "flex min-h-56 flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[var(--deep-navy)]/35 bg-white/45 p-6 text-center shadow-sm outline-none transition-colors hover:bg-white/70 focus-visible:ring-2 focus-visible:ring-ring",
        className,
      )}
    >
      <span className="grid h-12 w-12 place-items-center rounded-xl bg-primary text-primary-foreground shadow-sm">
        <Plus className="h-6 w-6" aria-hidden="true" />
      </span>
      <span className="mt-4 text-xl font-semibold">Add Event</span>
      <span className="mt-2 max-w-xs text-sm leading-6 text-muted-foreground">
        Create a lecture, meeting or organization activity and attach attendance rules.
      </span>
    </button>
  );
}

function RecentAuditLogsCard({
  data,
  className,
}: {
  data: DashboardData["auditLogs"];
  className?: string;
}) {
  return (
    <DashboardPanel title="Recent Audit Logs" dark className={className} menuLabel="Audit logs menu">
      <div className="space-y-3">
        {data.map((item) => (
          <div key={item.id} className="rounded-lg bg-white/10 p-3">
            <p className="text-sm font-medium text-white">{item.action}</p>
            <p className="mt-1 text-xs leading-5 text-white/65">
              {format(new Date(item.timestamp), "MMM d, yyyy h:mm a")} / {item.administrator}
            </p>
          </div>
        ))}
      </div>
      <Link
        href="/audit-logs"
        className="mt-4 inline-flex rounded-md text-sm font-semibold text-[var(--paqad-cyan)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        View audit logs
      </Link>
    </DashboardPanel>
  );
}

function EngagementLeaderboardCard({
  data,
  className,
}: {
  data: DashboardData["leaderboard"];
  className?: string;
}) {
  return (
    <DashboardPanel title="Engagement Leaderboard" className={className} menuLabel="Leaderboard menu">
      <div className="overflow-x-auto rounded-lg border border-border">
        <table className="w-full min-w-[420px] text-left text-sm">
          <caption className="sr-only">Engagement leaderboard</caption>
          <thead className="bg-muted text-muted-foreground">
            <tr>
              <th scope="col" className="px-3 py-2 font-medium">User</th>
              <th scope="col" className="px-3 py-2 font-medium">Department</th>
              <th scope="col" className="px-3 py-2 font-medium">Rank</th>
              <th scope="col" className="px-3 py-2 font-medium">On-time</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border bg-card">
            {data.map((entry) => (
              <tr key={entry.id} className={entry.rank <= 3 ? "bg-cyan-50/60" : undefined}>
                <td className="px-3 py-2 font-medium">{entry.user}</td>
                <td className="px-3 py-2">
                  <DepartmentBadge name={entry.department} />
                </td>
                <td className="px-3 py-2">
                  <span className={cn("inline-flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold", entry.rank <= 3 ? "bg-[var(--deep-navy)] text-white" : "bg-muted text-foreground")}>
                    {entry.rank}
                  </span>
                </td>
                <td className="px-3 py-2 font-semibold">{entry.onTimePercentage}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardPanel>
  );
}

function AnnouncementsCard({
  data,
  className,
}: {
  data: DashboardData["announcements"];
  className?: string;
}) {
  return (
    <DashboardPanel title="Announcements" dark className={className} menuLabel="Announcements menu">
      <div className="space-y-3">
        {data.map((announcement) => (
          <article key={announcement.id} className="rounded-lg bg-white/10 p-3">
            <h2 className="text-sm font-semibold text-white">{announcement.title}</h2>
            <p className="mt-1 text-sm leading-6 text-white/70">{announcement.summary}</p>
            <button
              type="button"
              className="mt-2 rounded-md text-sm font-semibold text-[var(--paqad-cyan)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              onClick={() => toast.info(`${announcement.title} opened.`)}
            >
              Read more
            </button>
          </article>
        ))}
      </div>
    </DashboardPanel>
  );
}

function DashboardPanel({
  title,
  subtitle,
  children,
  className,
  dark = false,
  menuLabel,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  className?: string;
  dark?: boolean;
  menuLabel: string;
}) {
  return (
    <section
      className={cn(
        "rounded-2xl border p-5 shadow-sm",
        dark
          ? "border-white/10 bg-black text-white shadow-black/10"
          : "border-border bg-white/92 text-foreground",
        className,
      )}
    >
      <div className="mb-4 flex items-start justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold">{title}</h2>
          {subtitle ? (
            <p className={cn("mt-1 text-sm", dark ? "text-white/65" : "text-muted-foreground")}>
              {subtitle}
            </p>
          ) : null}
        </div>
        <CardMenu label={menuLabel} dark={dark} />
      </div>
      {children}
    </section>
  );
}

function CardMenu({ label, dark = false }: { label: string; dark?: boolean }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <Button
        type="button"
        variant="ghost"
        size="icon"
        aria-label={label}
        className={dark ? "text-white hover:bg-white/10" : undefined}
        onClick={() => setOpen((value) => !value)}
      >
        <MoreHorizontal className="h-4 w-4" aria-hidden="true" />
      </Button>
      {open ? (
        <div className="absolute right-0 top-full z-20 mt-2 w-44 rounded-lg border border-border bg-card p-1 text-card-foreground shadow-lg">
          <MenuAction icon={Eye} label="View details" />
          <MenuAction icon={RotateCcw} label="Refresh card" />
          <MenuAction icon={Bell} label="Send reminder" />
        </div>
      ) : null}
    </div>
  );
}

function MenuAction({ icon: Icon, label }: { icon: typeof Eye; label: string }) {
  return (
    <button
      type="button"
      className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-left text-sm hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      onClick={() => toast.info(`${label} action triggered.`)}
    >
      <Icon className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
      {label}
    </button>
  );
}

function DashboardSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-12" role="status">
      {Array.from({ length: 9 }).map((_, index) => (
        <div
          key={index}
          className={cn(
            "min-h-52 animate-pulse rounded-2xl border border-border bg-white/75 p-5 shadow-sm",
            index === 0 && "xl:col-span-4",
            index === 1 && "xl:col-span-5",
            index === 2 && "xl:col-span-3",
            index > 2 && "xl:col-span-4",
          )}
        >
          <div className="h-4 w-36 rounded bg-muted" />
          <div className="mt-5 h-8 w-20 rounded bg-muted" />
          <div className="mt-6 h-28 rounded bg-muted" />
        </div>
      ))}
      <span className="sr-only">Loading dashboard</span>
    </div>
  );
}

function DevelopmentStateToggle({
  mode,
  onModeChange,
}: {
  mode: DashboardViewMode;
  onModeChange: (mode: DashboardViewMode) => void;
}) {
  if (!isDevelopment) {
    return null;
  }

  return (
    <div className="mb-4 flex flex-wrap gap-2">
      {(["success", "loading", "error", "empty"] satisfies DashboardViewMode[]).map(
        (state) => (
          <Button
            key={state}
            type="button"
            size="sm"
            variant={mode === state ? "default" : "outline"}
            onClick={() => onModeChange(state)}
          >
            {state}
          </Button>
        ),
      )}
    </div>
  );
}
