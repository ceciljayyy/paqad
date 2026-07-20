import { ApplicationForm } from "@/components/application-form";
import { PublicLayout } from "@/components/public-layout";

export default function ApplyPage() {
  return (
    <PublicLayout>
      <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
        <h1 className="text-4xl font-semibold">Apply for Paqad</h1>
        <p className="mt-3 text-muted-foreground">
          Complete the frontend-only organization application. Drafts persist
          locally.
        </p>
        <div className="mt-8">
          <ApplicationForm />
        </div>
      </main>
    </PublicLayout>
  );
}
