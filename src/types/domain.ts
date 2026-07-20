export type OrganizationType =
  | "university"
  | "church"
  | "bank"
  | "corporate_enterprise"
  | "ngo";

export type UserRole =
  | "SUPER_ADMIN"
  | "ORG_ADMIN"
  | "DEPARTMENT_ADMIN"
  | "EVENT_MANAGER"
  | "ATTENDANCE_REVIEWER"
  | "MEMBER";

export type Permission =
  | "dashboard:view"
  | "organizations:manage"
  | "users:view"
  | "users:manage"
  | "departments:manage"
  | "locations:manage"
  | "events:view"
  | "events:manage"
  | "attendance:check_in"
  | "attendance:view_live"
  | "attendance:review"
  | "attendance:override"
  | "reports:view"
  | "notifications:manage"
  | "audit:view"
  | "settings:manage";

export interface Organization {
  id: string;
  name: string;
  type: OrganizationType;
  primaryDepartmentId: string;
  createdAt: string;
}

export interface Department {
  id: string;
  organizationId: string;
  name: string;
  parentDepartmentId?: string;
  leadUserId?: string;
}

export interface User {
  id: string;
  organizationId: string;
  name: string;
  email: string;
  role: UserRole;
  departmentId?: string;
  status: "active" | "pending" | "suspended";
  createdAt: string;
}

export interface Venue {
  id: string;
  organizationId: string;
  name: string;
  address: string;
}

export interface Building {
  id: string;
  venueId: string;
  name: string;
}

export interface Room {
  id: string;
  buildingId: string;
  name: string;
  capacity: number;
}

export interface Event {
  id: string;
  organizationId: string;
  title: string;
  startsAt: string;
  endsAt: string;
  roomId?: string;
  departmentId?: string;
  attendanceRuleId: string;
}

export interface AttendanceRecord {
  id: string;
  eventId: string;
  userId: string;
  checkedInAt: string;
  status: "present" | "late" | "excused" | "absent";
  source: "self_check_in" | "manual_override" | "import";
}

export interface CheckInAttempt {
  id: string;
  eventId: string;
  userId: string;
  attemptedAt: string;
  result: "success" | "rejected" | "needs_review";
  reason?: string;
}

export interface ManualOverride {
  id: string;
  attendanceRecordId: string;
  changedByUserId: string;
  reason: string;
  createdAt: string;
}

export interface Notification {
  id: string;
  organizationId: string;
  title: string;
  body: string;
  read: boolean;
  createdAt: string;
}

export interface AuditLog {
  id: string;
  organizationId: string;
  actorUserId: string;
  action: string;
  entityType: string;
  entityId: string;
  createdAt: string;
}
