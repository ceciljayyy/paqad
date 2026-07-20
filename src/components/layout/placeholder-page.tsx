import { ArrowRight } from "lucide-react";

import { EmptyState } from "@/components/feedback/states";
import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";
import type { AppRoute } from "@/lib/constants/routes";

export function PlaceholderPage({ route }: { route: AppRoute }) {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-6">
      <PageHeader
        title={route.label}
        description={route.description}
        breadcrumbs={[
          { label: "Paqad", href: "/dashboard" },
          { label: route.label },
        ]}
        actions={
          <Button type="button" variant="outline">
            View roadmap
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        }
      />
      <EmptyState
        title={route.emptyTitle ?? `${route.label} is ready`}
        description={
          route.emptyDescription ??
          "This page is wired into the authenticated shell and ready for feature implementation."
        }
        action={<Button type="button">Add mock data</Button>}
        className="bg-white/80 shadow-sm backdrop-blur"
      />
    </div>
  );
}
