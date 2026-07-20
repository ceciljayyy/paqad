import Image from "next/image";

import { Button } from "@/components/ui/button";
import { mockCurrentUser, mockDepartments, mockOrganization } from "@/data/mock";
import { appRoutes } from "@/lib/constants/routes";
import { hasPermission } from "@/lib/permissions/config";

export default function Home() {
  const visibleRoutes = appRoutes.filter((route) =>
    hasPermission(mockCurrentUser.role, route.permission),
  );

  return (
    <main className="min-h-screen bg-background text-foreground">
      <section className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-6 py-10">
        <header className="flex flex-col gap-5 border-b border-border pb-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <Image
              src="/brand/paqad-logo.png"
              alt="Paqad logo"
              width={56}
              height={56}
              priority
              className="h-14 w-14 rounded-md object-contain"
            />
            <div>
              <h1 className="text-2xl font-semibold">Paqad Foundation</h1>
              <p className="text-sm text-muted-foreground">
                {mockOrganization.name} ·{" "}
                {mockOrganization.type.replace("_", " ")}
              </p>
            </div>
          </div>
          <Button>Admin Workspace</Button>
        </header>

        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-md border border-border bg-card p-5 text-card-foreground">
            <p className="text-sm text-muted-foreground">Current user</p>
            <p className="mt-2 text-lg font-semibold">{mockCurrentUser.name}</p>
            <p className="text-sm text-muted-foreground">{mockCurrentUser.role}</p>
          </div>
          <div className="rounded-md border border-border bg-card p-5 text-card-foreground">
            <p className="text-sm text-muted-foreground">Primary department</p>
            <p className="mt-2 text-lg font-semibold">{mockDepartments[0].name}</p>
            <p className="text-sm text-muted-foreground">Mock organization data</p>
          </div>
          <div className="rounded-md border border-border bg-card p-5 text-card-foreground">
            <p className="text-sm text-muted-foreground">Frontend status</p>
            <p className="mt-2 text-lg font-semibold">Providers configured</p>
            <p className="text-sm text-muted-foreground">
              Query, theme, toast and local state
            </p>
          </div>
        </div>

        <section>
          <h2 className="text-base font-semibold">Role-based routes</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {visibleRoutes.map((route) => (
              <div
                key={route.href}
                className="rounded-md border border-border bg-card px-4 py-3 text-sm"
              >
                <p className="font-medium">{route.label}</p>
                <p className="text-muted-foreground">{route.href}</p>
              </div>
            ))}
          </div>
        </section>
      </section>
    </main>
  );
}
