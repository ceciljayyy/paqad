"use client";

import {
  Activity,
  CalendarCheck,
  Download,
  Filter,
  Plus,
  ShieldCheck,
  Users,
} from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";

import { PaqadLogo } from "@/components/brand/paqad-logo";
import { DataTableToolbar } from "@/components/data-display/data-table-toolbar";
import { DateRangeControl } from "@/components/data-display/date-range-control";
import { DepartmentBadge } from "@/components/data-display/department-badge";
import { FilterBar } from "@/components/data-display/filter-bar";
import { NotificationIndicator } from "@/components/data-display/notification-indicator";
import { RoleBadge } from "@/components/data-display/role-badge";
import { SearchInput } from "@/components/data-display/search-input";
import { StatCard } from "@/components/data-display/stat-card";
import { StatusBadge, type StatusBadgeStatus } from "@/components/data-display/status-badge";
import { UserAvatar } from "@/components/data-display/user-avatar";
import { DashboardCard } from "@/components/data-display/dashboard-card";
import { ConfirmDialog } from "@/components/feedback/confirm-dialog";
import { EmptyState, ErrorState, LoadingState, RetryButton } from "@/components/feedback/states";
import { MobileBottomSheet } from "@/components/layout/mobile-bottom-sheet";
import { PageHeader } from "@/components/layout/page-header";
import { ResponsiveDrawer } from "@/components/layout/responsive-drawer";
import { StepIndicator } from "@/components/layout/step-indicator";
import { Button } from "@/components/ui/button";

const statuses: StatusBadgeStatus[] = [
  "active",
  "pending",
  "suspended",
  "completed",
  "cancelled",
  "present",
  "late",
  "absent",
  "excused",
  "pending review",
  "rejected",
];

export default function DesignSystemPage() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);

  return (
    <main className="min-h-screen bg-muted/35 text-foreground">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.22, ease: "easeOut" }}
        className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-5 py-8 sm:px-8"
      >
        <PageHeader
          title="Paqad Design System"
          description="Reusable interface components for the Paqad enterprise attendance dashboard."
          breadcrumbs={[
            { label: "Paqad", href: "/" },
            { label: "Design System" },
          ]}
          actions={
            <>
              <NotificationIndicator count={6} />
              <Button type="button">
                <Plus className="h-4 w-4" aria-hidden="true" />
                New component
              </Button>
            </>
          }
        />

        <section className="grid gap-4 lg:grid-cols-[1fr_1.5fr]">
          <DashboardCard title="Brand" subtitle="Logo components preserve the supplied asset proportions.">
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="rounded-lg border border-border bg-background p-5">
                <p className="mb-4 text-sm font-medium text-muted-foreground">Full wordmark</p>
                <PaqadLogo width={180} priority />
              </div>
              <div className="rounded-lg border border-border bg-[var(--deep-navy)] p-5">
                <p className="mb-4 text-sm font-medium text-white/70">Compact on dark</p>
                <PaqadLogo variant="compact" width={56} />
              </div>
            </div>
          </DashboardCard>

          <DashboardCard title="Page Header" subtitle="Breadcrumbs, description and action area.">
            <PageHeader
              title="Attendance Review"
              description="Review exceptions, late arrivals and manual overrides before reports are finalized."
              breadcrumbs={[
                { label: "Dashboard", href: "/dashboard" },
                { label: "Attendance", href: "/attendance" },
                { label: "Review" },
              ]}
              actions={
                <Button type="button" variant="outline">
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Export
                </Button>
              }
              className="border-0 pb-0"
            />
          </DashboardCard>
        </section>

        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <StatCard title="Present today" value="1,284" icon={CalendarCheck} trend="+8.4% from last week" progress={82} />
          <StatCard title="Pending review" value="37" icon={ShieldCheck} trend="12 need admin action" progress={28} />
          <StatCard title="Active users" value="4,920" icon={Users} trend="+142 this month" progress={64} />
          <StatCard title="Loading metric" value="" icon={Activity} loading />
        </section>

        <section className="grid gap-4 lg:grid-cols-3">
          <DashboardCard title="Dashboard Card" subtitle="Default surface with action menu.">
            <p className="text-sm leading-6 text-muted-foreground">
              Use this container for charts, tables and operational summaries. Padding can be tuned per density.
            </p>
          </DashboardCard>
          <DashboardCard title="Dark Appearance" subtitle="For high-emphasis snapshots." dark>
            <p className="text-sm leading-6 text-white/75">
              Dark cards work for executive summaries without turning the whole interface into a dark theme.
            </p>
          </DashboardCard>
          <DashboardCard title="Badges" subtitle="Statuses, roles and departments.">
            <div className="flex flex-wrap gap-2">
              <RoleBadge role="SUPER_ADMIN" />
              <DepartmentBadge name="Computer Engineering" />
              <StatusBadge status="active" />
            </div>
          </DashboardCard>
        </section>

        <DashboardCard title="Status Badge States" subtitle="Attendance, workflow and user lifecycle states.">
          <div className="flex flex-wrap gap-2">
            {statuses.map((status) => (
              <StatusBadge key={status} status={status} />
            ))}
          </div>
        </DashboardCard>

        <section className="grid gap-4 lg:grid-cols-2">
          <DashboardCard title="Controls" subtitle="Search, filters, table toolbar and date range.">
            <div className="space-y-4">
              <SearchInput placeholder="Search users, events or departments" />
              <FilterBar>
                <Button type="button" variant="outline">
                  <Filter className="h-4 w-4" aria-hidden="true" />
                  Department
                </Button>
                <Button type="button" variant="outline">Status</Button>
                <DateRangeControl
                  fromProps={{ defaultValue: "2026-07-01", "aria-label": "From date" }}
                  toProps={{ defaultValue: "2026-07-20", "aria-label": "To date" }}
                />
              </FilterBar>
              <DataTableToolbar
                searchPlaceholder="Search attendance records"
                filters={<Button type="button" variant="outline">Late only</Button>}
                actions={<Button type="button">Apply</Button>}
              />
            </div>
          </DashboardCard>

          <DashboardCard title="Identity" subtitle="Avatar, role, department and notification components.">
            <div className="flex flex-wrap items-center gap-4">
              <UserAvatar name="Paqad Super Admin" size="lg" />
              <div>
                <p className="font-semibold">Paqad Super Admin</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  <RoleBadge role="SUPER_ADMIN" />
                  <DepartmentBadge name="Computer Engineering" />
                </div>
              </div>
              <NotificationIndicator count={14} />
            </div>
          </DashboardCard>
        </section>

        <section className="grid gap-4 lg:grid-cols-3">
          <EmptyState
            title="No events scheduled"
            description="Create an event to start collecting attendance records for this department."
            action={<Button type="button">Create event</Button>}
          />
          <ErrorState
            title="Unable to load records"
            description="The mock service returned an error state. Try again or adjust filters."
            action={<RetryButton />}
          />
          <LoadingState title="Loading attendance data" description="Fetching the latest mock records." />
        </section>

        <DashboardCard title="Dialogs and Responsive Surfaces" subtitle="Accessible actions for confirmation and mobile layouts.">
          <div className="flex flex-wrap gap-3">
            <ConfirmDialog
              triggerLabel="Open confirm dialog"
              title="Approve override?"
              description="This will mark the selected attendance override as reviewed in local mock state."
              confirmLabel="Approve"
            />
            <Button type="button" variant="outline" onClick={() => setDrawerOpen(true)}>
              Open drawer
            </Button>
            <Button type="button" variant="outline" onClick={() => setSheetOpen(true)}>
              Open bottom sheet
            </Button>
          </div>
        </DashboardCard>

        <DashboardCard title="Step Indicator" subtitle="Onboarding and setup progression.">
          <StepIndicator
            currentStep={1}
            steps={[
              { label: "Organization", description: "Profile and type" },
              { label: "Structure", description: "Departments and teams" },
              { label: "Rules", description: "Attendance windows" },
              { label: "Complete", description: "Launch workspace" },
            ]}
          />
        </DashboardCard>

        <DashboardCard title="Keyboard-friendly Table" subtitle="Native table semantics for data-heavy workflows.">
          <div className="overflow-x-auto rounded-lg border border-border">
            <table className="w-full min-w-[640px] text-left text-sm">
              <caption className="sr-only">Sample attendance records</caption>
              <thead className="bg-muted text-muted-foreground">
                <tr>
                  <th scope="col" className="px-4 py-3 font-medium">User</th>
                  <th scope="col" className="px-4 py-3 font-medium">Department</th>
                  <th scope="col" className="px-4 py-3 font-medium">Status</th>
                  <th scope="col" className="px-4 py-3 font-medium">Checked in</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border bg-card">
                {[
                  ["Ama Mensah", "Computer Engineering", "present", "09:01"],
                  ["Kojo Addo", "Computer Engineering", "late", "09:18"],
                  ["Nadia Owusu", "Computer Engineering", "pending review", "Manual"],
                ].map(([name, department, status, time]) => (
                  <tr key={name} className="transition-colors hover:bg-muted/60">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <UserAvatar name={name} size="sm" />
                        <span className="font-medium">{name}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <DepartmentBadge name={department} />
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge status={status as StatusBadgeStatus} />
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">{time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </DashboardCard>
      </motion.div>

      <ResponsiveDrawer
        open={drawerOpen}
        title="Attendance filters"
        onClose={() => setDrawerOpen(false)}
      >
        <div className="space-y-4">
          <SearchInput placeholder="Search departments" />
          <DateRangeControl
            fromProps={{ defaultValue: "2026-07-01", "aria-label": "Drawer from date" }}
            toProps={{ defaultValue: "2026-07-20", "aria-label": "Drawer to date" }}
          />
          <Button type="button" className="w-full" onClick={() => setDrawerOpen(false)}>
            Apply filters
          </Button>
        </div>
      </ResponsiveDrawer>

      <MobileBottomSheet
        open={sheetOpen}
        title="Quick action"
        onClose={() => setSheetOpen(false)}
      >
        <div className="space-y-3">
          <p className="text-sm text-muted-foreground">
            Bottom sheets are reserved for compact mobile workflows and remain hidden on wider screens.
          </p>
          <Button type="button" className="w-full" onClick={() => setSheetOpen(false)}>
            Done
          </Button>
        </div>
      </MobileBottomSheet>
    </main>
  );
}
