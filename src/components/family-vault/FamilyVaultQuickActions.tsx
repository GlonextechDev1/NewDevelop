"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ClipboardCheck,
  type LucideIcon,
  Share2,
  Upload,
  UserPlus,
} from "lucide-react";
import Link from "next/link";

import { Card, CardContent } from "@/components/ui/Card";
import { ROUTES } from "@/config/routes";
import { fadeInUp, stagger } from "@/lib/motion";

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

const QUICK_ACTIONS: QuickAction[] = [
  {
    id: "add-member",
    title: "Add Family Member",
    description:
      "Create a new profile for a dependent, spouse, or elderly parent.",
    icon: UserPlus,
    iconBg: "bg-trust/10",
    iconColor: "text-trust",
    hoverBorder: "group-hover:border-trust/25",
  },
  {
    id: "upload",
    title: "Upload Records",
    description: "Add lab results, imaging, or prescriptions to any profile.",
    icon: Upload,
    href: ROUTES.uploads,
    iconBg: "bg-primary/10",
    iconColor: "text-primary",
    hoverBorder: "group-hover:border-primary/25",
  },
  {
    id: "check-in",
    title: "Start Check-In",
    description: "Log a health note, symptom, or wellness entry for a member.",
    icon: ClipboardCheck,
    href: ROUTES.timeline,
    iconBg: "bg-accent/10",
    iconColor: "text-accent",
    hoverBorder: "group-hover:border-accent/25",
  },
  {
    id: "share",
    title: "Share with Caregiver",
    description:
      "Send a secure, time-limited health summary to a provider or caregiver.",
    icon: Share2,
    href: ROUTES.shares,
    iconBg: "bg-secondary/10",
    iconColor: "text-secondary",
    hoverBorder: "group-hover:border-secondary/25",
  },
];

export interface FamilyVaultQuickActionsProps {
  onAddMember?: () => void;
}

export default function FamilyVaultQuickActions({
  onAddMember,
}: FamilyVaultQuickActionsProps = {}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.section
      aria-label="Quick actions"
      variants={stagger(60)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-40px" }}
      className="mb-xl"
    >
      <motion.div
        variants={fadeInUp}
        className="mb-md flex items-end justify-between"
      >
        <div>
          <h2 className="text-base font-bold text-foreground">Quick Actions</h2>
          <p className="mt-0.5 text-xs text-muted-foreground">
            Manage your family&apos;s health in one tap.
          </p>
        </div>
      </motion.div>

      <motion.div
        variants={fadeInUp}
        role="list"
        className="grid gap-md grid-cols-1 min-[400px]:grid-cols-2 lg:grid-cols-4"
      >
        {QUICK_ACTIONS.map((action) => {
          const Icon = action.icon;
          const isActionable = action.id === "add-member" && onAddMember;

          const cardContent = (
            <Card
              className={`flex h-full flex-col border border-transparent transition-all duration-300 group-hover:shadow-md group-focus-visible:shadow-md ${action.hoverBorder}`}
            >
              <CardContent className="flex flex-1 flex-col gap-tight">
                <motion.div
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${action.iconBg} ${action.iconColor}`}
                  whileHover={
                    reduceMotion
                      ? undefined
                      : {
                          rotate: [0, -8, 8, -4, 0],
                          transition: { duration: 0.5 },
                        }
                  }
                >
                  <Icon size={20} aria-hidden="true" />
                </motion.div>

                <h3 className="text-sm font-bold text-foreground transition-colors duration-200 group-hover:text-primary">
                  {action.title}
                </h3>

                <p className="line-clamp-3 flex-1 text-xs leading-relaxed text-foreground-secondary">
                  {action.description}
                </p>

                <span
                  className="mt-xs inline-flex items-center gap-xs text-xs font-semibold text-primary opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:opacity-100 group-focus-visible:opacity-100"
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
                  : {
                      y: -5,
                      transition: {
                        type: "spring",
                        stiffness: 300,
                        damping: 20,
                      },
                    }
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
