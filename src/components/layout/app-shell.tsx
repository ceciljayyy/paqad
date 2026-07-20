"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bell,
  Building,
  CalendarPlus,
  ChevronDown,
  CircleUserRound,
  FolderPlus,
  LogOut,
  Menu,
  Moon,
  Plus,
  Search,
  Settings,
  Sun,
  UserPlus,
  X,
} from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import { toast } from "sonner";

import { PaqadLogo } from "@/components/brand/paqad-logo";
import { UserAvatar } from "@/components/data-display/user-avatar";
import { Button } from "@/components/ui/button";
import { mockCurrentUser, mockDepartments, mockOrganization } from "@/data/mock";
import {
  primaryNavRoutes,
  secondaryNavRoutes,
  type AppRoute,
} from "@/lib/constants/routes";
import { hasPermission } from "@/lib/permissions/config";
import { cn } from "@/lib/utils";
import { useSessionStore } from "@/stores/session-store";
import type { UserRole } from "@/types";

const userRoles: UserRole[] = [
  "SUPER_ADMIN",
  "ORG_ADMIN",
  "DEPARTMENT_ADMIN",
  "EVENT_MANAGER",
  "ATTENDANCE_REVIEWER",
  "MEMBER",
];

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { currentUser, organization } = useSessionStore();
  const activeUser = mounted ? currentUser : mockCurrentUser;
  const activeOrganization = mounted ? organization : mockOrganization;

  useEffect(() => {
    setMounted(true);
    const stored = window.localStorage.getItem("paqad-sidebar-collapsed");
    setCollapsed(stored ? stored === "true" : window.innerWidth < 1180);
  }, []);

  useEffect(() => {
    window.localStorage.setItem("paqad-sidebar-collapsed", String(collapsed));
  }, [collapsed]);

  const visiblePrimaryRoutes = useMemo(
    () =>
      primaryNavRoutes.filter((route) =>
        hasPermission(activeUser.role, route.permission),
      ),
    [activeUser.role],
  );
  const visibleSecondaryRoutes = useMemo(
    () =>
      secondaryNavRoutes.filter((route) =>
        hasPermission(activeUser.role, route.permission),
      ),
    [activeUser.role],
  );

  return (
    <div className="min-h-screen overflow-x-hidden bg-[radial-gradient(circle_at_12%_18%,rgba(25,211,243,0.35),transparent_28%),radial-gradient(circle_at_88%_8%,rgba(18,102,214,0.45),transparent_30%),linear-gradient(135deg,#061426_0%,#0b4ead_52%,#18bde3_100%)] px-3 py-3 sm:px-5 sm:py-5">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-28 top-28 h-80 w-80 rounded-full border border-white/15" />
        <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-cyan-300/15 blur-3xl" />
      </div>

      <div className="relative mx-auto flex min-h-[calc(100vh-1.5rem)] w-full max-w-[1440px] overflow-hidden rounded-2xl border border-white/30 bg-white/88 shadow-2xl shadow-black/25 backdrop-blur-xl sm:min-h-[calc(100vh-2.5rem)]">
        <div className="hidden md:block">
          <Sidebar
            collapsed={collapsed}
            onToggle={() => setCollapsed((value) => !value)}
            pathname={pathname}
            primaryRoutes={visiblePrimaryRoutes}
            secondaryRoutes={visibleSecondaryRoutes}
            organizationName={activeOrganization.name}
          />
        </div>

        <MobileNavigation
          open={mobileOpen}
          onClose={() => setMobileOpen(false)}
          pathname={pathname}
          primaryRoutes={visiblePrimaryRoutes}
          secondaryRoutes={visibleSecondaryRoutes}
        />

        <div className="flex min-w-0 flex-1 flex-col">
          <TopHeader
            onOpenMobileNav={() => setMobileOpen(true)}
            collapsed={collapsed}
          />
          <div className="min-w-0 flex-1 overflow-y-auto px-4 py-5 sm:px-6 lg:px-8">
            {children}
          </div>
        </div>
      </div>
    </div>
  );

  function TopHeader({
    onOpenMobileNav,
  }: {
    onOpenMobileNav: () => void;
    collapsed: boolean;
  }) {
    const { theme, setTheme } = useTheme();
    const department = mockDepartments.find(
      (item) => item.id === activeUser.departmentId,
    );

    return (
      <header className="flex h-20 shrink-0 items-center justify-between gap-3 border-b border-border/80 bg-white/72 px-4 backdrop-blur sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-3">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label="Open navigation"
            className="md:hidden"
            onClick={onOpenMobileNav}
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </Button>
          <div className="min-w-0">
            <p className="truncate text-lg font-semibold text-foreground sm:text-xl">
              Hi, Super Admin!
            </p>
            <p className="truncate text-sm text-muted-foreground">
              Here is what is happening in your organization today.
              <span className="hidden sm:inline">
                {" "}
                {activeOrganization.name} / {department?.name ?? "Organization Admin"}
              </span>
            </p>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <HeaderDropdown
            align="right"
            trigger={
              <Button type="button" size="sm" className="hidden sm:inline-flex">
                <Plus className="h-4 w-4" aria-hidden="true" />
                Quick create
                <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
              </Button>
            }
          >
            <DropdownAction icon={CalendarPlus} label="Create event" />
            <DropdownAction icon={UserPlus} label="Invite user" />
            <DropdownAction icon={FolderPlus} label="Create department" />
            <DropdownAction icon={Building} label="Add venue" />
            <DropdownAction icon={Plus} label="Record manual attendance" />
          </HeaderDropdown>

          <Button type="button" variant="ghost" size="icon" aria-label="Global search">
            <Search className="h-5 w-5" aria-hidden="true" />
          </Button>

          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label="6 unread notifications"
            className="relative"
          >
            <Bell className="h-5 w-5" aria-hidden="true" />
            <span className="absolute right-1 top-1 grid h-4 min-w-4 place-items-center rounded-full bg-[var(--danger-red)] px-1 text-[10px] font-semibold text-white">
              6
            </span>
          </Button>

          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label="Toggle theme"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          >
            <Sun className="h-5 w-5 dark:hidden" aria-hidden="true" />
            <Moon className="hidden h-5 w-5 dark:block" aria-hidden="true" />
          </Button>

          <HeaderDropdown
            align="right"
            trigger={
              <button
                type="button"
                className="flex items-center gap-2 rounded-full p-1 pr-2 outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring"
                aria-label="Open user menu"
              >
                <UserAvatar name={activeUser.name} size="sm" />
                <ChevronDown className="hidden h-4 w-4 text-muted-foreground sm:block" aria-hidden="true" />
              </button>
            }
          >
            <DropdownAction icon={CircleUserRound} label="Profile" href="/profile" />
            <DropdownAction icon={Settings} label="Organization settings" href="/settings" />
            <div className="border-t border-border py-1">
              <p className="px-3 py-2 text-xs font-medium text-muted-foreground">
                Switch mock role
              </p>
              {userRoles.map((role) => (
                <button
                  key={role}
                  type="button"
                  className="flex w-full items-center rounded-md px-3 py-2 text-left text-sm hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  onClick={() => useSessionStore.getState().switchRole(role)}
                >
                  {role.replaceAll("_", " ")}
                </button>
              ))}
            </div>
            <DropdownAction icon={LogOut} label="Sign out" />
          </HeaderDropdown>
        </div>
      </header>
    );
  }
}

function Sidebar({
  collapsed,
  onToggle,
  pathname,
  primaryRoutes,
  secondaryRoutes,
  organizationName,
}: {
  collapsed: boolean;
  onToggle: () => void;
  pathname: string;
  primaryRoutes: AppRoute[];
  secondaryRoutes: AppRoute[];
  organizationName: string;
}) {
  return (
    <aside
      className={cn(
        "flex h-full shrink-0 flex-col border-r border-border bg-white transition-[width] duration-200",
        collapsed ? "w-[88px]" : "w-[282px]",
      )}
      aria-label="Primary navigation"
    >
      <div className="flex h-24 items-center justify-between gap-3 px-5">
        <Link
          href="/dashboard"
          className="min-w-0 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          aria-label="Paqad dashboard"
        >
          <PaqadLogo variant={collapsed ? "compact" : "full"} width={collapsed ? 42 : 150} priority />
        </Link>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          onClick={onToggle}
          className="hidden lg:inline-flex"
        >
          <Menu className="h-4 w-4" aria-hidden="true" />
        </Button>
      </div>
      <div className={cn("px-5 pb-4", collapsed && "sr-only")}>
        <p className="text-sm font-semibold text-foreground">{organizationName}</p>
        <p className="text-xs text-muted-foreground">Organization admin portal</p>
      </div>
      <nav className="flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto px-4 pb-5">
        <NavSection routes={primaryRoutes} pathname={pathname} collapsed={collapsed} />
        <div className="mt-auto border-t border-border pt-4">
          <NavSection routes={secondaryRoutes} pathname={pathname} collapsed={collapsed} />
        </div>
      </nav>
    </aside>
  );
}

function MobileNavigation({
  open,
  onClose,
  pathname,
  primaryRoutes,
  secondaryRoutes,
}: {
  open: boolean;
  onClose: () => void;
  pathname: string;
  primaryRoutes: AppRoute[];
  secondaryRoutes: AppRoute[];
}) {
  if (!open) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 bg-black/50 md:hidden" role="presentation">
      <aside className="h-full w-[min(88vw,320px)] bg-white p-4 shadow-2xl" aria-label="Mobile navigation">
        <div className="mb-5 flex items-center justify-between">
          <PaqadLogo width={142} />
          <Button type="button" variant="ghost" size="icon" aria-label="Close navigation" onClick={onClose}>
            <X className="h-5 w-5" aria-hidden="true" />
          </Button>
        </div>
        <nav className="flex flex-col gap-5">
          <NavSection routes={primaryRoutes} pathname={pathname} onNavigate={onClose} />
          <div className="border-t border-border pt-4">
            <NavSection routes={secondaryRoutes} pathname={pathname} onNavigate={onClose} />
          </div>
        </nav>
      </aside>
    </div>
  );
}

function NavSection({
  routes,
  pathname,
  collapsed = false,
  onNavigate,
}: {
  routes: AppRoute[];
  pathname: string;
  collapsed?: boolean;
  onNavigate?: () => void;
}) {
  return (
    <ul className="space-y-1.5">
      {routes.map((route) => {
        const Icon = route.icon;
        const active = pathname === route.href || pathname.startsWith(`${route.href}/`);

        return (
          <li key={route.href} className="relative group">
            <Link
              href={route.href}
              onClick={onNavigate}
              title={collapsed ? route.label : undefined}
              className={cn(
                "flex h-11 items-center gap-3 rounded-lg px-3 text-sm font-medium outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring",
                active
                  ? "bg-[var(--deep-navy)] text-white shadow-sm"
                  : "text-foreground hover:bg-muted",
                collapsed && "justify-center px-0",
              )}
            >
              {Icon ? <Icon className="h-5 w-5 shrink-0" aria-hidden="true" /> : null}
              <span className={cn("truncate", collapsed && "sr-only")}>
                {route.label}
              </span>
            </Link>
            {collapsed ? (
              <span className="pointer-events-none absolute left-full top-1/2 z-20 ml-3 -translate-y-1/2 rounded-md bg-[var(--deep-navy)] px-2.5 py-1.5 text-xs font-medium text-white opacity-0 shadow-lg transition-opacity group-hover:opacity-100 group-focus-within:opacity-100">
                {route.label}
              </span>
            ) : null}
          </li>
        );
      })}
    </ul>
  );
}

function HeaderDropdown({
  trigger,
  children,
  align = "left",
}: {
  trigger: ReactNode;
  children: ReactNode;
  align?: "left" | "right";
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <div onClick={() => setOpen((value) => !value)}>{trigger}</div>
      {open ? (
        <div
          className={cn(
            "absolute top-full z-30 mt-2 w-64 rounded-lg border border-border bg-card p-1 text-card-foreground shadow-xl",
            align === "right" ? "right-0" : "left-0",
          )}
        >
          {children}
        </div>
      ) : null}
    </div>
  );
}

function DropdownAction({
  icon: Icon,
  label,
  href,
}: {
  icon: typeof Plus;
  label: string;
  href?: string;
}) {
  const content = (
    <>
      <Icon className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
      <span>{label}</span>
    </>
  );
  const className =
    "flex w-full items-center gap-2 rounded-md px-3 py-2 text-left text-sm hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

  if (href) {
    return (
      <Link href={href} className={className}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type="button"
      className={className}
      onClick={() => toast.info(`${label} selected.`)}
    >
      {content}
    </button>
  );
}
