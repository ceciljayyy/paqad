import type { Permission, UserRole } from "@/types";

export const rolePermissions: Record<UserRole, Permission[]> = {
  SUPER_ADMIN: [
    "dashboard:view",
    "organizations:manage",
    "users:view",
    "users:manage",
    "departments:manage",
    "locations:manage",
    "events:view",
    "events:manage",
    "attendance:check_in",
    "attendance:view_live",
    "attendance:review",
    "attendance:override",
    "reports:view",
    "notifications:manage",
    "audit:view",
    "settings:manage",
  ],
  ORG_ADMIN: [
    "dashboard:view",
    "users:view",
    "users:manage",
    "departments:manage",
    "locations:manage",
    "events:view",
    "events:manage",
    "attendance:view_live",
    "attendance:review",
    "reports:view",
    "notifications:manage",
    "audit:view",
    "settings:manage",
  ],
  DEPARTMENT_ADMIN: [
    "dashboard:view",
    "users:view",
    "events:view",
    "events:manage",
    "attendance:view_live",
    "attendance:review",
    "reports:view",
  ],
  EVENT_MANAGER: [
    "dashboard:view",
    "events:view",
    "events:manage",
    "attendance:view_live",
    "attendance:review",
  ],
  ATTENDANCE_REVIEWER: [
    "dashboard:view",
    "events:view",
    "attendance:view_live",
    "attendance:review",
    "attendance:override",
  ],
  MEMBER: ["dashboard:view", "events:view", "attendance:check_in"],
};

export function hasPermission(role: UserRole, permission?: Permission) {
  if (!permission) {
    return true;
  }

  return rolePermissions[role].includes(permission);
}
