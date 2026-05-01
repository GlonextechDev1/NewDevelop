import {
  CalendarPlus,
  Edit3,
  type LucideIcon,
  MessageSquare,
  Share2,
  Upload,
} from "lucide-react";

interface ActionDef {
  id: string;
  label: string;
  icon: LucideIcon;
  variant: "primary" | "ghost";
}

const ACTIONS: ActionDef[] = [
  { id: "upload", label: "Upload record", icon: Upload, variant: "primary" },
  { id: "event", label: "Add health event", icon: CalendarPlus, variant: "ghost" },
  { id: "request", label: "Request records", icon: MessageSquare, variant: "ghost" },
  { id: "share", label: "Share profile", icon: Share2, variant: "ghost" },
  { id: "edit", label: "Edit profile", icon: Edit3, variant: "ghost" },
];

/** Quick-action button row — matches the 5 buttons in the mock. */
export default function OverviewQuickActions() {
  return (
    <div className="flex flex-wrap gap-2.5">
      {ACTIONS.map((action) => {
        const Icon = action.icon;
        const isPrimary = action.variant === "primary";
        return (
          <button
            key={action.id}
            type="button"
            className={
              isPrimary
                ? "inline-flex items-center gap-1.5 rounded-[10px] px-[18px] py-2.5 text-xs font-bold text-white shadow-sm transition-opacity hover:opacity-90"
                : "inline-flex items-center gap-1.5 rounded-[10px] border border-primary/20 bg-primary/5 px-md py-2.5 text-xs font-semibold text-primary transition-colors hover:bg-primary/10"
            }
            style={
              isPrimary
                ? {
                    background:
                      "linear-gradient(135deg, #006565, #00897b)",
                  }
                : undefined
            }
          >
            <Icon size={13} aria-hidden="true" />
            {action.label}
          </button>
        );
      })}
    </div>
  );
}
