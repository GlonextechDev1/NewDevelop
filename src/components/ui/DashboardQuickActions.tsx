"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Clock,
  type LucideIcon,
  Send,
  Share2,
  Upload,
  UserPlus,
} from "lucide-react";
import Link from "next/link";

import { Card, CardContent } from "@/components/ui/Card";
import { ROUTES, uploadsHref } from "@/config/routes";
import { fadeInUp, stagger } from "@/lib/motion";

/* ── Quick Action config ───────────────────────────────────────────────── */

interface QuickAction {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  href?: string;
  iconBg: string;
  iconColor: string;
  hoverBorder: string;
}

const QUICK_ACTION_CARDS: QuickAction[] = [
  {
    id: "upload",
    title: "Upload Record",
    description: "Add lab results, imaging, prescriptions or any medical document to your vault.",
    icon: Upload,
    href: uploadsHref({ startUpload: true }),
    iconBg: "bg-primary/10",
    iconColor: "text-primary",
    hoverBorder: "group-hover:border-primary/25",
  },
  {
    id: "add-member",
    title: "Add Family Member",
    description: "Create a profile for a dependent or family member you manage.",
    icon: UserPlus,
    iconBg: "bg-trust/10",
    iconColor: "text-trust",
    hoverBorder: "group-hover:border-trust/25",
  },
  {
    id: "request",
    title: "Request Records",
    description: "Ask a hospital, clinic or lab to send records directly to your vault.",
    icon: Send,
    href: ROUTES.requests,
    iconBg: "bg-accent/12",
    iconColor: "text-accent",
    hoverBorder: "group-hover:border-accent/25",
  },
  {
    id: "share",
    title: "Share Records",
    description: "Send a secure, time-limited summary to a provider or specialist.",
    icon: Share2,
    href: ROUTES.shares,
    iconBg: "bg-secondary/10",
    iconColor: "text-secondary",
    hoverBorder: "group-hover:border-secondary/25",
  },
  {
    id: "timeline",
    title: "View Timeline",
    description: "See your full health journey — visits, results and milestones in one view.",
    icon: Clock,
    href: ROUTES.timeline,
    iconBg: "bg-warning/10",
    iconColor: "text-warning",
    hoverBorder: "group-hover:border-warning/25",
  },
];

/* ── Component ─────────────────────────────────────────────────────────── */

export interface DashboardQuickActionsProps {
  onAddMember?: () => void;
}

export default function DashboardQuickActions({
  onAddMember,
}: DashboardQuickActionsProps = {}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.section
      aria-label="Quick actions"
      variants={stagger(60)}
      initial="hidden"
      animate="visible"
      className="mb-0 pl-[max(0px,env(safe-area-inset-left))] pr-[max(0px,env(safe-area-inset-right))]"
    >
      <motion.div variants={fadeInUp} className="mb-md flex items-end justify-between">
        <div>
          <h2 className="font-display text-lg font-bold text-foreground">
            Quick Actions
          </h2>
          <p className="mt-0.5 font-sans text-xs text-muted-foreground">
            Common tasks — one tap away.
          </p>
        </div>
      </motion.div>

      <motion.div
        variants={fadeInUp}
        role="list"
        className="grid gap-md grid-cols-1 min-[400px]:grid-cols-2 sm:grid-cols-3 lg:grid-cols-5"
      >
        {QUICK_ACTION_CARDS.map((action) => {
          const Icon = action.icon;
          const isActionable = action.id === "add-member" && onAddMember;

          const cardContent = (
            <Card
              className={`flex h-full flex-col border border-transparent transition-all duration-300 group-hover:border-border/80 group-focus-visible:border-border/80 ${action.hoverBorder}`}
            >
              <CardContent className="flex flex-1 flex-col gap-tight">
                <motion.div
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${action.iconBg} ${action.iconColor}`}
                  whileHover={
                    reduceMotion
                      ? undefined
                      : { rotate: [0, -8, 8, -4, 0], transition: { duration: 0.5 } }
                  }
                >
                  <Icon size={20} aria-hidden="true" />
                </motion.div>

                <h3 className="font-display text-sm font-bold text-foreground transition-colors duration-200 group-hover:text-primary">
                  {action.title}
                </h3>

                <p className="line-clamp-3 flex-1 text-xs leading-relaxed text-foreground-secondary">
                  {action.description}
                </p>

                <span
                  className="mt-xs inline-flex items-center gap-xs text-xs font-semibold text-primary opacity-0 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0.5 group-focus-visible:opacity-100"
                  aria-hidden="true"
                >
                  Go
                  <ArrowRight size={12} />
                </span>
              </CardContent>
            </Card>
          );

          return (
            <motion.div
              key={action.id}
              role="listitem"
              variants={fadeInUp}
              whileHover={
                reduceMotion
                  ? undefined
                  : { y: -5, transition: { type: "spring", stiffness: 300, damping: 20 } }
              }
              className="touch-manipulation"
            >
              {isActionable ? (
                <button
                  type="button"
                  onClick={onAddMember}
                  className="group block h-full w-full rounded-card text-left outline-offset-2 focus-visible:outline-2 focus-visible:outline-primary"
                  aria-label={`${action.title} — ${action.description}`}
                >
                  {cardContent}
                </button>
              ) : (
                <Link
                  href={action.href ?? "#"}
                  className="group block h-full rounded-card outline-offset-2 focus-visible:outline-2 focus-visible:outline-primary"
                  aria-label={`${action.title} — ${action.description}`}
                >
                  {cardContent}
                </Link>
              )}
            </motion.div>
          );
        })}
      </motion.div>
    </motion.section>
  );
}
