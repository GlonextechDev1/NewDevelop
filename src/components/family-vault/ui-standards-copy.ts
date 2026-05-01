import {
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  GalleryVerticalEnd,
  Grid3X3,
  type LucideIcon,
  MonitorSmartphone,
  PanelTop,
} from "lucide-react";

export type FamilyVaultStandardsScreenId =
  | "validation"
  | "spacing"
  | "tabs"
  | "modals-drawers"
  | "responsiveness"
  | "testing"
  | "documentation";

export interface FamilyVaultStandardsScreen {
  id: FamilyVaultStandardsScreenId;
  jira: string;
  title: string;
  shortTitle: string;
  kicker: string;
  summary: string;
  icon: LucideIcon;
  accentClass: string;
}

export const FAMILY_VAULT_STANDARDS_SCREENS: FamilyVaultStandardsScreen[] = [
  {
    id: "validation",
    jira: "PD-949",
    title: "Validation clarity",
    shortTitle: "Validation",
    kicker: "Form quality",
    summary:
      "Field states, helper copy, and error handling for Family Vault forms.",
    icon: CheckCircle2,
    accentClass: "bg-error/10 text-error ring-error/15",
  },
  {
    id: "spacing",
    jira: "PD-948",
    title: "Spacing and alignment",
    shortTitle: "Spacing",
    kicker: "Visual rhythm",
    summary:
      "Reusable card density, grid rhythm, and section spacing standards.",
    icon: Grid3X3,
    accentClass: "bg-trust/10 text-trust ring-trust/15",
  },
  {
    id: "tabs",
    jira: "PD-950",
    title: "Tab shell behavior",
    shortTitle: "Tabs",
    kicker: "Navigation model",
    summary:
      "Route-backed tabs, active states, overflow behavior, and keyboard expectations.",
    icon: Compass,
    accentClass: "bg-secondary/10 text-secondary ring-secondary/15",
  },
  {
    id: "modals-drawers",
    jira: "PD-951",
    title: "Modal and drawer behavior",
    shortTitle: "Drawers",
    kicker: "Overlay system",
    summary:
      "Drawer sizing, focus return, close paths, and consistent content padding.",
    icon: PanelTop,
    accentClass: "bg-primary/10 text-primary ring-primary/15",
  },
  {
    id: "responsiveness",
    jira: "PD-954",
    title: "Responsiveness pass",
    shortTitle: "Responsive",
    kicker: "Breakpoint quality",
    summary:
      "Desktop, smaller laptop, tablet, and mobile web checks for Week 2 Family Vault screens.",
    icon: MonitorSmartphone,
    accentClass: "bg-secondary/10 text-secondary ring-secondary/15",
  },
  {
    id: "testing",
    jira: "PD-952",
    title: "Cross-device testing",
    shortTitle: "Testing",
    kicker: "Quality gate",
    summary:
      "Device, browser, keyboard, and reduced-motion checks for the refactor.",
    icon: ClipboardCheck,
    accentClass: "bg-warning/10 text-warning ring-warning/15",
  },
  {
    id: "documentation",
    jira: "PD-953",
    title: "Documentation and standards",
    shortTitle: "Docs",
    kicker: "Decision record",
    summary:
      "Architecture decisions and standards that prevent future UI drift.",
    icon: BookOpen,
    accentClass: "bg-accent/10 text-accent ring-accent/15",
  },
];

export const FAMILY_VAULT_STANDARDS_OVERVIEW = {
  kicker: "Health hub standards",
  title: "Family Vault UI standards",
  description:
    "A polished reference set for Family Vault forms, cards, tabs, drawers, testing, and documentation. Each screen turns a PD-947 subtask into a reusable product standard.",
  heroIcon: GalleryVerticalEnd,
} as const;

export function getFamilyVaultStandardsScreen(
  id: FamilyVaultStandardsScreenId,
): FamilyVaultStandardsScreen {
  const screen = FAMILY_VAULT_STANDARDS_SCREENS.find((item) => item.id === id);
  if (!screen) {
    throw new Error(`Unknown Family Vault standards screen: ${id}`);
  }
  return screen;
}
