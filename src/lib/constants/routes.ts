import {
  BarChart3,
  Bell,
  Building2,
  CalendarDays,
  CircleHelp,
  ClipboardCheck,
  FileBarChart,
  LayoutDashboard,
  MapPin,
  Settings,
  ShieldCheck,
  UserCircle,
  UserPlus,
  Users,
  type LucideIcon,
} from "lucide-react";

import type { Permission } from "@/types";

export interface AppRoute {
  href: string;
  label: string;
  permission?: Permission;
  icon?: LucideIcon;
  section?: "primary" | "secondary" | "system";
  description?: string;
  emptyTitle?: string;
  emptyDescription?: string;
  children?: AppRoute[];
}

export const publicRoutes: AppRoute[] = [
  { href: "/login", label: "Login" },
  { href: "/join-organization", label: "Join Organization" },
  { href: "/request-organization", label: "Request Organization" },
];

export const onboardingRoutes: AppRoute[] = [
  { href: "/onboarding/organization", label: "Organization" },
  { href: "/onboarding/structure", label: "Structure" },
  { href: "/onboarding/attendance-rules", label: "Attendance Rules" },
  { href: "/onboarding/complete", label: "Complete" },
];

export const primaryNavRoutes: AppRoute[] = [
  {
    href: "/dashboard",
    label: "Dashboard",
    permission: "dashboard:view",
    icon: LayoutDashboard,
    section: "primary",
    description: "Organization-wide attendance health, activity and pending work.",
    emptyTitle: "Dashboard workspace is ready",
    emptyDescription:
      "Metrics, trend charts and operational cards will appear here as mock services are expanded.",
  },
  {
    href: "/check-in",
    label: "Check-In",
    permission: "attendance:check_in",
    icon: ShieldCheck,
    section: "primary",
    description: "Self-service and assisted presence capture for live events.",
    emptyTitle: "No active check-in window",
    emptyDescription:
      "Upcoming events with open check-in rules will be listed here for quick attendance capture.",
  },
  {
    href: "/events",
    label: "Event Management",
    permission: "events:view",
    icon: CalendarDays,
    section: "primary",
    description: "Plan lectures, services, meetings and attendance sessions.",
    emptyTitle: "No event board yet",
    emptyDescription:
      "Create event workflows, calendars and attendance rules in a later stage.",
  },
  {
    href: "/users",
    label: "User Management",
    permission: "users:view",
    icon: Users,
    section: "primary",
    description: "Manage members, students, staff and invited users.",
    emptyTitle: "User management shell is ready",
    emptyDescription:
      "User tables, approvals and imports will use this shared organization-admin layout.",
  },
  {
    href: "/departments",
    label: "Department Management",
    permission: "departments:manage",
    icon: Building2,
    section: "primary",
    description: "Model faculties, teams, branches and reporting structures.",
    emptyTitle: "No department tools yet",
    emptyDescription:
      "Department hierarchy management will be added with local mock state.",
  },
  {
    href: "/locations",
    label: "Locations & Rooms",
    permission: "locations:manage",
    icon: MapPin,
    section: "primary",
    description: "Maintain venues, buildings, rooms and attendance locations.",
    emptyTitle: "Location setup is waiting",
    emptyDescription:
      "Venue, building and room management pages will share this route shell.",
  },
  {
    href: "/attendance",
    label: "Attendance",
    permission: "attendance:review",
    icon: ClipboardCheck,
    section: "primary",
    description: "Review live attendance, records, overrides and exceptions.",
    emptyTitle: "Attendance review tools are ready for data",
    emptyDescription:
      "Live records, override queues and review workflows will be connected to mock services next.",
  },
  {
    href: "/insights",
    label: "Insights",
    permission: "reports:view",
    icon: BarChart3,
    section: "primary",
    description: "Discover attendance patterns and engagement signals.",
    emptyTitle: "Insights will appear after activity",
    emptyDescription:
      "Analytical cards and charts will summarize organization attendance patterns.",
  },
  {
    href: "/reports",
    label: "Reports",
    permission: "reports:view",
    icon: FileBarChart,
    section: "primary",
    description: "Generate exports and share attendance summaries.",
    emptyTitle: "No reports generated",
    emptyDescription:
      "Report templates and export actions will be added without real email delivery for now.",
  },
  {
    href: "/notifications",
    label: "Notifications",
    permission: "notifications:manage",
    icon: Bell,
    section: "primary",
    description: "Compose local notification drafts and review message history.",
    emptyTitle: "No notifications yet",
    emptyDescription:
      "Mock notification campaigns and announcement history will appear here.",
  },
  {
    href: "/audit-logs",
    label: "Audit Logs",
    permission: "audit:view",
    icon: ClipboardCheck,
    section: "primary",
    description: "Inspect administrative activity and mock security events.",
    emptyTitle: "No audit events recorded",
    emptyDescription:
      "Administrative actions will be logged locally once workflows are implemented.",
  },
];

export const secondaryNavRoutes: AppRoute[] = [
  {
    href: "/settings",
    label: "Settings",
    permission: "settings:manage",
    icon: Settings,
    section: "secondary",
    description: "Configure organization preferences and attendance defaults.",
    emptyTitle: "Settings are not configured yet",
    emptyDescription:
      "Organization settings will use mock state until backend services are introduced.",
  },
  {
    href: "/profile",
    label: "Profile",
    icon: UserCircle,
    section: "secondary",
    description: "Manage the current mock user profile and preferences.",
    emptyTitle: "Profile shell is ready",
    emptyDescription:
      "Personal details and preferences will be editable with local browser state.",
  },
  {
    href: "/help",
    label: "Help",
    icon: CircleHelp,
    section: "secondary",
    description: "Find support content and onboarding guidance.",
    emptyTitle: "Help center content is pending",
    emptyDescription:
      "Guides, FAQs and support links will be added as the product surface grows.",
  },
];

export const systemRoutes: AppRoute[] = [
  {
    href: "/design-system",
    label: "Design System",
    icon: UserPlus,
    section: "system",
  },
];

export const appRoutes: AppRoute[] = [
  ...systemRoutes,
  ...primaryNavRoutes,
  ...secondaryNavRoutes,
];

export function findAppRoute(pathname: string) {
  return appRoutes.find(
    (route) => pathname === route.href || pathname.startsWith(`${route.href}/`),
  );
}
