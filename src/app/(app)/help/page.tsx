import { PlaceholderPage } from "@/components/layout/placeholder-page";
import { secondaryNavRoutes } from "@/lib/constants/routes";

export default function HelpPage() {
  return <PlaceholderPage route={secondaryNavRoutes.find((route) => route.href === "/help")!} />;
}
