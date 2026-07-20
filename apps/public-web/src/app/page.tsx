import Link from "next/link";
import {
  Building2,
  CheckCircle2,
  LockKeyhole,
  MapPin,
  ShieldCheck,
  Users,
} from "lucide-react";

import { Button } from "@/components/button";
import { PublicLayout } from "@/components/public-layout";

const orgTypes = [
  "Universities",
  "Schools",
  "Churches",
  "Banks",
  "Corporate enterprises",
  "NGOs",
  "Training institutions",
];
const capabilities = [
  "Organization management",
  "Geofenced attendance",
  "Role-based administration",
  "Event scheduling",
  "Reports",
  "Audit logs",
];

export default function HomePage() {
  return (
    <PublicLayout>
      <main>
        <section className="relative overflow-hidden bg-[radial-gradient(circle_at_75%_20%,rgba(25,211,243,0.24),transparent_30%),linear-gradient(180deg,#f8fbff,#ffffff)]">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-[1fr_0.9fr] lg:items-center">
            <div>
              <h1 className="text-4xl font-semibold tracking-tight sm:text-6xl">
                Attendance infrastructure for trusted organizations.
              </h1>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-muted-foreground">
                Paqad helps universities, churches, banks, enterprises and NGOs
                request access, configure attendance rules and track verified
                presence.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild>
                  <Link href="/apply">Apply for Paqad</Link>
                </Button>
                <Button asChild variant="outline">
                  <Link href="/how-it-works">See how it works</Link>
                </Button>
              </div>
            </div>
            <div className="rounded-3xl border border-border bg-white p-5 shadow-2xl">
              <div className="rounded-2xl bg-[var(--deep-navy)] p-5 text-white">
                <p className="text-sm text-white/70">
                  Product interface preview
                </p>
                <div className="mt-5 grid gap-3">
                  {[
                    "Application review",
                    "Setup wizard",
                    "Attendance dashboard",
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-center justify-between rounded-xl bg-white/10 p-4"
                    >
                      <span>{item}</span>
                      <CheckCircle2 className="h-5 w-5 text-[var(--paqad-cyan)]" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
        <Section title="Organization types" id="solutions">
          <CardGrid items={orgTypes} icon={Building2} />
        </Section>
        <Section title="How it works">
          <CardGrid
            items={[
              "Apply",
              "Paqad reviews",
              "Configure organization",
              "Invite users",
              "Create events",
              "Track attendance",
            ]}
            icon={MapPin}
          />
        </Section>
        <Section title="Core capabilities">
          <CardGrid items={capabilities} icon={Users} />
        </Section>
        <Section title="Security and privacy">
          <CardGrid
            items={[
              "Tenant isolation",
              "Permission controls",
              "Auditability",
              "Location used only when required",
            ]}
            icon={ShieldCheck}
          />
        </Section>
        <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6">
          <div className="rounded-3xl bg-[var(--deep-navy)] p-8 text-white sm:p-12">
            <LockKeyhole className="h-8 w-8 text-[var(--paqad-cyan)]" />
            <h2 className="mt-4 text-3xl font-semibold">
              Ready to start your organization request?
            </h2>
            <Button asChild className="mt-6">
              <Link href="/apply">Apply for Paqad</Link>
            </Button>
          </div>
        </section>
      </main>
    </PublicLayout>
  );
}

function Section({
  title,
  id,
  children,
}: {
  title: string;
  id?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
      <h2 className="text-3xl font-semibold">{title}</h2>
      <div className="mt-6">{children}</div>
    </section>
  );
}

function CardGrid({
  items,
  icon: Icon,
}: {
  items: string[];
  icon: typeof Building2;
}) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <div
          key={item}
          className="rounded-2xl border border-border bg-white p-5 shadow-sm"
        >
          <Icon className="h-6 w-6 text-primary" />
          <p className="mt-4 font-semibold">{item}</p>
        </div>
      ))}
    </div>
  );
}
