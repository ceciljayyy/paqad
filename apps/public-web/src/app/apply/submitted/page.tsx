"use client";

import Link from "next/link";
import { format } from "date-fns";
import { Copy, Download } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/button";
import { PublicLayout } from "@/components/public-layout";
import { readApplications } from "@/lib/application-service";

export default function SubmittedPage() {
  const application =
    typeof window !== "undefined" ? readApplications()[0] : undefined;
  return (
    <PublicLayout>
      <main className="mx-auto max-w-3xl px-4 py-16">
        <div className="rounded-2xl border bg-white p-8 shadow-sm">
          <h1 className="text-3xl font-semibold">Application submitted</h1>
          {application ? (
            <div className="mt-5 space-y-2 text-sm">
              <p>
                Reference: <strong>{application.reference}</strong>
              </p>
              <p>Organization: {application.data.organization.name}</p>
              <p>Status: {application.status}</p>
              <p>
                Submission date:{" "}
                {format(new Date(application.submittedAt), "PPP p")}
              </p>
              <div className="mt-6 rounded-lg bg-muted p-4">
                <h2 className="font-semibold">Next steps</h2>
                <p className="mt-1 text-muted-foreground">
                  Paqad reviews official details. Do not assume approval until
                  the status changes.
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-2">
                <Button
                  type="button"
                  onClick={() => {
                    void navigator.clipboard?.writeText(application.reference);
                    toast.success("Reference copied.");
                  }}
                >
                  <Copy className="h-4 w-4" />
                  Copy reference
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => toast.info("Mock summary download started.")}
                >
                  <Download className="h-4 w-4" />
                  Download summary
                </Button>
                <Button asChild variant="outline">
                  <Link href="/application-status">Check status</Link>
                </Button>
              </div>
            </div>
          ) : (
            <p className="mt-4 text-muted-foreground">
              No submitted local application found.
            </p>
          )}
        </div>
      </main>
    </PublicLayout>
  );
}
