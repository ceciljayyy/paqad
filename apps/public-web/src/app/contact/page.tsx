import { PublicLayout } from "@/components/public-layout";

export default function ContactPage() {
  return (
    <PublicLayout>
      <main className="mx-auto max-w-3xl px-4 py-16">
        <h1 className="text-4xl font-semibold">Contact</h1>
        <p className="mt-4 leading-7 text-muted-foreground">
          Contact placeholder: hello@paqad.local. This public portal is
          frontend-only.
        </p>
      </main>
    </PublicLayout>
  );
}
