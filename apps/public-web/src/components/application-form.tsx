"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { Button } from "@/components/button";
import {
  defaultApplication,
  organizationTypes,
  type PublicApplication,
} from "@/lib/application-schema";
import { submitApplication } from "@/lib/application-service";
import { useApplicationStore } from "@/stores/application-store";

const useCases = [
  "Student class attendance",
  "Staff daily attendance",
  "Employee shift attendance",
  "Church service attendance",
  "Department meetings",
  "Staff meetings",
  "Training sessions",
  "Event attendance",
  "Volunteer attendance",
  "Other",
];

export function ApplicationForm() {
  const router = useRouter();
  const { data, step, setStep, setData, setSubmittedReference } =
    useApplicationStore();
  const [submitting, setSubmitting] = useState(false);
  const form = useForm<PublicApplication>({ defaultValues: data });
  const watched = form.watch();

  useEffect(() => {
    setData(watched);
  }, [watched, setData]);

  async function finalSubmit() {
    setSubmitting(true);
    try {
      const app = await submitApplication(watched);
      setSubmittedReference(app.reference);
      toast.success("Application submitted.");
      router.push("/apply/submitted");
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Submission failed.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="rounded-2xl border border-border bg-white p-5 shadow-sm">
      <div className="mb-6 flex flex-wrap gap-2">
        {[
          "Organization",
          "Representative",
          "Scale",
          "Infrastructure",
          "Branding",
          "Review",
        ].map((label, index) => (
          <button
            key={label}
            type="button"
            onClick={() => setStep(index)}
            className={`rounded-full px-3 py-1.5 text-sm font-medium ${step === index ? "bg-primary text-white" : "bg-muted"}`}
          >
            {index + 1}. {label}
          </button>
        ))}
      </div>
      <form className="grid gap-4" onSubmit={(event) => event.preventDefault()}>
        {step === 0 && <OrganizationStep register={form.register} />}
        {step === 1 && <RepresentativeStep register={form.register} />}
        {step === 2 && <ScaleStep register={form.register} />}
        {step === 3 && <InfrastructureStep register={form.register} />}
        {step === 4 && <FilesStep data={watched} setData={setData} />}
        {step === 5 && (
          <ReviewStep
            data={watched}
            register={form.register}
            onEdit={setStep}
          />
        )}
        <div className="mt-4 flex justify-between">
          <Button
            type="button"
            variant="outline"
            disabled={step === 0}
            onClick={() => setStep(Math.max(0, step - 1))}
          >
            Back
          </Button>
          {step < 5 ? (
            <Button type="button" onClick={() => setStep(step + 1)}>
              Continue
            </Button>
          ) : (
            <Button type="button" onClick={finalSubmit} disabled={submitting}>
              {submitting ? "Submitting..." : "Submit application"}
            </Button>
          )}
        </div>
      </form>
    </div>
  );
}

type Register = ReturnType<typeof useForm<PublicApplication>>["register"];

function OrganizationStep({ register }: { register: Register }) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <Input label="Organization name" {...register("organization.name")} />
      <label className="grid gap-1 text-sm font-medium">
        Organization type
        <select
          className="h-11 rounded-md border px-3"
          {...register("organization.type")}
        >
          {organizationTypes.map((type) => (
            <option key={type}>{type}</option>
          ))}
        </select>
      </label>
      <Input label="Official website" {...register("organization.website")} />
      <Input
        label="Official email domain"
        {...register("organization.emailDomain")}
      />
      <Input label="Country" {...register("organization.country")} />
      <Input label="Region/state" {...register("organization.region")} />
      <Input label="City" {...register("organization.city")} />
      <Input label="Physical address" {...register("organization.address")} />
      <Input
        label="Year established (optional)"
        {...register("organization.yearEstablished")}
      />
      <Input
        label="Registration number (optional)"
        {...register("organization.registrationNumber")}
      />
      <label className="grid gap-1 text-sm font-medium md:col-span-2">
        Organization description
        <textarea
          className="min-h-28 rounded-md border px-3 py-2"
          {...register("organization.description")}
        />
      </label>
    </div>
  );
}

function RepresentativeStep({ register }: { register: Register }) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <Input label="Full name" {...register("representative.fullName")} />
      <Input
        label="Position/title"
        list="positions"
        {...register("representative.title")}
      />
      <datalist id="positions">
        <option>Dean</option>
        <option>Registrar</option>
        <option>Head Pastor</option>
        <option>HR Director</option>
        <option>Operations Manager</option>
        <option>Branch Manager</option>
        <option>Company Director</option>
        <option>IT Administrator</option>
      </datalist>
      <Input label="Official email" {...register("representative.email")} />
      <Input label="Phone number" {...register("representative.phone")} />
      <Input
        label="Alternative phone (optional)"
        {...register("representative.alternativePhone")}
      />
      <label className="grid gap-1 text-sm font-medium">
        Preferred contact method
        <select
          className="h-11 rounded-md border px-3"
          {...register("representative.preferredContact")}
        >
          <option>Email</option>
          <option>Phone</option>
          <option>WhatsApp</option>
        </select>
      </label>
      <label className="flex gap-3 rounded-lg border p-3 text-sm md:col-span-2">
        <input type="checkbox" {...register("representative.authorized")} /> I
        confirm I am authorized to apply for this organization.
      </label>
    </div>
  );
}

function ScaleStep({ register }: { register: Register }) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <Input
        label="Estimated number of users"
        type="number"
        {...register("scale.estimatedUsers", { valueAsNumber: true })}
      />
      <Input
        label="Campuses, branches or offices"
        type="number"
        {...register("scale.locations", { valueAsNumber: true })}
      />
      <Input
        label="Number of departments"
        type="number"
        {...register("scale.departments", { valueAsNumber: true })}
      />
      <Input
        label="Expected monthly events"
        type="number"
        {...register("scale.monthlyEvents", { valueAsNumber: true })}
      />
      <fieldset className="grid gap-2 rounded-lg border p-4 md:col-span-2">
        <legend className="px-1 text-sm font-semibold">
          Primary attendance use cases
        </legend>
        {useCases.map((item) => (
          <label key={item} className="flex gap-2 text-sm">
            <input
              type="checkbox"
              value={item}
              {...register("scale.useCases")}
            />{" "}
            {item}
          </label>
        ))}
      </fieldset>
    </div>
  );
}

function InfrastructureStep({ register }: { register: Register }) {
  const fields = [
    ["officialEmails", "Official email addresses"],
    ["officialIds", "Member/student/staff IDs"],
    ["roomLists", "Building or room lists"],
    ["floorPlans", "Floor plans"],
    ["roomLevelAttendance", "Room-level attendance"],
    ["multipleLocations", "Multiple branches or campuses"],
  ] as const;
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {fields.map(([key, label]) => (
        <label key={key} className="flex gap-3 rounded-lg border p-3 text-sm">
          <input type="checkbox" {...register(`infrastructure.${key}`)} />{" "}
          {label}
        </label>
      ))}
      <Input
        label="Approximate number of administrators"
        type="number"
        {...register("infrastructure.administrators", { valueAsNumber: true })}
      />
    </div>
  );
}

function FilesStep({
  data,
  setData,
}: {
  data: PublicApplication;
  setData: (data: PublicApplication) => void;
}) {
  const labels = [
    "Organization logo",
    "Registration certificate",
    "Authorization letter",
    "Additional supporting document",
  ];
  function addFile(label: string, file: File) {
    if (file.size > 5_000_000) {
      toast.error("Use files under 5MB for this local preview.");
      return;
    }
    setData({
      ...data,
      files: [
        ...data.files,
        {
          id: crypto.randomUUID(),
          label,
          name: file.name,
          size: file.size,
          type: file.type,
          progress: 100,
        },
      ],
    });
  }
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {labels.map((label) => (
        <div key={label} className="rounded-xl border border-dashed p-5">
          <p className="font-semibold">{label}</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Local frontend preview only. No secure upload is performed.
          </p>
          <input
            className="mt-4 text-sm"
            type="file"
            onChange={(event) => {
              const file = event.target.files?.[0];
              if (file) addFile(label, file);
            }}
          />
          {data.files
            .filter((file) => file.label === label)
            .map((file) => (
              <div
                key={file.id}
                className="mt-3 rounded-md bg-muted p-3 text-sm"
              >
                <div className="flex justify-between gap-2">
                  <span>{file.name}</span>
                  <button
                    type="button"
                    onClick={() =>
                      setData({
                        ...data,
                        files: data.files.filter((item) => item.id !== file.id),
                      })
                    }
                  >
                    Remove
                  </button>
                </div>
                <div className="mt-2 h-2 rounded bg-white">
                  <div
                    className="h-2 rounded bg-primary"
                    style={{ width: `${file.progress}%` }}
                  />
                </div>
              </div>
            ))}
        </div>
      ))}
    </div>
  );
}

function ReviewStep({
  data,
  register,
  onEdit,
}: {
  data: PublicApplication;
  register: Register;
  onEdit: (step: number) => void;
}) {
  return (
    <div className="grid gap-4">
      <ReviewCard
        title="Organization summary"
        onEdit={() => onEdit(0)}
        lines={[
          data.organization.name,
          data.organization.type,
          data.organization.emailDomain,
        ]}
      />
      <ReviewCard
        title="Representative details"
        onEdit={() => onEdit(1)}
        lines={[
          data.representative.fullName,
          data.representative.title,
          data.representative.email,
        ]}
      />
      <ReviewCard
        title="Scale"
        onEdit={() => onEdit(2)}
        lines={[
          `${data.scale.estimatedUsers} users`,
          `${data.scale.monthlyEvents} monthly events`,
          data.scale.useCases.join(", "),
        ]}
      />
      <ReviewCard
        title="Infrastructure"
        onEdit={() => onEdit(3)}
        lines={[
          `${data.infrastructure.administrators} administrators`,
          data.infrastructure.multipleLocations
            ? "Multiple locations"
            : "Single location",
        ]}
      />
      <ReviewCard
        title="Uploaded-file names"
        onEdit={() => onEdit(4)}
        lines={data.files.map((file) => file.name)}
      />
      <label className="flex gap-3 rounded-lg border p-3 text-sm">
        <input type="checkbox" {...register("consent")} /> I consent to Paqad
        reviewing this application.
      </label>
      <label className="flex gap-3 rounded-lg border p-3 text-sm">
        <input type="checkbox" {...register("privacyAcknowledged")} /> I
        acknowledge the privacy notice.
      </label>
    </div>
  );
}

function ReviewCard({
  title,
  lines,
  onEdit,
}: {
  title: string;
  lines: string[];
  onEdit: () => void;
}) {
  return (
    <section className="rounded-xl border p-4">
      <div className="flex justify-between">
        <h2 className="font-semibold">{title}</h2>
        <button
          type="button"
          className="text-sm font-semibold text-primary"
          onClick={onEdit}
        >
          Edit
        </button>
      </div>
      <ul className="mt-2 text-sm text-muted-foreground">
        {lines.filter(Boolean).map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
    </section>
  );
}

function Input(
  props: React.InputHTMLAttributes<HTMLInputElement> & { label: string },
) {
  const { label, ...rest } = props;
  return (
    <label className="grid gap-1 text-sm font-medium">
      {label}
      <input className="h-11 rounded-md border px-3" {...rest} />
    </label>
  );
}
