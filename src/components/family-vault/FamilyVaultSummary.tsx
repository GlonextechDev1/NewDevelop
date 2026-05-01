"use client";

import { motion } from "framer-motion";
import {
  AlertCircle,
  Bell,
  Clock,
  Upload,
  Users,
} from "lucide-react";

import {
  familyVaultMetricGridClass,
  FamilyVaultSectionHeader,
} from "@/components/family-vault/FamilyVaultLayout";
import { SummaryCard, type SummaryMetric } from "@/components/ui/SummaryCard";
import familyVaultHeroImage from "@/assets/images4.jpeg";
import { fadeInUp, stagger } from "@/lib/motion";

/* ── Placeholder metrics (swap with API data later) ──────────────────────── */

const FAMILY_METRICS: SummaryMetric[] = [
  {
    id: "total-profiles",
    title: "Total Profiles",
    value: 4,
    detail: "You + 3 family members",
    icon: Users,
    iconImage: familyVaultHeroImage,
    iconBg: "bg-trust/10",
    iconColor: "text-trust",
    accentBorder: "group-hover:border-trust/30",
    badge: { text: "All Verified", variant: "success" },
  },
  {
    id: "needs-attention",
    title: "Needs Attention",
    value: 1,
    detail: "Sophia's dental check-up overdue",
    icon: AlertCircle,
    iconBg: "bg-warning/10",
    iconColor: "text-warning",
    accentBorder: "group-hover:border-warning/30",
    badge: { text: "Action Needed", variant: "warning" },
  },
  {
    id: "recent-uploads",
    title: "Recent Uploads",
    value: 12,
    detail: "3 new documents this week",
    icon: Upload,
    iconBg: "bg-primary/10",
    iconColor: "text-primary",
    accentBorder: "group-hover:border-primary/30",
    trend: { direction: "up", label: "+3 this week" },
  },
  {
    id: "pending-responses",
    title: "Pending Responses",
    value: 2,
    detail: "Awaiting provider records",
    icon: Clock,
    iconBg: "bg-accent/10",
    iconColor: "text-accent",
    accentBorder: "group-hover:border-accent/30",
    badge: { text: "In Progress", variant: "info" },
    trend: { direction: "down", label: "1 fewer than last week" },
  },
  {
    id: "upcoming-reminders",
    title: "Upcoming Reminders",
    value: 3,
    detail: "Next: Margaret's cardiology — Apr 28",
    icon: Bell,
    iconBg: "bg-secondary/10",
    iconColor: "text-secondary",
    accentBorder: "group-hover:border-secondary/30",
    badge: { text: "This Week", variant: "warning" },
  },
];

/* ── Component ───────────────────────────────────────────────────────────── */

export interface FamilyVaultSummaryProps {
  metrics?: SummaryMetric[];
}

export default function FamilyVaultSummary({
  metrics = FAMILY_METRICS,
}: FamilyVaultSummaryProps) {
  return (
    <motion.section
      aria-label="Family overview"
      variants={stagger(70)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-40px" }}
      className="mb-xl"
    >
      <motion.div variants={fadeInUp}>
        <FamilyVaultSectionHeader
          title="Family Overview"
          description="A snapshot of your family's health ecosystem."
        />
      </motion.div>

      <motion.div
        variants={fadeInUp}
        role="list"
        className={familyVaultMetricGridClass}
      >
        {metrics.map((metric) => (
          <div key={metric.id} role="listitem">
            <SummaryCard metric={metric} />
          </div>
        ))}
      </motion.div>
    </motion.section>
  );
}
