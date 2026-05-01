"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";

import { Button, buttonVariants } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import { fadeInUp } from "@/lib/motion";

import {
  INDEPENDENT_TRANSFER_COPY,
  type IndependentTransferPageVariant,
} from "./independent-transfer-copy";

interface IndependentTransferPageContentProps {
  variant: IndependentTransferPageVariant;
  /** Long body for the hero when variant is `placeholder`. */
  placeholderBody: string;
  backHref: string;
}

/**
 * Client-only: motion entrance + disabled primary (placeholder) and aria-live
 * for stub messaging (PD-941 / reduced-motion from framer).
 */
export default function IndependentTransferPageContent({
  variant,
  placeholderBody,
  backHref,
}: IndependentTransferPageContentProps) {
  const reduce = useReducedMotion();
  const initial = reduce ? "visible" : "hidden";
  const regionLabel =
    variant === "notApplicable"
      ? INDEPENDENT_TRANSFER_COPY.aria.notApplicablePage
      : INDEPENDENT_TRANSFER_COPY.aria.page;

  if (variant === "notApplicable") {
    return (
      <section aria-label={INDEPENDENT_TRANSFER_COPY.aria.notApplicablePage}>
        <motion.div initial={initial} animate="visible" variants={fadeInUp}>
          <Card className="border-l-4 border-l-secondary/40 bg-surface-mint/40">
            <CardContent className="flex flex-col gap-md p-lg sm:p-xl">
              <h2 className="text-lg font-bold tracking-tight text-foreground sm:text-xl">
                {INDEPENDENT_TRANSFER_COPY.notApplicable.title}
              </h2>
              <p className="text-sm leading-relaxed text-foreground-secondary">
                {INDEPENDENT_TRANSFER_COPY.notApplicable.body}
              </p>
              <div>
                <Link
                  href={backHref}
                  className={buttonVariants({
                    variant: "primary",
                    size: "lg",
                    className: "inline-flex min-h-12 min-w-44 justify-center",
                  })}
                >
                  {INDEPENDENT_TRANSFER_COPY.notApplicable.backCta}
                </Link>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </section>
    );
  }

  return (
    <section
      className="flex flex-col gap-lg"
      role="region"
      aria-label={regionLabel}
    >
      <motion.div initial={initial} animate="visible" variants={fadeInUp}>
        <Card className="border-l-4 border-l-primary/30 overflow-hidden">
          <CardContent className="flex flex-col gap-md p-lg sm:p-xl">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              {INDEPENDENT_TRANSFER_COPY.eyebrow}
            </p>
            <h2 className="text-lg font-bold tracking-tight text-foreground sm:text-xl">
              {INDEPENDENT_TRANSFER_COPY.heroTitle}
            </h2>
            <p className="text-sm leading-relaxed text-foreground-secondary">
              {placeholderBody}
            </p>
            <p className="text-xs font-medium text-muted-foreground">
              {INDEPENDENT_TRANSFER_COPY.comingSoon}
            </p>
            <div className="flex flex-col gap-sm border-t border-border/60 pt-md">
              <Button
                type="button"
                variant="primary"
                size="lg"
                disabled
                className="min-h-12 w-full max-w-sm sm:self-start"
                aria-describedby="transfer-setup-helper transfer-stub-live"
                aria-label={INDEPENDENT_TRANSFER_COPY.aria.primaryCtaDisabled}
              >
                {INDEPENDENT_TRANSFER_COPY.primaryCta}
              </Button>
              <p
                id="transfer-setup-helper"
                className="text-xs leading-relaxed text-foreground-secondary"
              >
                {INDEPENDENT_TRANSFER_COPY.primaryCtaHelper}
              </p>
            </div>
            <p
              id="transfer-stub-live"
              role="status"
              aria-live="polite"
              className="rounded-md bg-muted/40 px-3 py-2 text-xs leading-relaxed text-foreground-secondary"
            >
              {INDEPENDENT_TRANSFER_COPY.stubAnnouncement}
            </p>
            <p className="text-xs leading-relaxed text-muted-foreground">
              {INDEPENDENT_TRANSFER_COPY.secondaryNote}
            </p>
          </CardContent>
        </Card>
      </motion.div>
    </section>
  );
}
