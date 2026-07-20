import Link from "next/link";
import { format } from "date-fns";

import { Button } from "@/components/button";
import { PaqadLogo } from "@/components/logo";
import { PublicLayout } from "@/components/public-layout";
import {
  invitationStateText,
  resolveInvitation,
} from "@/lib/application-service";

const adminOnboardingUrl =
  process.env.NEXT_PUBLIC_ORG_ADMIN_URL ??
  "http://127.0.0.1:3000/onboarding/organization";

export default async function InvitationPage({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token } = await params;
  const invitation = resolveInvitation(token);
  return (
    <PublicLayout>
      <main className="mx-auto max-w-2xl px-4 py-16">
        <section className="rounded-2xl border bg-white p-8 text-center shadow-sm">
          <PaqadLogo width={150} />
          <h1 className="mt-8 text-3xl font-semibold">
            {invitationStateText(invitation.state)}
          </h1>
          {invitation.state === "valid" ? (
            <div className="mt-5 space-y-2 text-sm text-muted-foreground">
              <p>
                Organization:{" "}
                <strong className="text-foreground">
                  {invitation.organizationName}
                </strong>
              </p>
              <p>
                Invited owner:{" "}
                <strong className="text-foreground">
                  {invitation.ownerName}
                </strong>
              </p>
              <p>
                Assigned role:{" "}
                <strong className="text-foreground">Organization Owner</strong>
              </p>
              <p>Expiry: {format(new Date(invitation.expiry!), "PPP")}</p>
              <Button asChild className="mt-6">
                <Link href={adminOnboardingUrl}>
                  Continue to organization setup
                </Link>
              </Button>
            </div>
          ) : (
            <p className="mt-4 text-muted-foreground">
              This invitation cannot be used. Request a fresh owner invitation
              from Paqad support.
            </p>
          )}
        </section>
      </main>
    </PublicLayout>
  );
}
