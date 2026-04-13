import { flatNavItems } from "@/config/navigation";

/**
 * Resolves the contextual page title for the protected shell top app bar.
 * Uses longest-prefix match against configured nav items, then dynamic routes.
 */
export function getProtectedPageTitle(pathname: string): string {
  const normalized = pathname.replace(/\/$/, "") || "/";
  const items = flatNavItems().sort((a, b) => b.href.length - a.href.length);

  for (const item of items) {
    const href = item.href.replace(/\/$/, "") || "/";
    if (normalized === href || normalized.startsWith(`${href}/`)) {
      return item.label;
    }
  }

  if (normalized.startsWith("/requests/")) {
    return "Request";
  }
  if (
    normalized.startsWith("/family-vault/") &&
    normalized !== "/family-vault"
  ) {
    return "Family profile";
  }
  if (normalized.startsWith("/provider-upload/")) {
    return "Provider upload";
  }
  if (normalized.startsWith("/admin")) {
    return "Admin";
  }

  return "P-P NEXUS";
}
