import {
  mockCurrentUser,
  mockDepartments,
  mockOrganization,
} from "@/data/mock";
import { mockDelay } from "@/lib/mock-api/delay";
import { maybeMockError } from "@/lib/mock-api/errors";

export async function getMockSession() {
  await mockDelay();
  maybeMockError();

  return {
    organization: mockOrganization,
    currentUser: mockCurrentUser,
    departments: mockDepartments,
  };
}
