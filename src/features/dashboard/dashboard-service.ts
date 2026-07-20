import {
  dashboardMockData,
  type DashboardData,
  type DashboardViewMode,
} from "@/features/dashboard/dashboard-data";
import { mockDelay } from "@/lib/mock-api/delay";
import { MockApiError } from "@/lib/mock-api/errors";

export async function getDashboardData(
  mode: Exclude<DashboardViewMode, "loading"> = "success",
): Promise<DashboardData> {
  await mockDelay(650);

  if (mode === "error") {
    throw new MockApiError("Unable to load dashboard metrics.");
  }

  if (mode === "empty") {
    return {
      ...dashboardMockData,
      upcomingEvents: [],
      pendingApprovals: [],
      auditLogs: [],
      leaderboard: [],
      announcements: [],
      overview: {
        ongoingEvents: 0,
        eventsAndActivities: 0,
        progress: 0,
        blocks: dashboardMockData.overview.blocks.map((block) => ({
          ...block,
          value: 0,
        })),
      },
      weeklyAttendance: dashboardMockData.weeklyAttendance.map((point) => ({
        ...point,
        present: 0,
        absent: 0,
      })),
      monthlyReport: {
        ...dashboardMockData.monthlyReport,
        totalCheckIns: 0,
        uniqueAttendees: 0,
        missedCheckIns: 0,
        attendanceRate: 0,
        changeFromPreviousMonth: 0,
      },
    };
  }

  return dashboardMockData;
}
