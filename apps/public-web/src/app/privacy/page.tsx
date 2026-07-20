import { PublicLayout } from "@/components/public-layout";

export default function PrivacyPage() {
  return (
    <PublicLayout>
      <main className="mx-auto max-w-3xl px-4 py-16">
        <h1 className="text-4xl font-semibold">Privacy</h1>
        <p className="mt-4 leading-7 text-muted-foreground">
          Paqad uses application information only to demonstrate frontend
          organization review workflows in this mock portal.
        </p>
      </main>
    </PublicLayout>
  );
}
