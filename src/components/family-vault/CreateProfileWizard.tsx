"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Heart,
  HeartHandshake,
  HeartPulse,
  KeyRound,
  Camera,
  Shield,
  User,
  UserCheck,
  UserCog,
  UserPlus,
  Users,
} from "lucide-react";
import { useCallback, useState } from "react";

import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import { Drawer } from "@/components/ui/Drawer";
import { StepProgress, type StepDefinition } from "@/components/ui/StepProgress";

/* ── Types ───────────────────────────────────────────────────────────────── */

export type RelationshipType =
  | "child"
  | "spouse"
  | "parent"
  | "dependent"
  | "self"
  | "other";

export type ManagementPath = "independent" | "managed" | "auto-managed";

export type Gender = "male" | "female" | "other" | "prefer-not-to-say" | "";

export interface CreateProfileData {
  relationship: RelationshipType | null;
  managementPath: ManagementPath | null;
  firstName: string;
  lastName: string;
  nickname: string;
  dateOfBirth: string;
  gender: Gender;
  idNumber: string;
  notes: string;
  bloodType: string;
  allergies: string;
  conditions: string;
  medications: string;
  canViewRecords: boolean;
  canShareWithProvider: boolean;
  emergencyAccess: boolean;
  notifyOnChanges: boolean;
}

export interface CreateProfileWizardProps {
  open: boolean;
  onClose: () => void;
  onComplete?: (data: CreateProfileData) => void;
}

/* ── Step Definitions ────────────────────────────────────────────────────── */

const WIZARD_STEPS: StepDefinition[] = [
  {
    id: "relationship",
    label: "Relationship",
    icon: Users,
    description: "Who is this for?",
  },
  {
    id: "details",
    label: "Details",
    icon: User,
    description: "Name & basics",
  },
  {
    id: "health",
    label: "Health",
    icon: HeartPulse,
    description: "Optional info",
  },
  {
    id: "permissions",
    label: "Permissions",
    icon: KeyRound,
    description: "Access control",
  },
  {
    id: "review",
    label: "Review",
    icon: Check,
    description: "Confirm & create",
  },
];

interface StepContent {
  title: string;
  description: string;
}

const STEP_CONTENT: StepContent[] = [
  {
    title: "Who is this profile for?",
    description:
      "Start by choosing the relationship — this helps us personalize the experience and set sensible defaults.",
  },
  {
    title: "A few personal details",
    description:
      "Only a first name is required — fill in as much or as little as you like. You can always come back and update.",
  },
  {
    title: "Health basics",
    description:
      "Completely optional — but even a note about allergies or a blood type can make a real difference in an emergency.",
  },
  {
    title: "Permissions & control",
    description:
      "You decide who can see and share this profile's records. These can be adjusted anytime from the profile settings.",
  },
  {
    title: "Looking good — let\u2019s review",
    description:
      "Take a moment to confirm everything looks right, then tap Create Profile to finish.",
  },
];

/* ── Relationship Options ────────────────────────────────────────────────── */

interface RelationshipOption {
  value: RelationshipType;
  label: string;
  description: string;
  icon: React.ComponentType<{ size?: number }>;
  gradient: string;
}

const RELATIONSHIP_OPTIONS: RelationshipOption[] = [
  {
    value: "self",
    label: "Myself",
    description: "Track your own health records, medications, and appointments",
    icon: User,
    gradient: "linear-gradient(135deg, var(--color-primary), var(--color-trust))",
  },
  {
    value: "child",
    label: "Child",
    description: "A son, daughter, or minor in your care — you'll manage their records",
    icon: Heart,
    gradient: "linear-gradient(135deg, var(--color-trust), var(--color-primary))",
  },
  {
    value: "parent",
    label: "Parent",
    description: "A mother, father, or elder you help coordinate care for",
    icon: Shield,
    gradient: "linear-gradient(135deg, var(--color-accent), var(--color-secondary))",
  },
  {
    value: "spouse",
    label: "Spouse / Partner",
    description: "A husband, wife, or partner you share health decisions with",
    icon: Users,
    gradient: "linear-gradient(135deg, var(--color-primary), var(--color-accent))",
  },
  {
    value: "dependent",
    label: "Dependent",
    description: "An adult dependent, ward, or someone whose care you're legally responsible for",
    icon: UserPlus,
    gradient: "linear-gradient(135deg, var(--color-secondary), var(--color-trust))",
  },
  {
    value: "other",
    label: "Other Family Member",
    description: "Grandparent, sibling, cousin, or anyone else you'd like to track health for",
    icon: HeartHandshake,
    gradient: "linear-gradient(135deg, var(--color-trust), var(--color-accent))",
  },
];

const RELATIONSHIP_LABELS: Record<RelationshipType, string> = {
  self: "Myself",
  child: "Child",
  parent: "Parent",
  spouse: "Spouse / Partner",
  dependent: "Dependent",
  other: "Other Family Member",
};

interface OwnershipInfo {
  headline: string;
  detail: string;
}

const OWNERSHIP_MESSAGES: Record<RelationshipType, OwnershipInfo> = {
  self: {
    headline: "You\u2019ll have full control",
    detail:
      "This is your personal health profile. You own your records and can choose to share them with providers or family members at any time.",
  },
  child: {
    headline: "You\u2019ll manage this profile",
    detail:
      "As the parent or guardian, you\u2019ll manage their health records and sharing decisions. As they grow, you can gradually grant them independent access.",
  },
  parent: {
    headline: "They retain ownership",
    detail:
      "You\u2019re helping coordinate their care, but they retain ownership of their records. They can manage access independently or share control with you.",
  },
  spouse: {
    headline: "Shared access for both of you",
    detail:
      "You\u2019ll both have access to this profile\u2019s records. Either partner can manage records, upload documents, and adjust sharing permissions.",
  },
  dependent: {
    headline: "You\u2019re the responsible manager",
    detail:
      "As the legal guardian, all record management and sharing decisions go through you. You can delegate access to other caregivers when needed.",
  },
  other: {
    headline: "You\u2019ll manage on their behalf",
    detail:
      "You\u2019ll be the primary manager of this profile. You can grant them direct access at any time, or invite other family members to help coordinate care.",
  },
};

/* \u2500\u2500 Management Path Branching \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */

const AUTO_MANAGEMENT_PATH: Partial<Record<RelationshipType, ManagementPath>> = {
  self: "independent",
  child: "auto-managed",
  dependent: "managed",
};

const NEEDS_MANAGEMENT_QUESTION = new Set<RelationshipType>([
  "parent",
  "spouse",
  "other",
]);

const MANAGEMENT_PATH_LABELS: Record<ManagementPath, string> = {
  independent: "Self-managed",
  managed: "Managed by you",
  "auto-managed": "You manage (minor child)",
};

const GENDER_OPTIONS: { value: Gender; label: string }[] = [
  { value: "male", label: "Male" },
  { value: "female", label: "Female" },
  { value: "other", label: "Other" },
  { value: "prefer-not-to-say", label: "Prefer not to say" },
];

const GENDER_LABELS: Record<string, string> = {
  male: "Male",
  female: "Female",
  other: "Other",
  "prefer-not-to-say": "Prefer not to say",
};

const BLOOD_TYPES = ["", "A+", "A\u2212", "B+", "B\u2212", "AB+", "AB\u2212", "O+", "O\u2212", "Unknown"];

const INITIAL_DATA: CreateProfileData = {
  relationship: null,
  managementPath: null,
  firstName: "",
  lastName: "",
  nickname: "",
  dateOfBirth: "",
  gender: "",
  idNumber: "",
  notes: "",
  bloodType: "",
  allergies: "",
  conditions: "",
  medications: "",
  canViewRecords: true,
  canShareWithProvider: false,
  emergencyAccess: true,
  notifyOnChanges: true,
};

/* ── Validation (PD-691 / PD-688) ────────────────────────────────────────── */

type FieldErrors = Record<string, string>;
type TouchedFields = Record<string, boolean>;

const NAME_PATTERN = /^[\p{Letter}\s'-]+$/u;

const VALIDATION_MESSAGES = {
  firstName: {
    required: "A first name is needed to create the profile",
    tooShort: "First name should be at least 2 characters",
    format:
      "Names can only include letters, spaces, hyphens, or apostrophes",
  },
  lastName: {
    format:
      "Names can only include letters, spaces, hyphens, or apostrophes",
  },
  idNumber: {
    format:
      "SA ID numbers are exactly 13 digits — for passports, include letters",
    checksum:
      "This doesn\u2019t look like a valid SA ID — double-check the number",
    chars: "Only letters and numbers are allowed",
  },
  dateOfBirth: {
    invalid: "Please enter a valid date",
    future: "Date of birth can\u2019t be in the future",
    tooFarPast: "Please check this date — it seems too far in the past",
  },
} as const;

function validateDetailsFields(data: CreateProfileData): FieldErrors {
  const errors: FieldErrors = {};
  const first = data.firstName.trim();
  const last = data.lastName.trim();
  const id = data.idNumber.trim();

  if (!first) {
    errors.firstName = VALIDATION_MESSAGES.firstName.required;
  } else if (first.length < 2) {
    errors.firstName = VALIDATION_MESSAGES.firstName.tooShort;
  } else if (!NAME_PATTERN.test(first)) {
    errors.firstName = VALIDATION_MESSAGES.firstName.format;
  }

  if (last && !NAME_PATTERN.test(last)) {
    errors.lastName = VALIDATION_MESSAGES.lastName.format;
  }

  if (id) {
    const isNumericOnly = /^\d+$/.test(id);
    if (isNumericOnly) {
      if (id.length !== 13) {
        errors.idNumber = VALIDATION_MESSAGES.idNumber.format;
      } else if (!isValidSAIdChecksum(id)) {
        errors.idNumber = VALIDATION_MESSAGES.idNumber.checksum;
      }
    } else if (!/^[a-zA-Z0-9]+$/.test(id)) {
      errors.idNumber = VALIDATION_MESSAGES.idNumber.chars;
    }
  }

  if (data.dateOfBirth) {
    const dob = new Date(data.dateOfBirth + "T00:00:00");
    if (isNaN(dob.getTime())) {
      errors.dateOfBirth = VALIDATION_MESSAGES.dateOfBirth.invalid;
    } else {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (dob > today) {
        errors.dateOfBirth = VALIDATION_MESSAGES.dateOfBirth.future;
      } else {
        const oldest = new Date();
        oldest.setFullYear(oldest.getFullYear() - 150);
        if (dob < oldest) {
          errors.dateOfBirth = VALIDATION_MESSAGES.dateOfBirth.tooFarPast;
        }
      }
    }
  }

  return errors;
}

/** Validates the date portion (YYMMDD) and Luhn checksum of a 13-digit SA ID. */
function isValidSAIdChecksum(id: string): boolean {
  const month = parseInt(id.substring(2, 4), 10);
  const day = parseInt(id.substring(4, 6), 10);
  if (month < 1 || month > 12 || day < 1 || day > 31) return false;

  let sum = 0;
  for (let i = 0; i < 13; i++) {
    let digit = parseInt(id.charAt(i), 10);
    if (i % 2 !== 0) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }
    sum += digit;
  }
  return sum % 10 === 0;
}

/** Per-step validation gate — returns field errors for the given step index. */
function getStepValidationErrors(
  step: number,
  data: CreateProfileData,
): FieldErrors {
  switch (step) {
    case 0: {
      const e: FieldErrors = {};
      if (!data.relationship) e.relationship = "Please select a relationship";
      if (!data.managementPath)
        e.managementPath = "Please choose a management option";
      return e;
    }
    case 1:
      return validateDetailsFields(data);
    default:
      return {};
  }
}

/* ── Component ───────────────────────────────────────────────────────────── */

export default function CreateProfileWizard({
  open,
  onClose,
  onComplete,
}: CreateProfileWizardProps) {
  const reduceMotion = useReducedMotion();
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<CreateProfileData>({ ...INITIAL_DATA });
  const [touched, setTouched] = useState<TouchedFields>({});

  const stepContent = STEP_CONTENT[currentStep];
  const isLastStep = currentStep === WIZARD_STEPS.length - 1;

  const detailsErrors = validateDetailsFields(formData);
  const visibleErrors: FieldErrors = {};
  if (currentStep === 1) {
    for (const [key, msg] of Object.entries(detailsErrors)) {
      if (touched[key]) visibleErrors[key] = msg;
    }
  }

  const canAdvance =
    currentStep === 0
      ? formData.relationship !== null && formData.managementPath !== null
      : true;

  const markTouched = useCallback((field: string) => {
    setTouched((prev) => (prev[field] ? prev : { ...prev, [field]: true }));
  }, []);

  const resetWizard = useCallback(() => {
    setCurrentStep(0);
    setFormData({ ...INITIAL_DATA });
    setTouched({});
  }, []);

  const revealStepErrors = useCallback(
    (step: number) => {
      if (step === 1) {
        const errors = validateDetailsFields(formData);
        const touchAll: TouchedFields = {};
        for (const key of Object.keys(errors)) touchAll[key] = true;
        setTouched((prev) => ({ ...prev, ...touchAll }));
      }
    },
    [formData],
  );

  const handleNext = useCallback(() => {
    if (isLastStep) {
      for (let i = 0; i < WIZARD_STEPS.length - 1; i++) {
        if (Object.keys(getStepValidationErrors(i, formData)).length > 0) {
          revealStepErrors(i);
          setCurrentStep(i);
          return;
        }
      }
      onComplete?.(formData);
      resetWizard();
      onClose();
      return;
    }

    const errors = getStepValidationErrors(currentStep, formData);
    if (Object.keys(errors).length > 0) {
      revealStepErrors(currentStep);
      return;
    }

    setCurrentStep((s) => Math.min(s + 1, WIZARD_STEPS.length - 1));
  }, [isLastStep, currentStep, formData, onComplete, onClose, resetWizard, revealStepErrors]);

  const handleBack = useCallback(() => {
    setCurrentStep((s) => Math.max(s - 1, 0));
  }, []);

  const handleClose = useCallback(() => {
    resetWizard();
    onClose();
  }, [onClose, resetWizard]);

  const handleStepClick = useCallback(
    (index: number) => {
      if (index < currentStep) {
        setCurrentStep(index);
        return;
      }
      for (let i = currentStep; i < index; i++) {
        if (Object.keys(getStepValidationErrors(i, formData)).length > 0) {
          return;
        }
      }
      setCurrentStep(index);
    },
    [currentStep, formData],
  );

  /* ── Step Renderers ──────────────────────────────────────────────────── */

  const renderRelationshipStep = () => {
    const ownership = formData.relationship
      ? OWNERSHIP_MESSAGES[formData.relationship]
      : null;

    return (
      <>
        <div className="grid gap-sm" role="radiogroup" aria-label="Relationship type">
          {RELATIONSHIP_OPTIONS.map((option) => {
            const Icon = option.icon;
            const isSelected = formData.relationship === option.value;
            return (
              <button
                key={option.value}
                type="button"
                role="radio"
                aria-checked={isSelected}
                aria-label={`${option.label} — ${option.description}`}
                onClick={() =>
                  setFormData((d) => ({
                    ...d,
                    relationship: option.value,
                    managementPath:
                      AUTO_MANAGEMENT_PATH[option.value] ?? (d.relationship === option.value ? d.managementPath : null),
                  }))
                }
                className={`group flex items-center gap-md rounded-xl border-2 p-md text-left transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                  isSelected
                    ? "border-primary bg-primary/5 shadow-sm"
                    : "border-border/50 hover:border-primary/30 hover:bg-teal-pale/30"
                }`}
              >
                <div
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white shadow-sm"
                  style={{ background: option.gradient }}
                  aria-hidden="true"
                >
                  <Icon size={20} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-bold text-foreground">
                    {option.label}
                  </p>
                  <p className="text-xs text-foreground-secondary">
                    {option.description}
                  </p>
                </div>
                {isSelected && (
                  <motion.div
                    initial={reduceMotion ? false : { scale: 0 }}
                    animate={{ scale: 1 }}
                    className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-white"
                    aria-hidden="true"
                  >
                    <Check size={14} />
                  </motion.div>
                )}
              </button>
            );
          })}
        </div>

        {/* ── Ownership Explanation (appears after selection) ── */}
        <AnimatePresence mode="wait">
          {ownership && (
            <motion.div
              key={formData.relationship}
              initial={reduceMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -4 }}
              transition={{ duration: 0.25 }}
              className="mt-md flex gap-sm rounded-xl border border-trust/20 bg-trust/5 p-md"
              role="status"
              aria-live="polite"
            >
              <Shield
                size={18}
                className="mt-0.5 shrink-0 text-trust"
                aria-hidden="true"
              />
              <div className="min-w-0">
                <p className="text-sm font-bold text-foreground">
                  {ownership.headline}
                </p>
                <p className="mt-0.5 text-xs leading-relaxed text-foreground-secondary">
                  {ownership.detail}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── Management Branching Question (adult relationships only) ── */}
        <AnimatePresence mode="wait">
          {formData.relationship &&
            NEEDS_MANAGEMENT_QUESTION.has(formData.relationship) && (
              <motion.div
                key={`branch-${formData.relationship}`}
                initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -4 }}
                transition={{ duration: 0.25, delay: 0.1 }}
                className="mt-md flex flex-col gap-sm"
              >
                <p className="text-sm font-medium text-foreground">
                  Will they manage their own health records?
                </p>
                <p className="text-xs text-foreground-secondary">
                  This helps us tailor the experience — nothing is permanent,
                  and you can adjust this anytime.
                </p>

                <div
                  className="grid grid-cols-1 gap-sm sm:grid-cols-2"
                  role="radiogroup"
                  aria-label="Record management preference"
                >
                  {/* Independent option */}
                  <button
                    type="button"
                    role="radio"
                    aria-checked={formData.managementPath === "independent"}
                    onClick={() =>
                      setFormData((d) => ({
                        ...d,
                        managementPath: "independent",
                      }))
                    }
                    className={`group flex items-start gap-sm rounded-xl border-2 p-md text-left transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                      formData.managementPath === "independent"
                        ? "border-primary bg-primary/5 shadow-sm"
                        : "border-border/50 hover:border-primary/30 hover:bg-teal-pale/30"
                    }`}
                  >
                    <div
                      className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-colors ${
                        formData.managementPath === "independent"
                          ? "bg-primary text-white"
                          : "bg-muted text-foreground-secondary"
                      }`}
                      aria-hidden="true"
                    >
                      <UserCheck size={18} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-foreground">
                        Yes — they&apos;ll manage their own
                      </p>
                      <p className="mt-0.5 text-[11px] leading-relaxed text-foreground-secondary">
                        They&apos;ll be able to view, upload, and share
                        records on their own terms
                      </p>
                    </div>
                  </button>

                  {/* Managed option */}
                  <button
                    type="button"
                    role="radio"
                    aria-checked={formData.managementPath === "managed"}
                    onClick={() =>
                      setFormData((d) => ({
                        ...d,
                        managementPath: "managed",
                      }))
                    }
                    className={`group flex items-start gap-sm rounded-xl border-2 p-md text-left transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                      formData.managementPath === "managed"
                        ? "border-primary bg-primary/5 shadow-sm"
                        : "border-border/50 hover:border-primary/30 hover:bg-teal-pale/30"
                    }`}
                  >
                    <div
                      className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-colors ${
                        formData.managementPath === "managed"
                          ? "bg-primary text-white"
                          : "bg-muted text-foreground-secondary"
                      }`}
                      aria-hidden="true"
                    >
                      <UserCog size={18} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-foreground">
                        No — I&apos;ll take care of it
                      </p>
                      <p className="mt-0.5 text-[11px] leading-relaxed text-foreground-secondary">
                        You&apos;ll manage records on their behalf, and can
                        invite them to take over whenever they&apos;re ready
                      </p>
                    </div>
                  </button>
                </div>

                {formData.managementPath && (
                  <motion.p
                    initial={reduceMotion ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-[11px] italic text-foreground-secondary"
                    role="status"
                    aria-live="polite"
                  >
                    {formData.managementPath === "independent"
                      ? "Perfect — we\u2019ll set things up so they have full control from the start."
                      : "Understood — you\u2019ll be in the driver\u2019s seat. Handover is always an option down the road."}
                  </motion.p>
                )}
              </motion.div>
            )}
        </AnimatePresence>
      </>
    );
  };

  const renderDetailsStep = () => {
    const selectedRel = formData.relationship
      ? RELATIONSHIP_OPTIONS.find((o) => o.value === formData.relationship)
      : null;
    const avatarInitials =
      (formData.firstName?.[0] ?? "") + (formData.lastName?.[0] ?? "");
    const avatarGradient =
      selectedRel?.gradient ??
      "linear-gradient(135deg, var(--color-primary), var(--color-accent))";
    const AvatarFallbackIcon = selectedRel?.icon ?? User;

    return (
    <div className="flex flex-col gap-lg">
      {/* ── Avatar Upload Slot ── */}
      <div className="flex flex-col items-center gap-xs">
        <div className="group relative">
          <div
            className="flex h-20 w-20 items-center justify-center rounded-full text-lg font-bold text-white shadow-lg transition-transform group-hover:scale-105 motion-reduce:transform-none"
            style={{ background: avatarGradient }}
            aria-hidden="true"
          >
            {avatarInitials.toUpperCase() || (
              <AvatarFallbackIcon size={32} />
            )}
          </div>
          <button
            type="button"
            className="absolute -bottom-0.5 -right-0.5 flex h-7 w-7 items-center justify-center rounded-full border-2 border-card bg-primary text-white shadow-sm transition-all hover:scale-110 motion-reduce:transform-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            aria-label="Upload photo (coming soon)"
            title="Photo upload coming soon"
            onClick={() => {}}
          >
            <Camera size={13} />
          </button>
        </div>
        <p className="text-[11px] text-muted-foreground">
          {avatarInitials
            ? "Photo upload coming soon"
            : "Initials will appear as you type"}
        </p>
      </div>

      <div className="flex flex-col gap-md">
        {/* ── Name fields ── */}
        <div className="grid grid-cols-1 gap-md sm:grid-cols-2">
          <FormField
            id="cp-first-name"
            label="First Name"
            required
            value={formData.firstName}
            onChange={(v) => setFormData((d) => ({ ...d, firstName: v }))}
            onBlur={() => markTouched("firstName")}
            error={visibleErrors.firstName}
            placeholder="e.g. Sophia"
            autoComplete="given-name"
          />
          <FormField
            id="cp-last-name"
            label="Last Name"
            value={formData.lastName}
            onChange={(v) => setFormData((d) => ({ ...d, lastName: v }))}
            onBlur={() => markTouched("lastName")}
            error={visibleErrors.lastName}
            placeholder="e.g. Williams"
            autoComplete="family-name"
          />
        </div>

        <FormField
          id="cp-nickname"
          label="Nickname / Display Name"
          optional
          value={formData.nickname}
          onChange={(v) => setFormData((d) => ({ ...d, nickname: v }))}
          placeholder="e.g. Soph, Grandma Rose"
          hint="How they like to be called — this is what you'll see in the app"
          autoComplete="nickname"
        />

        {/* ── Date of Birth ── */}
        <div>
          <label
            htmlFor="cp-dob"
            className="mb-1 block text-xs font-bold text-foreground-secondary"
          >
            Date of Birth{" "}
            <span className="font-normal text-muted-foreground">(optional)</span>
          </label>
          <input
            id="cp-dob"
            type="date"
            value={formData.dateOfBirth}
            onChange={(e) =>
              setFormData((d) => ({ ...d, dateOfBirth: e.target.value }))
            }
            onBlur={() => markTouched("dateOfBirth")}
            aria-describedby={
              visibleErrors.dateOfBirth ? "cp-dob-error" : "cp-dob-hint"
            }
            aria-invalid={visibleErrors.dateOfBirth ? true : undefined}
            className={`w-full rounded-xl border bg-card px-md py-sm text-sm text-foreground transition-colors focus:outline-none focus:ring-2 ${
              visibleErrors.dateOfBirth
                ? "border-error/60 focus:border-error focus:ring-error/20"
                : "border-border/60 focus:border-primary focus:ring-primary/20"
            }`}
          />
          {visibleErrors.dateOfBirth ? (
            <p
              id="cp-dob-error"
              role="alert"
              className="mt-1 text-[11px] font-medium text-error"
            >
              {visibleErrors.dateOfBirth}
            </p>
          ) : (
            <p
              id="cp-dob-hint"
              className="mt-1 text-[11px] text-muted-foreground"
            >
              Helps with age-appropriate health guidance and record matching
            </p>
          )}
        </div>

        {/* ── Gender ── */}
        <div>
          <span className="mb-1.5 block text-xs font-bold text-foreground-secondary">
            Gender{" "}
            <span className="font-normal text-muted-foreground">(optional)</span>
          </span>
          <div
            className="flex flex-wrap gap-xs"
            role="radiogroup"
            aria-label="Gender"
          >
            {GENDER_OPTIONS.map((opt) => {
              const isSelected = formData.gender === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() =>
                    setFormData((d) => ({
                      ...d,
                      gender: d.gender === opt.value ? "" : opt.value,
                    }))
                  }
                  className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                    isSelected
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border/50 text-foreground-secondary hover:border-primary/30 hover:bg-teal-pale/30"
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* ── ID / Passport ── */}
        <FormField
          id="cp-id-number"
          label="ID / Passport Number"
          optional
          value={formData.idNumber}
          onChange={(v) => setFormData((d) => ({ ...d, idNumber: v }))}
          onBlur={() => markTouched("idNumber")}
          error={visibleErrors.idNumber}
          placeholder="e.g. 9201015009088"
          hint="Encrypted and only visible to you — useful for insurance or provider matching"
          autoComplete="off"
        />

        {/* ── Notes ── */}
        <FormTextarea
          id="cp-notes"
          label="Quick Notes"
          optional
          value={formData.notes}
          onChange={(v) => setFormData((d) => ({ ...d, notes: v }))}
          placeholder="Anything helpful to remember — conditions, preferences, context…"
        />
      </div>

      <TrustMessage
        icon={Shield}
        color="trust"
        text="Everything you enter is encrypted end-to-end. Only required fields are marked — skip anything you don't have handy."
      />
    </div>
    );
  };

  const renderHealthStep = () => (
    <div className="flex flex-col gap-lg">
      <div className="flex flex-col gap-md">
        <div>
          <label
            htmlFor="cp-blood-type"
            className="mb-1 block text-xs font-bold text-foreground-secondary"
          >
            Blood Type
          </label>
          <select
            id="cp-blood-type"
            value={formData.bloodType}
            onChange={(e) =>
              setFormData((d) => ({ ...d, bloodType: e.target.value }))
            }
            className="w-full rounded-xl border border-border/60 bg-card px-md py-sm text-sm text-foreground transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          >
            {BLOOD_TYPES.map((bt) => (
              <option key={bt} value={bt}>
                {bt || "Select blood type…"}
              </option>
            ))}
          </select>
        </div>

        <FormTextarea
          id="cp-allergies"
          label="Known Allergies"
          optional
          value={formData.allergies}
          onChange={(v) => setFormData((d) => ({ ...d, allergies: v }))}
          placeholder="e.g. Penicillin, peanuts, latex…"
          rows={2}
        />
        <FormTextarea
          id="cp-conditions"
          label="Existing Conditions"
          optional
          value={formData.conditions}
          onChange={(v) => setFormData((d) => ({ ...d, conditions: v }))}
          placeholder="e.g. Asthma, diabetes, heart condition…"
          rows={2}
        />
        <FormTextarea
          id="cp-medications"
          label="Current Medications"
          optional
          value={formData.medications}
          onChange={(v) => setFormData((d) => ({ ...d, medications: v }))}
          placeholder="e.g. Ventolin inhaler, Metformin 500mg…"
          rows={2}
        />
      </div>

      <TrustMessage
        icon={HeartPulse}
        color="primary"
        text="Every field here is optional — skip what you don't know. Even a single detail can help a provider make faster, safer decisions."
      />
    </div>
  );

  const renderPermissionsStep = () => (
    <div className="flex flex-col gap-lg">
      <div className="flex flex-col gap-sm">
        <PermissionToggle
          id="perm-view"
          label="View health records"
          description="You can see all records, documents, and health events for this profile"
          checked={formData.canViewRecords}
          onChange={(v) => setFormData((d) => ({ ...d, canViewRecords: v }))}
        />
        <PermissionToggle
          id="perm-share"
          label="Share with providers"
          description="Records can be shared with doctors and healthcare providers when needed"
          checked={formData.canShareWithProvider}
          onChange={(v) =>
            setFormData((d) => ({ ...d, canShareWithProvider: v }))
          }
        />
        <PermissionToggle
          id="perm-emergency"
          label="Emergency access"
          description="Critical health info is available to emergency contacts in urgent situations"
          checked={formData.emergencyAccess}
          onChange={(v) => setFormData((d) => ({ ...d, emergencyAccess: v }))}
        />
        <PermissionToggle
          id="perm-notify"
          label="Notify on changes"
          description="Get notified when new records are uploaded or existing ones are modified"
          checked={formData.notifyOnChanges}
          onChange={(v) => setFormData((d) => ({ ...d, notifyOnChanges: v }))}
        />
      </div>

      <TrustMessage
        icon={KeyRound}
        color="trust"
        text="You're always in control — permissions can be changed at any time from the profile settings. We default to the safest options."
      />
    </div>
  );

  const renderReviewStep = () => {
    const selectedRelationship = formData.relationship
      ? RELATIONSHIP_OPTIONS.find((o) => o.value === formData.relationship)
      : null;
    const RelIcon = selectedRelationship?.icon ?? User;
    const initials =
      (formData.firstName?.[0] ?? "") + (formData.lastName?.[0] ?? "");

    return (
      <div className="flex flex-col gap-lg">
        <Card className="border border-primary/15">
          <CardContent className="flex items-center gap-md">
            <div
              className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white shadow-md"
              style={{
                background:
                  selectedRelationship?.gradient ??
                  "linear-gradient(135deg, var(--color-primary), var(--color-accent))",
              }}
              aria-hidden="true"
            >
              {initials.toUpperCase() || <RelIcon size={24} />}
            </div>
            <div className="min-w-0">
              <p className="text-base font-bold text-foreground">
                {formData.firstName} {formData.lastName}
                {formData.nickname && (
                  <span className="ml-1 text-sm font-normal text-foreground-secondary">
                    ({formData.nickname})
                  </span>
                )}
              </p>
              <p className="text-xs text-foreground-secondary">
                {formData.relationship
                  ? RELATIONSHIP_LABELS[formData.relationship]
                  : ""}
              </p>
              {formData.dateOfBirth && (
                <p className="text-[10px] text-muted-foreground">
                  Born: {formData.dateOfBirth}
                </p>
              )}
            </div>
            <Badge variant="trust" className="ml-auto text-[9px]" dot>
              Protected
            </Badge>
          </CardContent>
        </Card>

        <div className="flex flex-col gap-xs">
          <SummaryRow label="Relationship" value={formData.relationship ? RELATIONSHIP_LABELS[formData.relationship] : "\u2014"} />
          {formData.managementPath && (
            <SummaryRow
              label="Record Management"
              value={MANAGEMENT_PATH_LABELS[formData.managementPath]}
            />
          )}
          <SummaryRow label="First Name" value={formData.firstName || "\u2014"} />
          <SummaryRow label="Last Name" value={formData.lastName || "Not provided"} />
          {formData.nickname && <SummaryRow label="Nickname" value={formData.nickname} />}
          <SummaryRow label="Date of Birth" value={formData.dateOfBirth || "Not provided"} />
          {formData.gender && <SummaryRow label="Gender" value={GENDER_LABELS[formData.gender] || formData.gender} />}
          {formData.idNumber && <SummaryRow label="ID / Passport" value={formData.idNumber} />}
          {formData.bloodType && <SummaryRow label="Blood Type" value={formData.bloodType} />}
          {formData.allergies && <SummaryRow label="Allergies" value={formData.allergies} />}
          {formData.conditions && <SummaryRow label="Conditions" value={formData.conditions} />}
          {formData.medications && <SummaryRow label="Medications" value={formData.medications} />}
          <SummaryRow
            label="Permissions"
            value={[
              formData.canViewRecords && "View",
              formData.canShareWithProvider && "Share",
              formData.emergencyAccess && "Emergency",
              formData.notifyOnChanges && "Notify",
            ]
              .filter(Boolean)
              .join(", ") || "None"}
          />
          {formData.notes && <SummaryRow label="Notes" value={formData.notes} />}
        </div>

        <TrustMessage
          icon={Heart}
          color="primary"
          text="Once created, you'll be able to upload records, track health events, and securely share with caregivers — all in one place."
        />
      </div>
    );
  };

  const stepRenderers = [
    renderRelationshipStep,
    renderDetailsStep,
    renderHealthStep,
    renderPermissionsStep,
    renderReviewStep,
  ];

  /* ── Render ─────────────────────────────────────────────────────── */

  return (
    <Drawer
      open={open}
      onClose={handleClose}
      title="Create Profile"
      description="Add a family member to your health vault."
    >
      <div className="flex h-full flex-col">
        {/* ── Step Progress Indicator ────────────────────────── */}
        <div className="shrink-0 border-b border-border/30 px-md py-md sm:px-lg">
          <StepProgress
            steps={WIZARD_STEPS}
            currentStep={currentStep}
            onStepClick={handleStepClick}
          />
        </div>

        {/* ── Step Content ───────────────────────────────────── */}
        <div className="flex-1 overflow-y-auto px-lg py-lg">
          <motion.div
            key={WIZARD_STEPS[currentStep].id}
            initial={reduceMotion ? false : { opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.2 }}
          >
            <div className="mb-lg">
              <h3 className="text-base font-bold text-foreground">
                {stepContent.title}
              </h3>
              <p className="mt-0.5 text-xs text-foreground-secondary">
                {stepContent.description}
              </p>
            </div>

            {stepRenderers[currentStep]()}
          </motion.div>
        </div>

        {/* ── Footer Navigation ──────────────────────────────── */}
        <div className="shrink-0 border-t border-border/50 px-lg py-md">
          <div className="flex items-center justify-between">
            <Button
              variant="ghost"
              size="sm"
              leftIcon={ArrowLeft}
              onClick={currentStep === 0 ? handleClose : handleBack}
              className="touch-manipulation"
            >
              {currentStep === 0 ? "Cancel" : "Back"}
            </Button>

            <div className="flex items-center gap-sm">
              <span className="text-[10px] text-muted-foreground">
                Step {currentStep + 1} of {WIZARD_STEPS.length}
              </span>
              <Button
                variant="primary"
                size="sm"
                onClick={handleNext}
                disabled={!canAdvance}
                className="touch-manipulation"
              >
                {isLastStep ? "Create Profile" : "Continue"}
                {isLastStep ? (
                  <Check size={14} className="ml-1" />
                ) : (
                  <ArrowRight size={14} className="ml-1" />
                )}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </Drawer>
  );
}

/* ── Shared Sub-components ───────────────────────────────────────────────── */

function FormField({
  id,
  label,
  required,
  optional,
  hint,
  value,
  onChange,
  onBlur,
  placeholder,
  autoComplete,
  error,
}: {
  id: string;
  label: string;
  required?: boolean;
  optional?: boolean;
  hint?: string;
  value: string;
  onChange: (v: string) => void;
  onBlur?: () => void;
  placeholder?: string;
  autoComplete?: string;
  error?: string;
}) {
  const descriptionId = error
    ? `${id}-error`
    : hint
      ? `${id}-hint`
      : undefined;

  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-xs font-bold text-foreground-secondary">
        {label}{" "}
        {required && <span className="text-error">*</span>}
        {optional && <span className="font-normal text-muted-foreground">(optional)</span>}
      </label>
      <input
        id={id}
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlur}
        placeholder={placeholder}
        autoComplete={autoComplete}
        aria-describedby={descriptionId}
        aria-invalid={error ? true : undefined}
        className={`w-full rounded-xl border bg-card px-md py-sm text-sm text-foreground placeholder:text-muted-foreground transition-colors focus:outline-none focus:ring-2 ${
          error
            ? "border-error/60 focus:border-error focus:ring-error/20"
            : "border-border/60 focus:border-primary focus:ring-primary/20"
        }`}
      />
      {error ? (
        <p id={`${id}-error`} role="alert" className="mt-1 text-[11px] font-medium text-error">
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="mt-1 text-[11px] text-muted-foreground">{hint}</p>
      ) : null}
    </div>
  );
}

function FormTextarea({
  id,
  label,
  optional,
  value,
  onChange,
  placeholder,
  rows = 3,
}: {
  id: string;
  label: string;
  optional?: boolean;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  rows?: number;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-xs font-bold text-foreground-secondary">
        {label}{" "}
        {optional && <span className="font-normal text-muted-foreground">(optional)</span>}
      </label>
      <textarea
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={rows}
        className="w-full resize-none rounded-xl border border-border/60 bg-card px-md py-sm text-sm text-foreground placeholder:text-muted-foreground transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
      />
    </div>
  );
}

function PermissionToggle({
  id,
  label,
  description,
  checked,
  onChange,
}: {
  id: string;
  label: string;
  description: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <label
      htmlFor={id}
      className="flex cursor-pointer items-center gap-md rounded-xl border border-border/50 p-md transition-colors hover:bg-teal-pale/20"
    >
      <div className="min-w-0 flex-1">
        <p className="text-sm font-bold text-foreground">{label}</p>
        <p className="text-xs text-foreground-secondary">{description}</p>
      </div>
      <div className="relative shrink-0">
        <input
          id={id}
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          className="peer sr-only"
        />
        <div className="h-6 w-11 rounded-full bg-border/60 transition-colors peer-checked:bg-primary peer-focus-visible:ring-2 peer-focus-visible:ring-primary/40 peer-focus-visible:ring-offset-2" />
        <div className="absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white shadow-sm transition-transform peer-checked:translate-x-5" />
      </div>
    </label>
  );
}

function TrustMessage({
  icon: Icon,
  color,
  text,
}: {
  icon: React.ComponentType<{ size?: number; className?: string }>;
  color: "trust" | "primary";
  text: string;
}) {
  return (
    <div
      className={`flex items-start gap-xs rounded-lg px-md py-sm ${
        color === "trust" ? "bg-trust/5" : "bg-primary/5"
      }`}
    >
      <Icon
        size={14}
        className={`mt-0.5 shrink-0 ${color === "trust" ? "text-trust" : "text-primary"}`}
        aria-hidden="true"
      />
      <p className="text-[11px] leading-relaxed text-foreground-secondary">
        {text}
      </p>
    </div>
  );
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-start justify-between gap-md rounded-lg border border-border/30 px-md py-sm">
      <span className="text-[11px] font-bold text-muted-foreground">
        {label}
      </span>
      <span className="text-right text-xs text-foreground">
        {value}
      </span>
    </div>
  );
}
