"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, ArrowRight, ArrowUpRight, type LucideIcon } from "lucide-react";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";

import { Badge } from "@/components/ui/Badge";
import { Card, CardContent } from "@/components/ui/Card";
import { fadeInUp } from "@/lib/motion";

/* ── Types ───────────────────────────────────────────────────────────────── */

export type TrendDirection = "up" | "down" | "flat";

export interface SummaryMetric {
  id: string;
  title: string;
  value: string | number;
  detail: string;
  icon: LucideIcon;
  /** When set, shown instead of `icon` in the metric header tile. */
  iconImage?: StaticImageData;
  iconBg: string;
  iconColor: string;
  accentBorder: string;
  href?: string;
  badge?: {
    text: string;
    variant: "success" | "warning" | "info" | "error" | "outline" | "secondary";
  };
  trend?: {
    direction: TrendDirection;
    label: string;
  };
}

export interface SummaryCardProps {
  metric: SummaryMetric;
}

/* ── Trend indicator ─────────────────────────────────────────────────────── */

const TREND_ICON: Record<TrendDirection, LucideIcon> = {
  up: ArrowUpRight,
  down: ArrowDownRight,
  flat: ArrowRight,
};

const TREND_COLOR: Record<TrendDirection, string> = {
  up: "text-success",
  down: "text-error",
  flat: "text-muted-foreground",
};

/* ── Component ───────────────────────────────────────────────────────────── */

export function SummaryCard({ metric }: SummaryCardProps) {
  const reduceMotion = useReducedMotion();
  const Icon = metric.icon;

  const cardBody = (
    <Card
      className={`flex h-full flex-col border border-transparent transition-all duration-300 group-hover:shadow-md group-focus-visible:shadow-md ${metric.accentBorder}`}
    >
      <CardContent className="flex flex-1 flex-col gap-tight">
        <div className="flex items-center justify-between gap-xs">
          <div className="flex min-w-0 items-center gap-xs">
            <div
              className={`relative flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-lg ${metric.iconBg} transition-transform duration-300 group-hover:scale-110`}
            >
              {metric.iconImage ? (
                <Image
                  src={metric.iconImage}
                  alt=""
                  fill
                  className="object-cover"
                  sizes="32px"
                />
              ) : (
                <Icon size={16} className={metric.iconColor} aria-hidden="true" />
              )}
            </div>
            <span className="truncate text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
              {metric.title}
            </span>
          </div>
        </div>

        <p className="text-2xl font-bold text-foreground">{metric.value}</p>

        <p className="line-clamp-2 text-xs text-foreground-secondary">
          {metric.detail}
        </p>

        {metric.badge && (
          <Badge variant={metric.badge.variant} className="mt-xs w-fit">
            {metric.badge.text}
          </Badge>
        )}

        {metric.trend && (
          <div className="mt-xs flex items-center gap-xs">
            {(() => {
              const TrendIcon = TREND_ICON[metric.trend.direction];
              return (
                <TrendIcon
                  size={12}
                  className={TREND_COLOR[metric.trend.direction]}
                  aria-hidden="true"
                />
              );
            })()}
            <span className="text-[10px] font-medium text-muted-foreground">
              {metric.trend.label}
            </span>
          </div>
        )}
      </CardContent>
    </Card>
  );

  return (
    <motion.div
      variants={fadeInUp}
      whileHover={
        reduceMotion
          ? undefined
          : {
              y: -4,
              transition: { type: "spring", stiffness: 300, damping: 20 },
            }
      }
      className="group touch-manipulation"
    >
      {metric.href ? (
        <Link
          href={metric.href}
          className="block h-full rounded-card outline-offset-2 focus-visible:outline-2 focus-visible:outline-primary"
          aria-label={`${metric.title}: ${metric.value} — ${metric.detail}`}
        >
          {cardBody}
        </Link>
      ) : (
        cardBody
      )}
    </motion.div>
  );
}
