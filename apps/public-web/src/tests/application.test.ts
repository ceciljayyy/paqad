import { beforeEach, describe, expect, it, vi } from "vitest";

import {
  applicationSchema,
  defaultApplication,
  generateReference,
  type PublicApplication,
} from "@/lib/application-schema";
import {
  invitationStateText,
  lookupApplication,
  readApplications,
  resolveInvitation,
  submitApplication,
  submitMoreInformation,
} from "@/lib/application-service";

const validApplication: PublicApplication = {
  ...defaultApplication,
  organization: {
    ...defaultApplication.organization,
    name: "GCTU",
    website: "https://gctu.edu.gh",
    emailDomain: "gctu.edu.gh",
    country: "Ghana",
    region: "Greater Accra",
    city: "Accra",
    address: "Main campus",
    description: "A university applying to use Paqad attendance workflows.",
  },
  representative: {
    ...defaultApplication.representative,
    fullName: "Paqad Super Admin",
    title: "Registrar",
    email: "admin@gctu.edu.gh",
    phone: "+233200000000",
    authorized: true,
  },
  scale: {
    estimatedUsers: 100,
    locations: 1,
    departments: 3,
    monthlyEvents: 12,
    useCases: ["Student class attendance"],
  },
  consent: true,
  privacyAcknowledged: true,
};

beforeEach(() => {
  const store = new Map<string, string>();
  vi.stubGlobal("localStorage", {
    getItem: (key: string) => store.get(key) ?? null,
    setItem: (key: string, value: string) => store.set(key, value),
    removeItem: (key: string) => store.delete(key),
    clear: () => store.clear(),
  });
});

describe("public application validation", () => {
  it("requires organization fields", () => {
    const result = applicationSchema.safeParse(defaultApplication);
    expect(result.success).toBe(false);
  });

  it("validates official representative authorization", () => {
    const result = applicationSchema.safeParse({
      ...validApplication,
      representative: { ...validApplication.representative, authorized: false },
    });
    expect(result.success).toBe(false);
  });

  it("rejects invalid email", () => {
    const result = applicationSchema.safeParse({
      ...validApplication,
      representative: { ...validApplication.representative, email: "bad" },
    });
    expect(result.success).toBe(false);
  });

  it("requires final consent confirmation", () => {
    const result = applicationSchema.safeParse({
      ...validApplication,
      consent: false,
    });
    expect(result.success).toBe(false);
  });
});

describe("mock application service", () => {
  it("generates submission references", () => {
    expect(generateReference(2026, 421)).toBe("PAQ-ORG-2026-00421");
  });

  it("persists submitted applications", async () => {
    const app = await submitApplication(validApplication);
    expect(app.status).toBe("SUBMITTED");
    expect(readApplications()).toHaveLength(1);
  });

  it("looks up status by reference and email", async () => {
    const app = await submitApplication(validApplication);
    await expect(
      lookupApplication(app.reference, "admin@gctu.edu.gh"),
    ).resolves.toMatchObject({
      reference: app.reference,
    });
  });

  it("stores more-information responses", async () => {
    const app = await submitApplication(validApplication);
    submitMoreInformation(
      app.reference,
      "Attached updated authorization letter.",
    );
    expect(readApplications()[0].moreInformationResponse).toContain(
      "authorization",
    );
  });
});

describe("invitation state rendering", () => {
  it("renders valid invitation text", () => {
    expect(
      invitationStateText(resolveInvitation("valid-gctu-owner").state),
    ).toBe("Invitation ready");
  });

  it("renders invalid invitation text", () => {
    expect(invitationStateText(resolveInvitation("unknown").state)).toBe(
      "Invalid invitation",
    );
  });
});
