import { PlaceholderPage } from "@/components/layout/placeholder-page";
import { primaryNavRoutes } from "@/lib/constants/routes";

export default function InsightsPage() {
  return <PlaceholderPage route={primaryNavRoutes.find((route) => route.href === "/insights")!} />;
}
