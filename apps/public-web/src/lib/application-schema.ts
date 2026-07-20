import { z } from "zod";

export const organizationTypes = [
  "University",
  "School",
  "Church",
  "Bank",
  "Corporate enterprise",
  "NGO",
  "Training institution",
] as const;

export const applicationSchema = z.object({
  organization: z.object({
    name: z.string().min(2, "Organization name is required."),
    type: z.enum(organizationTypes),
    website: z.string().url("Use a valid website URL."),
    emailDomain: z
      .string()
      .regex(/^[a-z0-9.-]+\.[a-z]{2,}$/i, "Use a valid official domain."),
    country: z.string().min(2, "Country is required."),
    region: z.string().min(2, "Region/state is required."),
    city: z.string().min(2, "City is required."),
    address: z.string().min(5, "Physical address is required."),
    description: z
      .string()
      .min(20, "Description must be at least 20 characters."),
    yearEstablished: z.string().optional(),
    registrationNumber: z.string().optional(),
  }),
  representative: z.object({
    fullName: z.string().min(2, "Representative name is required."),
    title: z.string().min(2, "Position/title is required."),
    email: z.string().email("Use a valid official email."),
    phone: z.string().min(7, "Phone number is required."),
    alternativePhone: z.string().optional(),
    preferredContact: z.enum(["Email", "Phone", "WhatsApp"]),
    authorized: z
      .boolean()
      .refine(Boolean, "Authorization confirmation is required."),
  }),
  scale: z.object({
    estimatedUsers: z.number().min(1),
    locations: z.number().min(1),
    departments: z.number().min(1),
    monthlyEvents: z.number().min(1),
    useCases: z.array(z.string()).min(1, "Select at least one use case."),
  }),
  infrastructure: z.object({
    officialEmails: z.boolean(),
    officialIds: z.boolean(),
    roomLists: z.boolean(),
    floorPlans: z.boolean(),
    roomLevelAttendance: z.boolean(),
    multipleLocations: z.boolean(),
    administrators: z.number().min(1),
  }),
  files: z.array(
    z.object({
      id: z.string(),
      label: z.string(),
      name: z.string(),
      size: z.number(),
      type: z.string(),
      progress: z.number(),
    }),
  ),
  consent: z.boolean().refine(Boolean, "Consent is required."),
  privacyAcknowledged: z
    .boolean()
    .refine(Boolean, "Privacy acknowledgement is required."),
});

export type PublicApplication = z.infer<typeof applicationSchema>;

export const defaultApplication: PublicApplication = {
  organization: {
    name: "",
    type: "University",
    website: "",
    emailDomain: "",
    country: "",
    region: "",
    city: "",
    address: "",
    description: "",
    yearEstablished: "",
    registrationNumber: "",
  },
  representative: {
    fullName: "",
    title: "",
    email: "",
    phone: "",
    alternativePhone: "",
    preferredContact: "Email",
    authorized: false,
  },
  scale: {
    estimatedUsers: 100,
    locations: 1,
    departments: 1,
    monthlyEvents: 10,
    useCases: [],
  },
  infrastructure: {
    officialEmails: true,
    officialIds: true,
    roomLists: false,
    floorPlans: false,
    roomLevelAttendance: false,
    multipleLocations: false,
    administrators: 2,
  },
  files: [],
  consent: false,
  privacyAcknowledged: false,
};

export function generateReference(year = new Date().getFullYear(), seed = 421) {
  return `PAQ-ORG-${year}-${String(seed).padStart(5, "0")}`;
}
