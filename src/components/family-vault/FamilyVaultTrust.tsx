"use client";

import { motion } from "framer-motion";
import { BookOpen, Lock, Shield, UserCheck } from "lucide-react";

import { Card, CardContent } from "@/components/ui/Card";
import { fadeInUp, stagger } from "@/lib/motion";

const TRUST_ITEMS = [
  {
    icon: Shield,
    title: "Bank-Level Encryption",
    description:
      "Every document and health record is encrypted at rest and in transit using AES-256 encryption — the same standard used by financial institutions.",
    iconBg: "bg-trust/10",
    iconColor: "text-trust",
  },
  {
    icon: Lock,
    title: "You Control Access",
    description:
      "Only you decide who sees your family's health data. Sharing is always time-limited, revocable, and fully auditable.",
    iconBg: "bg-primary/10",
    iconColor: "text-primary",
  },
  {
    icon: UserCheck,
    title: "Verified Providers Only",
    description:
      "Records shared with or received from providers go through identity verification to ensure authenticity and trust.",
    iconBg: "bg-secondary/10",
    iconColor: "text-secondary",
  },
  {
    icon: BookOpen,
    title: "Family Health Guide",
    description:
      "Access curated resources on preventive care, immunization schedules, and wellness tips personalized for each family member's stage of life.",
    iconBg: "bg-accent/10",
    iconColor: "text-accent",
  },
];

export default function FamilyVaultTrust() {
  return (
    <motion.section
      aria-label="Trust and guidance"
      variants={stagger(70)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
    >
      <motion.div variants={fadeInUp} className="mb-md">
        <h2 className="text-base font-bold text-foreground">
          Your Family&apos;s Privacy, Our Priority
        </h2>
        <p className="mt-0.5 text-xs text-muted-foreground">
          Built for families who take health seriously — and trust even more so.
        </p>
      </motion.div>

      <motion.div
        variants={fadeInUp}
        className="grid gap-md grid-cols-1 sm:grid-cols-2"
      >
        {TRUST_ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <motion.div key={item.title} variants={fadeInUp}>
              <Card className="h-full border border-transparent transition-all duration-300 hover:border-trust/15 hover:shadow-sm">
                <CardContent className="flex gap-sm">
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${item.iconBg}`}
                  >
                    <Icon size={18} className={item.iconColor} aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-sm font-bold text-foreground">
                      {item.title}
                    </h3>
                    <p className="mt-xs text-xs leading-relaxed text-foreground-secondary">
                      {item.description}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </motion.div>
    </motion.section>
  );
}
