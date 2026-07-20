"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/button";
import { PublicLayout } from "@/components/public-layout";
import { lookupApplication } from "@/lib/application-service";

export default function ApplicationStatusPage() {
  const router = useRouter();
  const [reference, setReference] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [unknown, setUnknown] = useState(false);

  async function lookup() {
    setLoading(true);
    setUnknown(false);
    try {
      await lookupApplication(reference, email);
      router.push(`/application-status/${reference}`);
    } catch {
      setUnknown(true);
      toast.error("Unknown application reference.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <PublicLayout>
      <main className="mx-auto max-w-xl px-4 py-16">
        <h1 className="text-4xl font-semibold">Check application status</h1>
        <div className="mt-8 grid gap-4 rounded-2xl border bg-white p-6 shadow-sm">
          <label className="grid gap-1 text-sm font-medium">
            Reference
            <input
              className="h-11 rounded-md border px-3"
              value={reference}
              onChange={(event) => setReference(event.target.value)}
            />
          </label>
          <label className="grid gap-1 text-sm font-medium">
            Representative email
            <input
              className="h-11 rounded-md border px-3"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
          </label>
          {unknown ? (
            <p className="text-sm text-[var(--danger-red)]">
              No local application matches that reference and email.
            </p>
          ) : null}
          <Button
            type="button"
            onClick={lookup}
            disabled={!reference || !email || loading}
          >
            {loading ? "Looking up..." : "Lookup"}
          </Button>
        </div>
      </main>
    </PublicLayout>
  );
}
