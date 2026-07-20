"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

import { mockCurrentUser, mockOrganization } from "@/data/mock";
import type { Organization, User, UserRole } from "@/types";

interface SessionState {
  organization: Organization;
  currentUser: User;
  setOrganization: (organization: Organization) => void;
  setCurrentUser: (user: User) => void;
  switchRole: (role: UserRole) => void;
}

export const useSessionStore = create<SessionState>()(
  persist(
    (set) => ({
      organization: mockOrganization,
      currentUser: mockCurrentUser,
      setOrganization: (organization) => set({ organization }),
      setCurrentUser: (currentUser) => set({ currentUser }),
      switchRole: (role) =>
        set((state) => ({
          currentUser: {
            ...state.currentUser,
            role,
          },
        })),
    }),
    { name: "paqad-session" },
  ),
);
