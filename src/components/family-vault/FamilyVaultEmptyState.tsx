"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Heart, type LucideIcon, Shield, UserPlus } from "lucide-react";
import Image, { type StaticImageData } from "next/image";

import familyVaultHeroImage from "@/assets/images4.jpeg";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import { fadeInUp, stagger } from "@/lib/motion";

/* ── Props ───────────────────────────────────────────────────────────────── */

export interface FamilyVaultEmptyStateProps {
  onCreateProfile?: () => void;
}

/* ── Trust Points ────────────────────────────────────────────────────────── */

type TrustPoint =
  | { kind: "icon"; icon: LucideIcon; text: string }
  | { kind: "image"; image: StaticImageData; text: string };

const TRUST_POINTS: TrustPoint[] = [
  { kind: "icon", icon: Shield, text: "HIPAA-grade encryption on every record" },
  {
    kind: "image",
    image: familyVaultHeroImage,
    text: "Manage care for your entire family",
  },
  { kind: "icon", icon: Heart, text: "Built for families who take health seriously" },
];

function TrustPointLeading({ point }: { point: TrustPoint }) {
  if (point.kind === "icon") {
    const Icon = point.icon;
    return (
      <Icon size={14} className="shrink-0 text-trust" aria-hidden="true" />
    );
  }
  return (
    <span className="relative block h-3.5 w-3.5 shrink-0 overflow-hidden rounded-sm ring-1 ring-trust/20">
      <Image
        src={point.image}
        alt=""
        fill
        className="object-cover"
        sizes="14px"
      />
    </span>
  );
}

/* ── Component ───────────────────────────────────────────────────────────── */

export default function FamilyVaultEmptyState({
  onCreateProfile,
}: FamilyVaultEmptyStateProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      variants={stagger(100)}
      initial="hidden"
      animate="visible"
      className="flex flex-col items-center py-xl text-center"
    >
      {/* ── Icon ──────────────────────────────────────────────────── */}
      <motion.div
        variants={fadeInUp}
        className="relative mb-lg"
      >
        <div
          className="absolute -inset-2 rounded-3xl opacity-50 blur-md"
          style={{
            background:
              "linear-gradient(135deg, var(--color-trust), var(--color-primary), var(--color-accent))",
          }}
          aria-hidden="true"
        />
        <motion.div
          className="relative h-20 w-20 overflow-hidden rounded-3xl bg-trust/10 shadow-lg"
          whileHover={reduceMotion ? undefined : { scale: 1.05, rotate: 2 }}
          transition={{ type: "spring", stiffness: 400, damping: 20 }}
        >
          <Image
            src={familyVaultHeroImage}
            alt=""
            fill
            className="object-cover"
            sizes="80px"
            priority
          />
        </motion.div>
      </motion.div>

      {/* ── Headline ──────────────────────────────────────────────── */}
      <motion.h2
        variants={fadeInUp}
        className="text-xl font-bold text-foreground sm:text-2xl"
      >
        <span className="bg-gradient-to-r from-trust via-primary to-accent bg-clip-text text-transparent">
          Your Family Vault is Ready
        </span>
      </motion.h2>

      {/* ── Explanation ───────────────────────────────────────────── */}
      <motion.p
        variants={fadeInUp}
        className="mx-auto mt-sm max-w-md text-sm leading-relaxed text-foreground-secondary"
      >
        Your Family Vault is a secure, personal space to manage health records
        for everyone you care about — from children to elderly parents. Add your
        first profile to get started.
      </motion.p>

      {/* ── CTA ───────────────────────────────────────────────────── */}
      <motion.div variants={fadeInUp} className="mt-lg">
        <Button
          variant="primary"
          size="lg"
          leftIcon={UserPlus}
          onClick={onCreateProfile}
          className="touch-manipulation shadow-lg"
        >
          Add Your First Profile
        </Button>
      </motion.div>

      {/* ── Trust Points ──────────────────────────────────────────── */}
      <motion.div
        variants={fadeInUp}
        className="mt-xl w-full max-w-lg"
      >
        <Card className="border border-trust/10">
          <CardContent className="flex flex-col gap-sm sm:flex-row sm:items-center sm:justify-center sm:gap-lg">
            {TRUST_POINTS.map((point) => (
              <div key={point.text} className="flex items-center gap-xs">
                <TrustPointLeading point={point} />
                <span className="text-[11px] font-medium text-foreground-secondary">
                  {point.text}
                </span>
              </div>
            ))}
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  );
}
