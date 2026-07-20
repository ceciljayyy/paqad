"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { format } from "date-fns";
import { useMemo, useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/button";
import { PublicLayout } from "@/components/public-layout";
import {
  readApplications,
  submitMoreInformation,
  timelineFor,
  type StoredApplication,
} from "@/lib/application-service";

export default function ApplicationStatusDetailPage() {
  const params = useParams<{ reference: string }>();
  const [response, setResponse] = useState("");
  const [applicationsVersion, setApplicationsVersion] = useState(0);
  const application = useMemo(
    () =>
      readApplications().find((item) => item.reference === params.reference),
    [params.reference, applicationsVersion],
  );

  if (!application) {
    return (
      <PublicLayout>
        <main className="mx-auto max-w-3xl px-4 py-16">
          <h1 className="text-3xl font-semibold">Application not found</h1>
          <Button asChild className="mt-6">
            <Link href="/application-status">Search again</Link>
          </Button>
        </main>
      </PublicLayout>
    );
  }

  return (
    <PublicLayout>
      <main className="mx-auto max-w-5xl px-4 py-12">
        <h1 className="text-4xl font-semibold">
          {application.data.organization.name}
        </h1>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <Info label="Reference" value={application.reference} />
          <Info label="Status" value={application.status} />
          <Info
            label="Submission date"
            value={format(new Date(application.submittedAt), "PPP p")}
          />
          <Info
            label="Last update"
            value={format(new Date(application.lastUpdate), "PPP p")}
          />
          <Info
            label="Assigned review team"
            value="Paqad organization review team"
          />
        </div>
        <StatusSpecific
          application={application}
          response={response}
          setResponse={setResponse}
          onRespond={() => {
            submitMoreInformation(application.reference, response);
            setApplicationsVersion((value) => value + 1);
            toast.success("Mock response submitted.");
          }}
        />
        <section className="mt-8 rounded-2xl border bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold">Application timeline</h2>
          <ol className="mt-5 space-y-3">
            {timelineFor(application.status, application.submittedAt).map(
              (item) => (
                <li key={item.label} className="flex gap-3 text-sm">
                  <span
                    className={`mt-1 h-3 w-3 rounded-full ${item.complete ? "bg-primary" : "bg-muted"}`}
                  />
                  <span>
                    <strong>{item.label}</strong>
                    <span className="block text-muted-foreground">
                      {format(new Date(item.date), "PPP")}
                    </span>
                  </span>
                </li>
              ),
            )}
          </ol>
        </section>
      </main>
    </PublicLayout>
  );
}

function StatusSpecific({
  application,
  response,
  setResponse,
  onRespond,
}: {
  application: StoredApplication;
  response: string;
  setResponse: (value: string) => void;
  onRespond: () => void;
}) {
  const copy = {
    SUBMITTED: "Your request has been received.",
    UNDER_REVIEW: "Paqad is reviewing your official information.",
    APPROVED:
      "Your organization has been approved. An Organization Owner invitation will be sent.",
    REJECTED:
      "We could not approve this application at this time. Reason: official details could not be confirmed.",
    CANCELLED: "This request was cancelled.",
    MORE_INFORMATION_REQUIRED:
      "Paqad needs additional information before review can continue.",
  }[application.status];
  return (
    <section className="mt-8 rounded-2xl border bg-white p-6 shadow-sm">
      <h2 className="text-xl font-semibold">
        {application.status.replaceAll("_", " ")}
      </h2>
      <p className="mt-2 text-muted-foreground">{copy}</p>
      {application.status === "MORE_INFORMATION_REQUIRED" ? (
        <div className="mt-4 grid gap-3">
          <p className="text-sm font-medium">
            Requested information: upload proof of representative authority and
            clarify official domain ownership.
          </p>
          <textarea
            className="min-h-28 rounded-md border px-3 py-2"
            value={response}
            onChange={(event) => setResponse(event.target.value)}
          />
          <input type="file" className="text-sm" />
          <Button type="button" onClick={onRespond}>
            Submit mock response
          </Button>
        </div>
      ) : null}
      {application.status === "APPROVED" ? (
        <Button asChild className="mt-4">
          <Link href="/invitation/valid-gctu-owner">
            Continue to invitation
          </Link>
        </Button>
      ) : null}
      {application.status === "REJECTED" ? (
        <Button asChild className="mt-4" variant="outline">
          <Link href="/contact">Contact support</Link>
        </Button>
      ) : null}
    </section>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border bg-white p-4">
      <p className="text-sm text-muted-foreground">{label}</p>
      <p className="mt-1 font-semibold">{value}</p>
    </div>
  );
}
