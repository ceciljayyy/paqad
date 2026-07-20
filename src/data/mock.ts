import type {
  AttendanceRecord,
  AuditLog,
  Building,
  CheckInAttempt,
  Department,
  Event,
  ManualOverride,
  Notification,
  Organization,
  Room,
  User,
  Venue,
} from "@/types";

export const mockOrganization: Organization = {
  id: "org_gctu",
  name: "GCTU",
  type: "university",
  primaryDepartmentId: "dept_computer_engineering",
  createdAt: "2026-01-12T09:00:00.000Z",
};

export const mockDepartments: Department[] = [
  {
    id: "dept_computer_engineering",
    organizationId: mockOrganization.id,
    name: "Computer Engineering",
    leadUserId: "user_paqad_super_admin",
  },
];

export const mockCurrentUser: User = {
  id: "user_paqad_super_admin",
  organizationId: mockOrganization.id,
  name: "Paqad Super Admin",
  email: "superadmin@paqad.local",
  role: "SUPER_ADMIN",
  departmentId: "dept_computer_engineering",
  status: "active",
  createdAt: "2026-01-12T09:15:00.000Z",
};

export const mockVenues: Venue[] = [
  {
    id: "venue_main_campus",
    organizationId: mockOrganization.id,
    name: "Main Campus",
    address: "Accra, Ghana",
  },
];

export const mockBuildings: Building[] = [
  {
    id: "building_engineering_block",
    venueId: "venue_main_campus",
    name: "Engineering Block",
  },
];

export const mockRooms: Room[] = [
  {
    id: "room_lab_201",
    buildingId: "building_engineering_block",
    name: "Lab 201",
    capacity: 48,
  },
];

export const mockEvents: Event[] = [
  {
    id: "event_embedded_systems",
    organizationId: mockOrganization.id,
    title: "Embedded Systems Lecture",
    startsAt: "2026-07-20T10:00:00.000Z",
    endsAt: "2026-07-20T12:00:00.000Z",
    roomId: "room_lab_201",
    departmentId: "dept_computer_engineering",
    attendanceRuleId: "rule_default_university",
  },
];

export const mockAttendanceRecords: AttendanceRecord[] = [];
export const mockCheckInAttempts: CheckInAttempt[] = [];
export const mockManualOverrides: ManualOverride[] = [];
export const mockNotifications: Notification[] = [];
export const mockAuditLogs: AuditLog[] = [];
