import { PlaceholderPage } from "@/components/layout/placeholder-page";
import { primaryNavRoutes } from "@/lib/constants/routes";

export default function UsersPage() {
  return <PlaceholderPage route={primaryNavRoutes.find((route) => route.href === "/users")!} />;
}
