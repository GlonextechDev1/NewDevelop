import {
  Archive,
  FileText,
  Heart,
  HelpCircle,
  LayoutDashboard,
  type LucideIcon,
  Pill,
  Send,
  Settings,
  Share2,
  Shield,
  Upload,
  Users,
} from "lucide-react";

import { ROUTES } from "@/config/routes";

export interface NavItem {
  /** Display text shown next to the icon in the sidebar. */
  label: string;
  /** Route path — must reference a key from `ROUTES` in `routes.ts`. */
  href: string;
  /** Lucide icon rendered to the left of the label. */
  icon: LucideIcon;
  /** Optional badge text (e.g. count, "New"). Rendered as a pill to the right of the label. */
  badge?: string;
  /** Hide from the sidebar without removing from config. Useful for feature flags. */
  hidden?: boolean;
}

export interface NavGroup {
  /** Displayed as an uppercase section header in the sidebar. */
  label: string;
  /** Nav items rendered under this group. */
  items: NavItem[];
}

/**
 * Config-driven sidebar navigation. The protected layout reads this
 * array to render grouped, icon-labelled links.
 *
 * **Adding a new page:**
 * 1. Add the route to `ROUTES` in `routes.ts`
 * 2. Add a `NavItem` to the appropriate group below
 *
 * ```ts
 * { label: "Billing", href: ROUTES.billing, icon: CreditCard }
 * ```
 *
 * **Adding a new group:**
 * ```ts
 * { label: "Finance", items: [
 *     { label: "Billing", href: ROUTES.billing, icon: CreditCard },
 * ]}
 * ```
 *
 * **Badges** — show a count or status pill beside a link:
 * ```ts
 * { label: "Requests", href: ROUTES.requests, icon: Send, badge: "3" }
 * ```
 *
 * **Hiding items** — toggle visibility without removing config:
 * ```ts
 * { label: "Beta Feature", href: ROUTES.beta, icon: Beaker, hidden: true }
 * ```
 *
 * **Dynamic nav (future):** Replace or augment this array at runtime
 * using data from an API — the layout consumes whatever `NAVIGATION`
 * exports, so swapping the source is a single-point change.
 */
export const NAVIGATION: NavGroup[] = [
  {
    label: "Home",
    items: [
      { label: "Dashboard", href: ROUTES.dashboard, icon: LayoutDashboard },
    ],
  },
  {
    label: "Family Vault",
    items: [{ label: "Family Vault", href: ROUTES.familyVault, icon: Users }],
  },
  {
    label: "Records & Timeline",
    items: [
      { label: "Uploads", href: ROUTES.uploads, icon: Upload },
      { label: "Incoming Vault", href: ROUTES.incomingVault, icon: Archive },
      { label: "Timeline", href: ROUTES.timeline, icon: FileText },
    ],
  },
  {
    label: "Care Workflows",
    items: [
      { label: "Requests", href: ROUTES.requests, icon: Send },
      { label: "Prescriptions", href: ROUTES.prescriptions, icon: Pill },
    ],
  },
  {
    label: "Hubs",
    items: [
      { label: "Providers", href: ROUTES.providers, icon: Heart },
      { label: "Insurance", href: ROUTES.insurance, icon: Shield },
      { label: "Shares", href: ROUTES.shares, icon: Share2 },
    ],
  },
  {
    label: "Settings & Support",
    items: [
      { label: "Settings", href: ROUTES.settings, icon: Settings },
      { label: "Help", href: ROUTES.help, icon: HelpCircle },
    ],
  },
];

/**
 * Cap for the horizontal family nav prototype: first N entries of
 * {@link NAVIGATION} render as primary tabs; the rest are represented by the
 * overflow control in `ProtectedFamilyNav`. Increase only if product accepts
 * more than five visible family labels.
 */
export const FAMILY_NAV_MAX_VISIBLE = 5;

/**
 * Whether the current URL belongs to this sidebar group. Used by the
 * horizontal family nav for active styling and matches any non-hidden item:
 * exact `pathname === href` or nested routes under that href.
 */
export function isNavGroupActive(group: NavGroup, pathname: string): boolean {
  return group.items.some(
    (item) =>
      !item.hidden &&
      (pathname === item.href || pathname.startsWith(`${item.href}/`)),
  );
}

/** Flat list of all visible nav items — useful for search, breadcrumbs, etc. */
export function flatNavItems(): NavItem[] {
  return NAVIGATION.flatMap((group) =>
    group.items.filter((item) => !item.hidden),
  );
}

/** Look up a nav item by href. */
export function findNavItem(href: string): NavItem | undefined {
  return flatNavItems().find((item) => item.href === href);
}

/** All icons used in navigation, exported for convenience. */
export type { LucideIcon as NavIcon };
