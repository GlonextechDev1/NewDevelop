"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  AlertTriangle,
  CalendarPlus,
  FileUp,
  Pill,
  Share2,
  Stethoscope,
} from "lucide-react";
import Link from "next/link";

import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import { ROUTES } from "@/config/routes";
import { fadeInUp, stagger } from "@/lib/motion";
import { getFirstName, getGreeting, getInitials } from "@/lib/utils";
import { useAuth } from "@/providers/AuthProvider";

/* ── Quick Actions ─────────────────────────────────────────────────────── */

const QUICK_ACTIONS = [
  {
    label: "Upload Document",
    icon: FileUp,
    href: ROUTES.uploads,
    variant: "secondary" as const,
  },
  {
    label: "New Request",
    icon: CalendarPlus,
    href: ROUTES.requests,
    variant: "outline" as const,
  },
  {
    label: "Share Summary",
    icon: Share2,
    href: ROUTES.shares,
    variant: "primary" as const,
  },
];

/* ── Summary Status ────────────────────────────────────────────────────── */

const SUMMARY_CARDS = [
  {
    label: "Latest Visit",
    icon: Stethoscope,
    value: "General GP",
    detail: "June 10, 2024",
    badge: { text: "Follow-up", variant: "info" as const },
    accentClass: "text-primary",
    iconBg: "bg-primary/10",
    borderAccent: "group-hover:border-primary/30",
  },
  {
    label: "Active Meds",
    icon: Pill,
    value: "3",
    detail: "Lisinopril, Atorvastatin, Metformin",
    badge: null,
    accentClass: "text-accent",
    iconBg: "bg-accent/10",
    borderAccent: "group-hover:border-accent/30",
  },
  {
    label: "Allergies",
    icon: AlertTriangle,
    value: "Penicillin",
    detail: "Severe — Anaphylaxis",
    badge: { text: "Critical", variant: "error" as const },
    accentClass: "text-error",
    iconBg: "bg-error/8",
    borderAccent: "group-hover:border-error/30",
  },
];

/* ── Component ─────────────────────────────────────────────────────────── */

export default function DashboardHeader() {
  const { user } = useAuth();
  const reduceMotion = useReducedMotion();

  const displayName = user?.name ?? "there";
  const firstName = getFirstName(displayName);
  const initials = user ? getInitials(user.name) : "?";

  return (
    <motion.section
      aria-label="Dashboard header"
      variants={stagger(80)}
      initial="hidden"
      animate="visible"
      className="mb-xl pl-[max(0px,env(safe-area-inset-left))] pr-[max(0px,env(safe-area-inset-right))]"
    >
      {/* ── Row 1: Welcome + Profile + Quick Actions ─────────────────── */}
      <motion.div
        variants={fadeInUp}
        className="mb-lg flex flex-col gap-md sm:flex-row sm:items-center sm:justify-between"
      >
        {/* Left — avatar + greeting */}
        <div className="flex min-w-0 items-center gap-md">
          {/* Avatar with gradient ring */}
          <motion.div
            className="relative shrink-0 touch-manipulation"
            whileHover={reduceMotion ? undefined : { scale: 1.05 }}
            transition={{ type: "spring", stiffness: 400, damping: 20 }}
          >
            <div
              className="absolute -inset-[3px] rounded-full opacity-80"
              style={{
                background: "linear-gradient(135deg, var(--color-primary), var(--color-accent), var(--color-trust))",
              }}
              aria-hidden="true"
            />
            <div
              className="relative flex h-12 w-12 items-center justify-center rounded-full bg-secondary text-sm font-bold text-white shadow-lg sm:h-14 sm:w-14 sm:text-base"
              aria-hidden="true"
            >
              {initials}
            </div>
          </motion.div>

          <div className="min-w-0">
            <h1 className="truncate text-xl font-bold text-foreground sm:text-2xl lg:text-[1.65rem]">
              {getGreeting()},{" "}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                {firstName}
              </span>
            </h1>
            <p className="mt-0.5 truncate text-sm text-muted-foreground">
              Your health ecosystem is secure and up to date.
            </p>
          </div>
        </div>

        {/* Right — Quick Action Buttons */}
        <motion.div
          variants={fadeInUp}
          className="flex shrink-0 flex-wrap items-center gap-sm"
        >
          {QUICK_ACTIONS.map((action) => (
            <Button
              key={action.label}
              variant={action.variant}
              size="sm"
              leftIcon={action.icon}
              className="touch-manipulation"
              asChild
            >
              <Link href={action.href}>{action.label}</Link>
            </Button>
          ))}
        </motion.div>
      </motion.div>

      {/* ── Row 2: Summary Status Cards ──────────────────────────────── */}
      <motion.div
        variants={fadeInUp}
        className="grid gap-md sm:grid-cols-2 lg:grid-cols-3"
      >
        {SUMMARY_CARDS.map((card) => {
          const Icon = card.icon;
          return (
            <motion.div
              key={card.label}
              variants={fadeInUp}
              whileHover={
                reduceMotion
                  ? undefined
                  : { y: -4, transition: { type: "spring", stiffness: 300, damping: 20 } }
              }
              className="group touch-manipulation"
            >
              <Card className={`h-full border border-transparent transition-all duration-300 hover:shadow-md ${card.borderAccent}`}>
                <CardContent className="flex flex-col gap-tight">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-xs text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                      <div className={`flex h-7 w-7 items-center justify-center rounded-lg ${card.iconBg} transition-transform duration-300 group-hover:scale-110`}>
                        <Icon size={14} className={card.accentClass} />
                      </div>
                      <span className="ml-xs">{card.label}</span>
                    </div>
                  </div>
                  <p className="text-2xl font-bold text-foreground">{card.value}</p>
                  <p className="line-clamp-2 text-xs text-foreground-secondary">{card.detail}</p>
                  {card.badge && (
                    <Badge variant={card.badge.variant} className="mt-xs w-fit">
                      {card.badge.text}
                    </Badge>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </motion.div>
    </motion.section>
  );
}
