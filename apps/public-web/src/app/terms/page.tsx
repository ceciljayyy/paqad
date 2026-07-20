import { PublicLayout } from "@/components/public-layout";

export default function TermsPage() {
  return (
    <PublicLayout>
      <main className="mx-auto max-w-3xl px-4 py-16">
        <h1 className="text-4xl font-semibold">Terms</h1>
        <p className="mt-4 leading-7 text-muted-foreground">
          This demo does not create real organizations, upload real documents or
          verify identity.
        </p>
      </main>
    </PublicLayout>
  );
}
