"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  AlertCircle,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  X,
} from "lucide-react";
import { useCallback, useState } from "react";

import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import { fadeInUp } from "@/lib/motion";

/* ── Types ───────────────────────────────────────────────────────────────── */

export interface IncompleteField {
  field: string;
  label: string;
}

export interface IncompleteProfileSummary {
  id: string;
  name: string;
  avatarInitials: string;
  avatarGradient: string;
  completionPercent: number;
  missingFields: IncompleteField[];
}

export interface IncompleteSetupBannerProps {
  profiles: IncompleteProfileSummary[];
  onContinueSetup?: (profileId: string) => void;
  onDismiss?: () => void;
  dismissible?: boolean;
}

/* ── Placeholder missing fields for profiles without explicit data ───── */

const DEFAULT_MISSING_FIELDS: IncompleteField[] = [
  { field: "dob", label: "Date of birth" },
  { field: "insurance", label: "Insurance info" },
  { field: "allergies", label: "Known allergies" },
  { field: "medications", label: "Current medications" },
  { field: "emergency_contact", label: "Emergency contact" },
];

function getMissingFields(
  profile: IncompleteProfileSummary,
): IncompleteField[] {
  if (profile.missingFields.length > 0) return profile.missingFields;
  const fieldCount = Math.max(
    1,
    Math.round(((100 - profile.completionPercent) / 100) * DEFAULT_MISSING_FIELDS.length),
  );
  return DEFAULT_MISSING_FIELDS.slice(0, fieldCount);
}

/* ── Component ───────────────────────────────────────────────────────────── */

export default function IncompleteSetupBanner({
  profiles,
  onContinueSetup,
  onDismiss,
  dismissible = true,
}: IncompleteSetupBannerProps) {
  const reduceMotion = useReducedMotion();
  const [isExpanded, setIsExpanded] = useState(false);

  const toggleExpand = useCallback(() => setIsExpanded((v) => !v), []);

  if (profiles.length === 0) return null;

  const averageCompletion = Math.round(
    profiles.reduce((sum, p) => sum + p.completionPercent, 0) / profiles.length,
  );

  // Safe: `profiles.length === 0` returned above, so index 0 is defined.
  const firstProfile = profiles[0]!;

  return (
    <motion.div
      variants={fadeInUp}
      initial="hidden"
      animate="visible"
      exit={{ opacity: 0, height: 0, marginBottom: 0 }}
      className="mb-md"
    >
      <Card className="border border-warning/20 bg-warning/[0.03]">
        <CardContent className="relative">
          {/* ── Dismiss ─────────────────────────────────────────────── */}
          {dismissible && onDismiss && (
            <button
              type="button"
              onClick={onDismiss}
              aria-label="Dismiss setup reminder"
              className="absolute right-3 top-3 flex h-6 w-6 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-border/30 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-primary"
            >
              <X size={14} />
            </button>
          )}

          {/* ── Header Row ──────────────────────────────────────────── */}
          <div className="flex items-start gap-sm pr-8">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-warning/10">
              <AlertCircle size={18} className="text-warning" />
            </div>

            <div className="min-w-0 flex-1">
              <p className="text-sm font-bold text-foreground">
                {profiles.length === 1
                  ? `${firstProfile.name}'s profile needs attention`
                  : `${profiles.length} profiles need attention`}
              </p>
              <p className="mt-0.5 text-xs text-foreground-secondary">
                Complete profile setup to unlock full health management features.
              </p>
            </div>
          </div>

          {/* ── Aggregate Progress ──────────────────────────────────── */}
          <div className="mt-sm">
            <div className="flex items-center justify-between">
              <p className="text-[10px] font-medium text-muted-foreground">
                {profiles.length === 1 ? "Profile" : "Average"} completion
              </p>
              <p className="text-xs font-bold text-foreground">
                {profiles.length === 1 ? firstProfile.completionPercent : averageCompletion}%
              </p>
            </div>
            <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-border/50">
              <motion.div
                className="h-full rounded-full bg-warning"
                initial={reduceMotion ? false : { width: 0 }}
                animate={{
                  width: `${Math.min(profiles.length === 1 ? firstProfile.completionPercent : averageCompletion, 100)}%`,
                }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                role="progressbar"
                aria-valuenow={profiles.length === 1 ? firstProfile.completionPercent : averageCompletion}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="Setup completion"
              />
            </div>
          </div>

          {/* ── Profile Details (expandable) ─────────────────────────── */}
          <div className="mt-sm flex items-center gap-sm">
            <button
              type="button"
              onClick={toggleExpand}
              className="flex items-center gap-xs text-[11px] font-medium text-foreground-secondary transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-primary"
              aria-expanded={isExpanded}
              aria-controls="incomplete-details"
            >
              {isExpanded ? (
                <ChevronUp size={12} aria-hidden="true" />
              ) : (
                <ChevronDown size={12} aria-hidden="true" />
              )}
              {isExpanded ? "Hide" : "Show"} missing fields
            </button>

            <div className="ml-auto">
              <Button
                variant="primary"
                size="sm"
                onClick={() => onContinueSetup?.(firstProfile.id)}
                className="touch-manipulation"
              >
                Continue Setup
                <ArrowRight size={12} className="ml-1" />
              </Button>
            </div>
          </div>

          {/* ── Expandable Profile Breakdown ─────────────────────────── */}
          <AnimatePresence initial={false}>
            {isExpanded && (
              <motion.div
                id="incomplete-details"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: reduceMotion ? 0 : 0.2 }}
                className="overflow-hidden"
              >
                <div className="mt-sm space-y-sm border-t border-border/40 pt-sm">
                  {profiles.map((profile) => {
                    const fields = getMissingFields(profile);
                    return (
                      <div key={profile.id} className="flex items-start gap-sm">
                        {/* Mini avatar */}
                        <div
                          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[10px] font-bold text-white shadow-sm"
                          style={{ background: profile.avatarGradient }}
                          aria-hidden="true"
                        >
                          {profile.avatarInitials}
                        </div>

                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between">
                            <p className="text-xs font-bold text-foreground">
                              {profile.name}
                            </p>
                            <Badge variant="warning" className="text-[9px]">
                              {profile.completionPercent}% complete
                            </Badge>
                          </div>

                          {/* Missing fields */}
                          <div className="mt-xs flex flex-wrap gap-1">
                            {fields.map((f) => (
                              <span
                                key={f.field}
                                className="inline-flex items-center rounded-md border border-dashed border-warning/30 bg-warning/5 px-1.5 py-0.5 text-[10px] text-foreground-secondary"
                              >
                                {f.label}
                              </span>
                            ))}
                          </div>

                          {/* Per-profile CTA when multiple profiles */}
                          {profiles.length > 1 && (
                            <button
                              type="button"
                              onClick={() => onContinueSetup?.(profile.id)}
                              className="mt-xs inline-flex items-center gap-0.5 text-[10px] font-semibold text-primary transition-colors hover:text-primary/80 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-primary"
                            >
                              Complete setup
                              <ArrowRight size={10} aria-hidden="true" />
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </CardContent>
      </Card>
    </motion.div>
  );
}
