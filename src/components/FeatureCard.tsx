"use client";

import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";

import { cardHover } from "@/lib/motion";

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
}

export default function FeatureCard({
  icon: Icon,
  title,
  description,
}: FeatureCardProps) {
  return (
    <motion.div
      variants={cardHover}
      initial="rest"
      whileHover="hover"
      className="border-border bg-card relative flex flex-col gap-4 overflow-hidden rounded-3xl border p-8 transition-shadow"
    >
      <div className="flex items-start justify-between">
        <div className="bg-teal-pale text-secondary flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl">
          <Icon size={22} />
        </div>
        <div className="bg-background absolute -top-4 -right-4 h-[72px] w-[72px] rounded-full opacity-80" />
      </div>
      <h3 className="text-foreground text-[17px] leading-snug font-bold">
        {title}
      </h3>
      <p className="text-muted-foreground flex-1 text-sm leading-relaxed">
        {description}
      </p>
    </motion.div>
  );
}
