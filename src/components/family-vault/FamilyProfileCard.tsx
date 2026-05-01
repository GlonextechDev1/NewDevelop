"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Calendar,
  Edit3,
  FileUp,
  Lock,
  type LucideIcon,
  Share2,
  ShieldCheck,
  Upload,
  UserCheck,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { Badge } from "@/components/ui/Badge";
import { Card, CardContent } from "@/components/ui/Card";
import { ROUTES } from "@/config/routes";
import { fadeInUp } from "@/lib/motion";

import { stockProfileAvatarForId } from "./stockProfileAvatar";

/* ── Types ───────────────────────────────────────────────────────────────── */

export type ProfileType =
  | "self"
  | "child"
  | "parent"
  | "spouse"
  | "dependent"
  | "care-managed";

export type ProfileStatus =
  | "active"
  | "attention"
  | "stable"
  | "new"
  | "inactive";

export type IndependenceStatus =
  | "full-access"
  | "shared-access"
  | "view-only"
  | "independent";

export interface FamilyProfile {
  id: string;
  name: string;
  relationship: string;
  profileType: ProfileType;
  age: number;
  dob?: string;
  avatarInitials: string;
  avatarGradient: string;
  avatarUrl?: string;
  status: ProfileStatus;
  independenceStatus?: IndependenceStatus;
  lastActivity: string;
  lastActivityDate: string;
  recordCount: number;
  activePlans: number;
  group: string;
  alerts?: number;
  sharedWith?: number;
  isLocked?: boolean;
  lockReason?: string;
  isIncomplete?: boolean;
  completionPercent?: number;
  managedBy?: string;
  guardianName?: string;
}

export interface FamilyProfileCardProps {
  profile: FamilyProfile;
  onQuickAction?: (action: string, profileId: string) => void;
  showQuickActions?: boolean;
  animationIndex?: number;
}

/* ── Config Maps ─────────────────────────────────────────────────────────── */

const STATUS_CONFIG: Record<
  ProfileStatus,
  {
    label: string;
    variant: "success" | "warning" | "info" | "outline" | "secondary";
    chipClassName: string;
    dotClassName: string;
  }
> = {
  active: {
    label: "Regimen Stable",
    variant: "success",
    chipClassName: "bg-primary/10 text-primary",
    dotClassName: "bg-primary",
  },
  attention: {
    label: "Action Required",
    variant: "warning",
    chipClassName: "bg-warning-subtle text-warning-foreground",
    dotClassName: "bg-warning",
  },
  stable: {
    label: "Regimen Stable",
    variant: "info",
    chipClassName: "bg-primary/10 text-primary",
    dotClassName: "bg-primary",
  },
  new: {
    label: "Setup Required",
    variant: "outline",
    chipClassName: "bg-warning-subtle text-warning-foreground",
    dotClassName: "bg-warning",
  },
  inactive: {
    label: "Review Needed",
    variant: "secondary",
    chipClassName: "bg-teal-pale text-foreground-secondary",
    dotClassName: "bg-muted-foreground",
  },
};

const PROFILE_TYPE_CONFIG: Record<
  ProfileType,
  { label: string; variant: "info" | "trust" | "outline" | "secondary" }
> = {
  self: { label: "Self", variant: "info" },
  child: { label: "Child", variant: "trust" },
  parent: { label: "Parent", variant: "trust" },
  spouse: { label: "Spouse", variant: "info" },
  dependent: { label: "Dependent", variant: "outline" },
  "care-managed": { label: "Care-Managed", variant: "secondary" },
};

const INDEPENDENCE_CONFIG: Record<
  IndependenceStatus,
  { label: string; variant: "success" | "info" | "outline" | "secondary" }
> = {
  "full-access": { label: "Full Access", variant: "success" },
  "shared-access": { label: "Shared Access", variant: "info" },
  "view-only": { label: "View Only", variant: "outline" },
  independent: { label: "Independent", variant: "secondary" },
};

interface QuickAction {
  id: string;
  icon: LucideIcon;
  label: string;
}

const DEFAULT_ACTIONS: QuickAction[] = [
  { id: "upload", icon: FileUp, label: "Upload records" },
  { id: "share", icon: Share2, label: "Share profile" },
  { id: "edit", icon: Edit3, label: "Edit profile" },
];

const LOCKED_ACTIONS: QuickAction[] = [
  { id: "request-access", icon: Lock, label: "Request access" },
];

/* ── Component ───────────────────────────────────────────────────────────── */

export default function FamilyProfileCard({
  profile,
  onQuickAction,
  showQuickActions = true,
  animationIndex = 0,
}: FamilyProfileCardProps) {
  const reduceMotion = useReducedMotion();
  const statusCfg = STATUS_CONFIG[profile.status];
  const typeCfg = PROFILE_TYPE_CONFIG[profile.profileType];
  const independenceCfg = profile.independenceStatus
    ? INDEPENDENCE_CONFIG[profile.independenceStatus]
    : null;

  const isLocked = profile.isLocked === true;
  const isIncomplete = profile.isIncomplete === true;
  const hasNoRecords = profile.recordCount === 0 && !isIncomplete;
  const isChild = profile.profileType === "child";
  const isManaged = profile.profileType === "care-managed";
  const quickActions = isLocked ? LOCKED_ACTIONS : DEFAULT_ACTIONS;

  const ctaLabel = isLocked
    ? "Request Access"
    : isIncomplete
      ? "Complete Setup"
      : "View Profile";

  const cardOpacityClass = isLocked ? "opacity-75" : "";

  return (
    <motion.div
      variants={fadeInUp}
      whileHover={
        reduceMotion || isLocked
          ? undefined
          : {
              y: -6,
              transition: { type: "spring", stiffness: 300, damping: 20 },
            }
      }
      className="touch-manipulation"
    >
      <Link
        href={isLocked ? "#" : ROUTES.familyVaultProfile(profile.id)}
        className="group block h-full rounded-card outline-offset-2 focus-visible:outline-2 focus-visible:outline-primary"
        aria-label={`${profile.name} — ${profile.relationship}, ${profile.age} years old${isLocked ? " (locked)" : ""}`}
        tabIndex={isLocked ? -1 : undefined}
        aria-disabled={isLocked || undefined}
        onClick={isLocked ? (e) => e.preventDefault() : undefined}
      >
        <Card
          className={`flex h-full flex-col border border-transparent transition-all duration-300 ${
            isLocked
              ? "border-border/30"
              : "group-hover:border-primary/20 group-hover:shadow-md group-focus-visible:shadow-md"
          } ${cardOpacityClass}`}
        >
          <CardContent className="flex flex-1 flex-col gap-sm">
            {/* ── Identity Row ─────────────────────────────────────────── */}
            <div className="flex flex-col items-center gap-sm">
              <motion.div
                className="relative shrink-0"
                initial={reduceMotion ? false : { scale: 0.8, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{
                  type: "spring",
                  stiffness: 400,
                  damping: 15,
                  delay: animationIndex * 0.08,
                }}
              >
                <div className="relative grid h-14 w-14 place-items-center rounded-full bg-gradient-to-br from-primary to-accent p-[3px] shadow-md sm:h-16 sm:w-16">
                  <div className="relative h-full w-full overflow-hidden rounded-full border-2 border-white bg-teal-pale">
                    {isLocked ? (
                      <div className="grid h-full w-full place-items-center text-muted-foreground">
                        <Lock size={20} aria-hidden="true" />
                      </div>
                    ) : profile.avatarUrl ? (
                      <img
                        src={profile.avatarUrl}
                        alt=""
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <Image
                        src={stockProfileAvatarForId(profile.id)}
                        alt=""
                        fill
                        className="object-cover"
                        sizes="64px"
                      />
                    )}
                  </div>
                </div>

                {/* Attention pulse */}
                {profile.status === "attention" && !isLocked && (
                  <span
                    className="absolute -right-0.5 -top-0.5 flex h-3.5 w-3.5"
                    aria-label="Needs attention"
                  >
                    <span className="absolute inline-flex h-full w-full animate-ping motion-reduce:animate-none rounded-full bg-warning opacity-75" />
                    <span className="relative inline-flex h-3.5 w-3.5 rounded-full border-2 border-white bg-warning" />
                  </span>
                )}

                {/* Alert count */}
                {!isLocked &&
                  profile.alerts != null &&
                  profile.alerts > 0 &&
                  profile.status !== "attention" && (
                    <span
                      className="absolute -right-1 -top-1 flex h-[18px] w-[18px] items-center justify-center rounded-full bg-error text-[9px] font-bold text-white shadow-sm"
                      role="status"
                      aria-label={`${profile.alerts} alert${profile.alerts === 1 ? "" : "s"}`}
                    >
                      {profile.alerts > 9 ? "9+" : profile.alerts}
                    </span>
                  )}
              </motion.div>

              <div className="min-w-0 flex-1">
                <p
                  className={`truncate text-lg font-bold transition-colors ${
                    isLocked
                      ? "text-muted-foreground"
                      : "text-foreground group-hover:text-primary"
                  }`}
                >
                  {profile.name}
                </p>
                <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                  {profile.relationship} · {profile.age}y
                  {profile.dob && (
                    <span className="font-normal normal-case tracking-normal">
                      {" "}· {profile.dob}
                    </span>
                  )}
                </p>
              </div>
            </div>

            {/* ── Tags Row ─────────────────────────────────────────────── */}
            <div className="flex flex-wrap items-center gap-xs">
              <Badge variant={typeCfg.variant} className="text-[9px]">
                {typeCfg.label}
              </Badge>

              {isLocked ? (
                <Badge variant="error" className="text-[9px]" dot>
                  Locked
                </Badge>
              ) : (
                <span
                  className={`inline-flex items-center gap-xs rounded-full px-sm py-xs text-[10px] font-bold ${statusCfg.chipClassName}`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${statusCfg.dotClassName}`}
                    aria-hidden="true"
                  />
                  {statusCfg.label}
                </span>
              )}

              {isIncomplete && !isLocked && (
                <Badge variant="warning" className="text-[9px]">
                  Setup Required
                </Badge>
              )}

              {independenceCfg && !isLocked && (
                <Badge variant={independenceCfg.variant} className="text-[9px]">
                  {independenceCfg.label}
                </Badge>
              )}

              {isChild && profile.guardianName && !isLocked && (
                <Badge variant="trust" className="text-[9px]">
                  <ShieldCheck size={9} className="mr-px" aria-hidden="true" />
                  Guardian: {profile.guardianName}
                </Badge>
              )}

              {isManaged && profile.managedBy && !isLocked && (
                <Badge variant="secondary" className="text-[9px]">
                  <UserCheck size={9} className="mr-px" aria-hidden="true" />
                  Managed by {profile.managedBy}
                </Badge>
              )}
            </div>

            {/* ── Activity / Variant Message ────────────────────────────── */}
            <div className="flex items-start gap-xs">
              <Calendar
                size={12}
                className="mt-0.5 shrink-0 text-muted-foreground"
                aria-hidden="true"
              />
              <div className="min-w-0">
                {isLocked ? (
                  <>
                    <p className="line-clamp-1 text-xs text-muted-foreground">
                      {profile.lockReason ?? "Access to this profile is restricted"}
                    </p>
                    <p className="text-[10px] text-muted-foreground">
                      Contact account owner
                    </p>
                  </>
                ) : isIncomplete ? (
                  <>
                    <p className="line-clamp-1 text-xs text-warning">
                      Profile setup is not complete
                    </p>
                    <p className="text-[10px] text-muted-foreground">
                      Complete setup to unlock full features
                    </p>
                  </>
                ) : (
                  <>
                    <p className="line-clamp-1 text-xs text-foreground-secondary">
                      {profile.lastActivity}
                    </p>
                    <p className="text-[10px] text-muted-foreground">
                      {profile.lastActivityDate}
                    </p>
                  </>
                )}
              </div>
            </div>

            {/* ── Stats / Completion / Empty ────────────────────────────── */}
            <div className="flex flex-col items-center mt-auto border-t border-border/40 pt-sm">
              {isLocked ? (
                <div className="flex items-center gap-xs py-1">
                  <Lock size={12} className="text-muted-foreground" aria-hidden="true" />
                  <p className="text-[10px] font-medium text-muted-foreground">
                    Records hidden — access restricted
                  </p>
                </div>
              ) : isIncomplete ? (
                <div className="flex flex-col gap-xs">
                  <div className="flex items-center justify-between">
                    <p className="text-[10px] font-medium text-muted-foreground">
                      Profile completion
                    </p>
                    <p className="text-xs font-bold text-foreground">
                      {profile.completionPercent ?? 0}%
                    </p>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-border/50">
                    <div
                      className="h-full rounded-full bg-warning transition-all duration-500"
                      style={{ width: `${Math.min(profile.completionPercent ?? 0, 100)}%` }}
                      role="progressbar"
                      aria-valuenow={profile.completionPercent ?? 0}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-label="Profile completion"
                    />
                  </div>
                </div>
              ) : hasNoRecords ? (
                <div className="flex items-center gap-xs rounded-lg border border-dashed border-border/60 px-sm py-xs">
                  <Upload size={12} className="shrink-0 text-muted-foreground" aria-hidden="true" />
                  <p className="text-[10px] font-medium text-muted-foreground">
                    No records yet — upload to get started
                  </p>
                </div>
              ) : (
                <div className="flex items-center gap-md">
                  <div className="flex flex-col items-center">
                    <p className="text-lg font-bold text-foreground">
                      {profile.recordCount}
                    </p>
                    <p className="text-[10px] text-muted-foreground">Records</p>
                  </div>
                  <div className="h-6 w-px bg-border/50" aria-hidden="true" />
                  <div className="flex flex-col items-center">
                    <p className="text-lg font-bold text-foreground">
                      {profile.activePlans}
                    </p>
                    <p className="text-[10px] text-muted-foreground">Care Plans</p>
                  </div>
                  {profile.sharedWith != null && profile.sharedWith > 0 && (
                    <>
                      <div className="h-6 w-px bg-border/50" aria-hidden="true" />
                      <div className="flex flex-col items-center">
                        <p className="text-lg font-bold text-foreground">
                          {profile.sharedWith}
                        </p>
                        <p className="text-[10px] text-muted-foreground">Shared</p>
                      </div>
                    </>
                  )}
                </div>
              )}
            </div>

            {/* ── Quick Actions + CTA ──────────────────────────────────── */}
            <div className="flex items-center justify-between">
              {showQuickActions && (
                <div className="flex items-center gap-xs">
                  {quickActions.map((action) => {
                    const Icon = action.icon;
                    return (
                      <button
                        key={action.id}
                        type="button"
                        aria-label={action.label}
                        className={`flex h-7 w-7 items-center justify-center rounded-lg transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-primary ${
                          isLocked
                            ? "text-muted-foreground/60 hover:bg-border/30 hover:text-muted-foreground"
                            : "text-muted-foreground hover:bg-teal-pale hover:text-primary"
                        }`}
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          onQuickAction?.(action.id, profile.id);
                        }}
                      >
                        <Icon size={14} />
                      </button>
                    );
                  })}
                </div>
              )}

              <span
                className={`ml-auto inline-flex items-center gap-xs text-xs font-semibold opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:opacity-100 group-focus-visible:opacity-100 ${
                  isLocked ? "text-muted-foreground" : "text-primary"
                }`}
                aria-hidden="true"
              >
                {ctaLabel}
                <ArrowRight size={12} />
              </span>
            </div>
          </CardContent>
        </Card>
      </Link>
    </motion.div>
  );
}
