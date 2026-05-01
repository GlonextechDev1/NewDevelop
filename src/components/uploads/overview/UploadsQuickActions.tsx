"use client";

import {
  Building2,
  Camera,
  CloudUpload,
  type LucideIcon,
  Mail,
  UsersRound,
} from "lucide-react";

interface UploadsQuickActionsProps {
  hasProfileContext: boolean;
  onUploadRecord: () => void;
  onUploadFromDevice: () => void;
  onProviderRequest: () => void;
  onFamilyMember: () => void;
  onEmailForward: () => void;
}

interface ActionDef {
  id: string;
  label: string;
  icon: LucideIcon;
  variant: "primary" | "ghost";
  onClick: () => void;
  disabled?: boolean;
}

/**
 * Quick-action button row matching the overview pattern. Wires into the
 * existing UploadsWorkspace handlers (upload drawer + method selectors).
 */
export default function UploadsQuickActions({
  hasProfileContext,
  onUploadRecord,
  onUploadFromDevice,
  onProviderRequest,
  onFamilyMember,
  onEmailForward,
}: UploadsQuickActionsProps) {
  const actions: ActionDef[] = [
    {
      id: "upload",
      label: "Upload record",
      icon: CloudUpload,
      variant: "primary",
      onClick: onUploadRecord,
    },
    {
      id: "device",
      label: "From device",
      icon: Camera,
      variant: "ghost",
      onClick: onUploadFromDevice,
    },
    {
      id: "provider",
      label: "Provider request",
      icon: Building2,
      variant: "ghost",
      onClick: onProviderRequest,
    },
    {
      id: "family",
      label: hasProfileContext ? "Add for profile" : "Family member",
      icon: UsersRound,
      variant: "ghost",
      onClick: onFamilyMember,
    },
    {
      id: "email",
      label: "From email",
      icon: Mail,
      variant: "ghost",
      onClick: onEmailForward,
    },
  ];

  return (
    <div className="flex flex-wrap gap-2.5">
      {actions.map((action) => {
        const Icon = action.icon;
        const isPrimary = action.variant === "primary";
        return (
          <button
            key={action.id}
            type="button"
            onClick={action.onClick}
            disabled={action.disabled}
            className={
              isPrimary
                ? "inline-flex items-center gap-1.5 rounded-[10px] px-[18px] py-2.5 text-xs font-bold text-white shadow-sm transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
                : "inline-flex items-center gap-1.5 rounded-[10px] border border-primary/20 bg-primary/5 px-md py-2.5 text-xs font-semibold text-primary transition-colors hover:bg-primary/10 disabled:cursor-not-allowed disabled:opacity-50"
            }
            style={
              isPrimary
                ? { background: "linear-gradient(135deg, #006565, #00897b)" }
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
