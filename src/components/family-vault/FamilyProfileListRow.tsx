"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Edit3,
  FileUp,
  Lock,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { ROUTES } from "@/config/routes";
import { fadeInUp } from "@/lib/motion";

import type { FamilyProfile, ProfileStatus, ProfileType } from "./FamilyProfileCard";
import { stockProfileAvatarForId } from "./stockProfileAvatar";

/* ── Config Maps (shared with FamilyProfileCard) ─────────────────────────── */

const STATUS_CONFIG: Record<
  ProfileStatus,
  { label: string; variant: "success" | "warning" | "info" | "outline" | "secondary" }
> = {
  active: { label: "Active", variant: "success" },
  attention: { label: "Needs Attention", variant: "warning" },
  stable: { label: "Up to Date", variant: "info" },
  new: { label: "New Profile", variant: "outline" },
  inactive: { label: "Inactive", variant: "secondary" },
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

/* ── Props ───────────────────────────────────────────────────────────────── */

export interface FamilyProfileListRowProps {
  profile: FamilyProfile;
  onQuickAction?: (action: string, profileId: string) => void;
}

/* ── Component ───────────────────────────────────────────────────────────── */

export default function FamilyProfileListRow({
  profile,
  onQuickAction,
}: FamilyProfileListRowProps) {
  const reduceMotion = useReducedMotion();
  const statusCfg = STATUS_CONFIG[profile.status];
  const typeCfg = PROFILE_TYPE_CONFIG[profile.profileType];
  const isLocked = profile.isLocked === true;
  const isIncomplete = profile.isIncomplete === true;

  return (
    <motion.div
      variants={fadeInUp}
      whileHover={
        reduceMotion || isLocked
          ? undefined
          : {
              x: 2,
              transition: { type: "spring", stiffness: 400, damping: 25 },
            }
      }
      className="touch-manipulation"
    >
      <Link
        href={isLocked ? "#" : ROUTES.familyVaultProfile(profile.id)}
        className="group block rounded-card outline-offset-2 focus-visible:outline-2 focus-visible:outline-primary"
        aria-label={`${profile.name} — ${profile.relationship}, ${profile.age} years old${isLocked ? " (locked)" : ""}`}
        tabIndex={isLocked ? -1 : undefined}
        aria-disabled={isLocked || undefined}
        onClick={isLocked ? (e) => e.preventDefault() : undefined}
      >
        <Card
          className={`border border-transparent transition-all duration-200 ${
            isLocked
              ? "border-border/30 opacity-75"
              : "group-hover:border-primary/20 group-hover:shadow-sm group-focus-visible:shadow-sm"
          }`}
        >
          <div className="flex items-center gap-sm px-md py-sm">
            {/* ── Avatar ────────────────────────────────────────────── */}
            <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full shadow-sm">
              {isLocked ? (
                <div
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-border/50 text-muted-foreground"
                  aria-hidden="true"
                >
                  <Lock size={16} />
                </div>
              ) : profile.avatarUrl ? (
                <img
                  src={profile.avatarUrl}
                  alt=""
                  className="h-10 w-10 rounded-full object-cover"
                />
              ) : (
                <Image
                  src={stockProfileAvatarForId(profile.id)}
                  alt=""
                  fill
                  className="object-cover"
                  sizes="40px"
                />
              )}

              {profile.status === "attention" && !isLocked && (
                <span
                  className="absolute -right-0.5 -top-0.5 flex h-2.5 w-2.5"
                  aria-label="Needs attention"
                >
                  <span className="absolute inline-flex h-full w-full animate-ping motion-reduce:animate-none rounded-full bg-warning opacity-75" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-warning" />
                </span>
              )}
            </div>

            {/* ── Identity ──────────────────────────────────────────── */}
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-xs">
                <p
                  className={`truncate text-sm font-bold transition-colors ${
                    isLocked
                      ? "text-muted-foreground"
                      : "text-foreground group-hover:text-primary"
                  }`}
                >
                  {profile.name}
                </p>
                <span className="hidden text-[10px] text-muted-foreground sm:inline">
                  · {profile.relationship} · {profile.age}y
                </span>
              </div>
              <p className="truncate text-[10px] text-muted-foreground sm:hidden">
                {profile.relationship} · {profile.age}y
              </p>
            </div>

            {/* ── Badges ────────────────────────────────────────────── */}
            <div className="hidden items-center gap-xs sm:flex">
              <Badge variant={typeCfg.variant} className="text-[9px]">
                {typeCfg.label}
              </Badge>
              {isLocked ? (
                <Badge variant="error" className="text-[9px]" dot>
                  Locked
                </Badge>
              ) : (
                <Badge variant={statusCfg.variant} className="text-[9px]" dot>
                  {statusCfg.label}
                </Badge>
              )}
              {isIncomplete && !isLocked && (
                <Badge variant="warning" className="text-[9px]">
                  Setup Required
                </Badge>
              )}
            </div>

            {/* ── Stats (desktop) ───────────────────────────────────── */}
            <div className="hidden items-center gap-md text-center lg:flex">
              <div>
                <p className="text-sm font-bold text-foreground">
                  {isLocked ? "—" : profile.recordCount}
                </p>
                <p className="text-[9px] text-muted-foreground">Records</p>
              </div>
              <div>
                <p className="text-sm font-bold text-foreground">
                  {isLocked ? "—" : profile.activePlans}
                </p>
                <p className="text-[9px] text-muted-foreground">Plans</p>
              </div>
            </div>

            {/* ── Activity (desktop) ────────────────────────────────── */}
            <div className="hidden max-w-[180px] min-w-0 xl:block">
              <p className="truncate text-[10px] text-foreground-secondary">
                {isLocked
                  ? profile.lockReason ?? "Access restricted"
                  : isIncomplete
                    ? "Setup not complete"
                    : profile.lastActivity || "No recent activity"}
              </p>
              <p className="text-[9px] text-muted-foreground">
                {isLocked
                  ? "Contact owner"
                  : isIncomplete
                    ? `${profile.completionPercent ?? 0}% complete`
                    : profile.lastActivityDate}
              </p>
            </div>

            {/* ── Quick Actions ──────────────────────────────────────── */}
            <div className="flex shrink-0 items-center gap-xs">
              {!isLocked && (
                <>
                  {[
                    { id: "upload", icon: FileUp, label: "Upload records" },
                    { id: "edit", icon: Edit3, label: "Edit profile" },
                  ].map((action) => {
                    const Icon = action.icon;
                    return (
                      <button
                        key={action.id}
                        type="button"
                        aria-label={action.label}
                        className="hidden h-7 w-7 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-teal-pale hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-primary sm:flex"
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
                </>
              )}
              <ArrowRight
                size={14}
                className={`shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 ${
                  isLocked ? "text-muted-foreground/50" : "text-muted-foreground group-hover:text-primary"
                }`}
                aria-hidden="true"
              />
            </div>
          </div>
        </Card>
      </Link>
    </motion.div>
  );
}
