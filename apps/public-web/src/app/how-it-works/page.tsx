import { PublicLayout } from "@/components/public-layout";

const steps = [
  "Organization submits application",
  "Paqad reviews official details",
  "Organization is approved",
  "Organization Owner receives invitation",
  "Owner completes setup wizard",
  "Administrators invite users",
  "Venues and events are created",
  "Members begin checking in",
];

export default function HowItWorksPage() {
  return (
    <PublicLayout>
      <main className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
        <h1 className="text-4xl font-semibold">How Paqad onboarding works</h1>
        <p className="mt-4 text-lg leading-8 text-muted-foreground">
          The organization lifecycle keeps public application, approval, setup
          and user invitation distinct.
        </p>
        <ol className="mt-10 space-y-4">
          {steps.map((step, index) => (
            <li
              key={step}
              className="flex gap-4 rounded-2xl border border-border bg-white p-5 shadow-sm"
            >
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-primary font-semibold text-white">
                {index + 1}
              </span>
              <div>
                <h2 className="font-semibold">{step}</h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Examples include universities, churches, banks, corporate
                  offices and NGOs.
                </p>
              </div>
            </li>
          ))}
        </ol>
      </main>
    </PublicLayout>
  );
}
