"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  Filter,
  type LucideIcon,
  Shield,
  SlidersHorizontal,
  UserPlus,
} from "lucide-react";
import Image from "next/image";
import { type ReactNode, useCallback, useState } from "react";

import familyVaultHeroImage from "@/assets/images4.jpeg";

import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { SearchInput } from "@/components/ui/SearchInput";
import { fadeInUp, stagger } from "@/lib/motion";

/* ── Props ───────────────────────────────────────────────────────────────── */

export interface FamilyVaultHeaderProps {
  title?: string;
  subtitle?: string;
  ctaLabel?: string;
  ctaIcon?: LucideIcon;
  onCtaClick?: () => void;
  showSearch?: boolean;
  searchPlaceholder?: string;
  searchValue?: string;
  onSearchChange?: (value: string) => void;
  showFilters?: boolean;
  onFilterClick?: () => void;
  onSortClick?: () => void;
  actions?: ReactNode;
}

/* ── Component ───────────────────────────────────────────────────────────── */

export default function FamilyVaultHeader({
  title = "Family Vault",
  subtitle = "Your family health command center — every member, every record, one secure place.",
  ctaLabel = "Add Profile",
  ctaIcon: CtaIcon = UserPlus,
  onCtaClick,
  showSearch = true,
  searchPlaceholder = "Search family profiles…",
  searchValue: controlledSearch,
  onSearchChange,
  showFilters = true,
  onFilterClick,
  onSortClick,
  actions,
}: FamilyVaultHeaderProps) {
  const reduceMotion = useReducedMotion();

  const [internalSearch, setInternalSearch] = useState("");
  const searchValue = controlledSearch ?? internalSearch;
  const handleSearchChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const val = e.target.value;
      if (onSearchChange) {
        onSearchChange(val);
      } else {
        setInternalSearch(val);
      }
    },
    [onSearchChange],
  );
  const handleSearchClear = useCallback(() => {
    if (onSearchChange) {
      onSearchChange("");
    } else {
      setInternalSearch("");
    }
  }, [onSearchChange]);

  return (
    <motion.section
      aria-label="Family Vault header"
      variants={stagger(80)}
      initial="hidden"
      animate="visible"
      className="mb-xl"
    >
      <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
        Health hub
      </p>
      {/* ── Row 1: Identity + Primary CTA ─────────────────────────────── */}
      <motion.div
        variants={fadeInUp}
        className="flex flex-col gap-md sm:flex-row sm:items-start sm:justify-between"
      >
        {/* Left — Icon + Title + Subtitle */}
        <div className="flex min-w-0 items-start gap-sm sm:items-center sm:gap-md">
          <motion.div
            className="relative shrink-0"
            whileHover={reduceMotion ? undefined : { scale: 1.05 }}
            transition={{ type: "spring", stiffness: 400, damping: 20 }}
          >
            <div
              className="absolute -inset-[3px] rounded-2xl opacity-70"
              style={{
                background:
                  "linear-gradient(135deg, var(--color-trust), var(--color-primary), var(--color-accent))",
              }}
              aria-hidden="true"
            />
            <div className="relative h-12 w-12 overflow-hidden rounded-2xl bg-trust/10 shadow-lg sm:h-16 sm:w-16">
              <Image
                src={familyVaultHeroImage}
                alt=""
                fill
                className="object-cover"
                sizes="64px"
                priority
              />
            </div>
          </motion.div>

          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-sm">
              <h1 className="text-xl font-bold text-foreground sm:text-2xl lg:text-[1.65rem]">
                <span className="bg-gradient-to-r from-trust via-primary to-accent bg-clip-text text-transparent">
                  {title}
                </span>
              </h1>
              <Badge variant="trust" dot>
                Protected
              </Badge>
            </div>
            <p className="mt-xs text-sm text-foreground-secondary">{subtitle}</p>
          </div>
        </div>

        {/* Right — CTA + encryption badge */}
        <motion.div
          variants={fadeInUp}
          className="flex w-full shrink-0 flex-wrap items-center gap-sm sm:w-auto"
        >
          {actions}

          <Button
            variant="primary"
            leftIcon={CtaIcon}
            onClick={onCtaClick}
            className="min-h-11 w-full touch-manipulation sm:w-auto"
          >
            {ctaLabel}
          </Button>

          <div className="flex w-full items-center justify-center gap-xs rounded-lg bg-trust/5 px-tight py-xs sm:w-auto">
            <Shield size={14} className="text-trust" aria-hidden="true" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-trust">
              HIPAA-Grade Encryption
            </span>
          </div>
        </motion.div>
      </motion.div>

      {/* ── Row 2: Search + Filter / Sort Toolbar ─────────────────────── */}
      {(showSearch || showFilters) && (
        <motion.div
          variants={fadeInUp}
          className="mt-lg flex flex-col gap-sm sm:flex-row sm:items-center sm:justify-between"
        >
          {/* Search */}
          {showSearch && (
            <div className="w-full md:max-w-md lg:max-w-lg">
              <SearchInput
                value={searchValue}
                onChange={handleSearchChange}
                onClear={handleSearchClear}
                placeholder={searchPlaceholder}
                aria-label="Search family profiles"
              />
            </div>
          )}

          {/* Filter + Sort */}
          {showFilters && (
            <div className="flex w-full flex-wrap items-center gap-sm sm:w-auto">
              <Button
                variant="outline"
                size="sm"
                leftIcon={Filter}
                onClick={onFilterClick}
                className="min-h-11 flex-1 touch-manipulation sm:flex-none"
              >
                Filter
              </Button>
              <Button
                variant="ghost"
                size="sm"
                leftIcon={SlidersHorizontal}
                onClick={onSortClick}
                className="min-h-11 flex-1 touch-manipulation sm:flex-none"
              >
                Sort
              </Button>
            </div>
          )}
        </motion.div>
      )}
    </motion.section>
  );
}
