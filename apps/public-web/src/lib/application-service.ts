import { addDays, formatISO } from "date-fns";

import {
  applicationSchema,
  generateReference,
  type PublicApplication,
} from "@/lib/application-schema";

export type ApplicationStatus =
  | "SUBMITTED"
  | "UNDER_REVIEW"
  | "MORE_INFORMATION_REQUIRED"
  | "APPROVED"
  | "REJECTED"
  | "CANCELLED";

export interface StoredApplication {
  reference: string;
  status: ApplicationStatus;
  submittedAt: string;
  lastUpdate: string;
  data: PublicApplication;
  moreInformationResponse?: string;
}

const storageKey = "paqad-public-applications";

export function readApplications(): StoredApplication[] {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(
      window.localStorage.getItem(storageKey) ?? "[]",
    ) as StoredApplication[];
  } catch {
    return [];
  }
}

export function persistDraft(data: PublicApplication) {
  if (typeof window !== "undefined") {
    window.localStorage.setItem(
      "paqad-public-application-draft",
      JSON.stringify(data),
    );
  }
}

export function readDraft(): PublicApplication | undefined {
  if (typeof window === "undefined") return undefined;
  const raw = window.localStorage.getItem("paqad-public-application-draft");
  return raw ? (JSON.parse(raw) as PublicApplication) : undefined;
}

export async function submitApplication(data: PublicApplication) {
  applicationSchema.parse(data);
  await delay(650);
  const current = readApplications();
  const app: StoredApplication = {
    reference: generateReference(
      new Date().getFullYear(),
      current.length + 421,
    ),
    status: "SUBMITTED",
    submittedAt: new Date().toISOString(),
    lastUpdate: new Date().toISOString(),
    data,
  };
  window.localStorage.setItem(storageKey, JSON.stringify([app, ...current]));
  window.localStorage.setItem("paqad-last-reference", app.reference);
  return app;
}

export async function lookupApplication(reference: string, email?: string) {
  await delay(450);
  const app = readApplications().find(
    (item) =>
      item.reference.toUpperCase() === reference.toUpperCase() &&
      (!email ||
        item.data.representative.email.toLowerCase() === email.toLowerCase()),
  );
  if (!app) throw new Error("Unknown reference.");
  return app;
}

export function submitMoreInformation(reference: string, response: string) {
  const applications = readApplications();
  const next = applications.map((app) =>
    app.reference === reference
      ? {
          ...app,
          moreInformationResponse: response,
          lastUpdate: new Date().toISOString(),
          status: "UNDER_REVIEW" as ApplicationStatus,
        }
      : app,
  );
  window.localStorage.setItem(storageKey, JSON.stringify(next));
  return next.find((app) => app.reference === reference);
}

export function timelineFor(status: ApplicationStatus, submittedAt: string) {
  const items = [
    { label: "Draft created", date: submittedAt, complete: true },
    { label: "Application submitted", date: submittedAt, complete: true },
    {
      label: "Review started",
      date: formatISO(addDays(new Date(submittedAt), 1)),
      complete: status !== "SUBMITTED",
    },
    {
      label: "Additional information requested",
      date: formatISO(addDays(new Date(submittedAt), 2)),
      complete: status === "MORE_INFORMATION_REQUIRED",
    },
    {
      label: "Applicant responded",
      date: formatISO(addDays(new Date(submittedAt), 3)),
      complete: false,
    },
    {
      label: status === "REJECTED" ? "Rejected" : "Approved or rejected",
      date: formatISO(addDays(new Date(submittedAt), 4)),
      complete: status === "APPROVED" || status === "REJECTED",
    },
    {
      label: "Owner invitation created",
      date: formatISO(addDays(new Date(submittedAt), 5)),
      complete: status === "APPROVED",
    },
  ];
  return items;
}

export interface InvitationState {
  state: "valid" | "expired" | "accepted" | "invalid";
  organizationName?: string;
  ownerName?: string;
  expiry?: string;
  token?: string;
}

export function resolveInvitation(token: string): InvitationState {
  if (token === "valid-gctu-owner") {
    return {
      state: "valid",
      organizationName: "GCTU",
      ownerName: "Paqad Super Admin",
      expiry: formatISO(addDays(new Date(), 7)),
      token,
    };
  }
  if (token === "expired") return { state: "expired" };
  if (token === "accepted") return { state: "accepted" };
  return { state: "invalid" };
}

export function invitationStateText(state: InvitationState["state"]) {
  return {
    valid: "Invitation ready",
    expired: "Invitation expired",
    accepted: "Invitation already accepted",
    invalid: "Invalid invitation",
  }[state];
}

function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
