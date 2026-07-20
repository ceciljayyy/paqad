"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

import {
  defaultApplication,
  type PublicApplication,
} from "@/lib/application-schema";

interface ApplicationStore {
  data: PublicApplication;
  step: number;
  submittedReference?: string;
  setStep: (step: number) => void;
  update: (data: Partial<PublicApplication>) => void;
  setData: (data: PublicApplication) => void;
  setSubmittedReference: (reference: string) => void;
  reset: () => void;
}

export const useApplicationStore = create<ApplicationStore>()(
  persist(
    (set) => ({
      data: defaultApplication,
      step: 0,
      setStep: (step) => set({ step }),
      update: (data) =>
        set((state) => ({
          data: { ...state.data, ...data },
        })),
      setData: (data) => set({ data }),
      setSubmittedReference: (submittedReference) =>
        set({ submittedReference }),
      reset: () => set({ data: defaultApplication, step: 0 }),
    }),
    { name: "paqad-public-application-draft" },
  ),
);
