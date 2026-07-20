import { PlaceholderPage } from "@/components/layout/placeholder-page";
import { primaryNavRoutes } from "@/lib/constants/routes";

export default function LocationsPage() {
  return <PlaceholderPage route={primaryNavRoutes.find((route) => route.href === "/locations")!} />;
}
