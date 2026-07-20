export type DashboardViewMode = "success" | "loading" | "error" | "empty";

export interface OverviewMetricBlock {
  label: string;
  value: number;
  icon: "target" | "clock" | "check";
}

export interface WeeklyAttendancePoint {
  day: "Mon" | "Tue" | "Wed" | "Thu" | "Fri" | "Sat" | "Sun";
  present: number;
  absent: number;
  current?: boolean;
}

export interface MonthlyReport {
  month: string;
  totalCheckIns: number;
  uniqueAttendees: number;
  missedCheckIns: number;
  attendanceRate: number;
  changeFromPreviousMonth: number;
}

export interface UpcomingEvent {
  id: string;
  name: string;
  time: string;
  venue: string;
}

export interface PendingApproval {
  id: string;
  title: string;
  count: number;
  summary: string;
  people: string[];
}

export interface AuditLogItem {
  id: string;
  action: string;
  timestamp: string;
  administrator: string;
}

export interface LeaderboardEntry {
  id: string;
  user: string;
  department: string;
  rank: number;
  onTimePercentage: number;
}

export interface Announcement {
  id: string;
  title: string;
  summary: string;
}

export interface DashboardData {
  overview: {
    ongoingEvents: number;
    eventsAndActivities: number;
    progress: number;
    blocks: OverviewMetricBlock[];
  };
  weeklyAttendance: WeeklyAttendancePoint[];
  monthlyReport: MonthlyReport;
  upcomingEvents: UpcomingEvent[];
  pendingApprovals: PendingApproval[];
  auditLogs: AuditLogItem[];
  leaderboard: LeaderboardEntry[];
  announcements: Announcement[];
}

export const dashboardMockData: DashboardData = {
  overview: {
    ongoingEvents: 19,
    eventsAndActivities: 11,
    progress: 64,
    blocks: [
      { label: "Total events", value: 25, icon: "target" },
      { label: "In progress", value: 19, icon: "clock" },
      { label: "Completed", value: 30, icon: "check" },
    ],
  },
  weeklyAttendance: [
    { day: "Mon", present: 76, absent: 18 },
    { day: "Tue", present: 88, absent: 12 },
    { day: "Wed", present: 81, absent: 16 },
    { day: "Thu", present: 93, absent: 9 },
    { day: "Fri", present: 72, absent: 22 },
    { day: "Sat", present: 84, absent: 14, current: true },
    { day: "Sun", present: 91, absent: 10 },
  ],
  monthlyReport: {
    month: "June 2026",
    totalCheckIns: 3924,
    uniqueAttendees: 1268,
    missedCheckIns: 184,
    attendanceRate: 87,
    changeFromPreviousMonth: 2.3,
  },
  upcomingEvents: [
    {
      id: "general-assembly",
      name: "General Assembly Meeting",
      time: "09:00 AM",
      venue: "Main Auditorium",
    },
    {
      id: "shareholders-conference",
      name: "Shareholders Conference",
      time: "10:00 AM",
      venue: "Conference Hall A",
    },
    {
      id: "elective-maths",
      name: "Elective Mathematics Class",
      time: "12:30 PM",
      venue: "Room 204",
    },
    {
      id: "computer-architecture",
      name: "Computer Architecture Lecture",
      time: "02:00 PM",
      venue: "Engineering Lab 2",
    },
    {
      id: "choir-rehearsal",
      name: "Choir Rehearsal",
      time: "04:10 PM",
      venue: "Music Room",
    },
    {
      id: "staff-welfare",
      name: "Staff Welfare Meeting",
      time: "05:30 PM",
      venue: "Faculty Lounge",
    },
  ],
  pendingApprovals: [
    {
      id: "registrations",
      title: "New user registrations",
      count: 22,
      summary: "Students and staff waiting for admin approval.",
      people: ["Ama Mensah", "Kojo Addo", "Nadia Owusu"],
    },
    {
      id: "role-upgrades",
      title: "Role upgrade requests",
      count: 8,
      summary: "Department leads requesting elevated permissions.",
      people: ["Ray Agyei", "Esi Boateng", "Elijah Owusu"],
    },
  ],
  auditLogs: [
    {
      id: "audit-1",
      action: "Approved 14 Computer Engineering registrations",
      timestamp: "2026-07-20T09:48:00.000Z",
      administrator: "Paqad Super Admin",
    },
    {
      id: "audit-2",
      action: "Updated attendance rule for Assembly Meeting",
      timestamp: "2026-07-20T08:36:00.000Z",
      administrator: "Akosua Boateng",
    },
    {
      id: "audit-3",
      action: "Created Computer Architecture Lecture",
      timestamp: "2026-07-19T16:20:00.000Z",
      administrator: "Kwame Osei",
    },
  ],
  leaderboard: [
    {
      id: "ama",
      user: "Ama Mensah",
      department: "Computer Engineering",
      rank: 1,
      onTimePercentage: 98,
    },
    {
      id: "kojo",
      user: "Kojo Addo",
      department: "Electrical Engineering",
      rank: 2,
      onTimePercentage: 96,
    },
    {
      id: "nadia",
      user: "Nadia Owusu",
      department: "Computer Science",
      rank: 3,
      onTimePercentage: 94,
    },
    {
      id: "elijah",
      user: "Elijah Owusu",
      department: "Information Technology",
      rank: 4,
      onTimePercentage: 91,
    },
  ],
  announcements: [
    {
      id: "hod-review",
      title: "HOD attendance review",
      summary: "All HODs should complete weekly review before Friday noon.",
    },
    {
      id: "funeral-arrangements",
      title: "Funeral arrangements",
      summary: "Attendance support volunteers should confirm availability.",
    },
    {
      id: "staff-briefing",
      title: "Department heads briefing",
      summary: "Monthly attendance dashboard walkthrough starts at 3:00 PM.",
    },
  ],
};
