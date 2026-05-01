"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Clock,
  Heart,
  type LucideIcon,
  Pill,
  Upload,
  Users,
} from "lucide-react";
import Link from "next/link";

import { Badge } from "@/components/ui/Badge";
import { Card, CardContent } from "@/components/ui/Card";
import { ROUTES } from "@/config/routes";
import { fadeInUp, stagger } from "@/lib/motion";

/* ── Summary card config ───────────────────────────────────────────────── */

interface SummaryCardShell {
  id: string;
  title: string;
  value: string;
  detail: string;
  icon: LucideIcon;
  href: string;
  iconBg: string;
  iconColor: string;
  hoverBorder: string;
  badge?: { text: string; variant: "success" | "warning" | "info" | "error" | "outline" };
  trend?: { direction: "up" | "down" | "flat"; label: string };
}

/**
 * Placeholder data for the five summary card shells.
 *
 * **Replacing with real data (future):**
 * 1. Swap each `value` / `detail` / `badge` with API-driven state
 * 2. Keep the same interface — the component renders whatever is passed
 * 3. Optionally accept `SummaryCardShell[]` as a prop instead of this constant
 */
const SUMMARY_CARD_SHELLS: SummaryCardShell[] = [
  {
    id: "active-profiles",
    title: "Active Profiles",
    value: "4",
    detail: "You + 3 family members",
    icon: Users,
    href: ROUTES.familyVault,
    iconBg: "bg-trust/10",
    iconColor: "text-trust",
    hoverBorder: "group-hover:border-trust/25",
    badge: { text: "All Verified", variant: "success" },
  },
  {
    id: "pending-requests",
    title: "Pending Requests",
    value: "2",
    detail: "Awaiting provider response",
    icon: Clock,
    href: ROUTES.requests,
    iconBg: "bg-warning/10",
    iconColor: "text-warning",
    hoverBorder: "group-hover:border-warning/25",
    badge: { text: "In Progress", variant: "warning" },
    trend: { direction: "down", label: "1 fewer than last week" },
  },
  {
    id: "recent-uploads",
    title: "Recent Uploads",
    value: "12",
    detail: "3 new this week",
    icon: Upload,
    href: ROUTES.uploads,
    iconBg: "bg-primary/10",
    iconColor: "text-primary",
    hoverBorder: "group-hover:border-primary/25",
    trend: { direction: "up", label: "+3 this week" },
  },
  {
    id: "medication-reminders",
    title: "Medication Reminders",
    value: "3",
    detail: "Lisinopril due at 8 PM",
    icon: Pill,
    href: ROUTES.prescriptions,
    iconBg: "bg-accent/10",
    iconColor: "text-accent",
    hoverBorder: "group-hover:border-accent/25",
    badge: { text: "Next: Today", variant: "info" },
  },
  {
    id: "linked-providers",
    title: "Linked Providers",
    value: "5",
    detail: "2 hospitals, 2 clinics, 1 lab",
    icon: Heart,
    href: ROUTES.providers,
    iconBg: "bg-secondary/10",
    iconColor: "text-secondary",
    hoverBorder: "group-hover:border-secondary/25",
  },
];

/* ── Component ─────────────────────────────────────────────────────────── */

export default function DashboardSummaryCards() {
  const reduceMotion = useReducedMotion();

  return (
    <motion.section
      aria-label="Dashboard summary"
      variants={stagger(70)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-40px" }}
      className="mb-0 pl-[max(0px,env(safe-area-inset-left))] pr-[max(0px,env(safe-area-inset-right))]"
    >
      <motion.div variants={fadeInUp} className="mb-md">
        <h2 className="font-display text-lg font-bold text-foreground">
          At a Glance
        </h2>
        <p className="mt-0.5 font-sans text-xs text-muted-foreground">
          Key metrics across your health ecosystem.
        </p>
      </motion.div>

      <motion.div
        variants={fadeInUp}
        role="list"
        className="grid gap-md grid-cols-1 min-[400px]:grid-cols-2 sm:grid-cols-3 lg:grid-cols-5"
      >
        {SUMMARY_CARD_SHELLS.map((card) => {
          const Icon = card.icon;
          return (
            <motion.div
              key={card.id}
              role="listitem"
              variants={fadeInUp}
              whileHover={
                reduceMotion
                  ? undefined
                  : { y: -4, transition: { type: "spring", stiffness: 300, damping: 20 } }
              }
              className="touch-manipulation"
            >
              <Link
                href={card.href}
                className="group block h-full rounded-card outline-offset-2 focus-visible:outline-2 focus-visible:outline-primary"
                aria-label={`${card.title}: ${card.value} — ${card.detail}`}
              >
                <Card
                  className={`flex h-full flex-col border border-transparent transition-all duration-300 group-hover:border-border/80 group-focus-visible:border-border/80 ${card.hoverBorder}`}
                >
                  <CardContent className="flex flex-1 flex-col gap-tight">
                    {/* Header: icon + title */}
                    <div className="flex items-center justify-between gap-xs">
                      <div className="flex min-w-0 items-center gap-xs">
                        <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${card.iconBg} transition-transform duration-300 group-hover:scale-110`}>
                          <Icon size={16} className={card.iconColor} aria-hidden="true" />
                        </div>
                        <span className="truncate text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                          {card.title}
                        </span>
                      </div>
                      <ArrowUpRight
                        size={12}
                        className="shrink-0 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
                        aria-hidden="true"
                      />
                    </div>

                    {/* Value */}
                    <p className="text-2xl font-bold text-foreground">{card.value}</p>

                    {/* Detail + badge */}
                    <p className="line-clamp-2 text-xs text-foreground-secondary">{card.detail}</p>

                    {card.badge && (
                      <Badge variant={card.badge.variant} className="mt-xs w-fit">
                        {card.badge.text}
                      </Badge>
                    )}

                    {card.trend && (
                      <p className="mt-xs text-[10px] font-medium text-muted-foreground">
                        {card.trend.label}
                      </p>
                    )}
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          );
        })}
      </motion.div>
    </motion.section>
  );
}
