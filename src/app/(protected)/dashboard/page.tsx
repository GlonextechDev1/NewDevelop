"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Clock,
  FileText,
  PlusCircle,
  RefreshCw,
} from "lucide-react";
import Link from "next/link";

import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import DashboardHeader from "@/components/ui/DashboardHeader";
import DashboardQuickActions from "@/components/ui/DashboardQuickActions";
import DashboardSummaryCards from "@/components/ui/DashboardSummaryCards";
import { ROUTES } from "@/config/routes";
import { useCreateProfileFlow } from "@/hooks/use-create-profile-flow";
import { fadeInUp, stagger } from "@/lib/motion";

const TIMELINE_EVENTS = [
  {
    date: "Today, 09:40 AM",
    title: "Blood Work Results",
    subtitle: "Normal Range",
    color: "bg-primary",
    dotRing: "ring-primary/20",
  },
  {
    date: "June 12, 2024",
    title: "Influenza Vaccine",
    subtitle: "Annual Dose",
    color: "bg-accent",
    dotRing: "ring-accent/20",
  },
  {
    date: "June 10, 2024",
    title: "Cardiology Consultation",
    subtitle: "St. Mary's Clinic",
    color: "bg-secondary",
    dotRing: "ring-secondary/20",
  },
];

const RECENT_UPLOADS = [
  {
    name: "Blood Test Results.pdf",
    type: "Lab Report",
    date: "Jun 14, 2024",
    status: "Verified",
    statusVariant: "success" as const,
  },
  {
    name: "X-Ray Chest.jpg",
    type: "Imaging",
    date: "Jun 12, 2024",
    status: "Uploaded",
    statusVariant: "info" as const,
  },
  {
    name: "Referral Letter.pdf",
    type: "Consultation",
    date: "Jun 10, 2024",
    status: "Verified",
    statusVariant: "success" as const,
  },
];

const PENDING_REQUESTS = [
  {
    provider: "City General Hospital",
    type: "Surgical Records (2022-2024)",
    progress: 85,
    note: "Hospital is currently verifying your signature and compiling digital records.",
  },
  {
    provider: "Metropolis Lab Group",
    type: "Metabolic Panel History",
    progress: null,
    status: "Requested",
  },
];

export default function DashboardPage() {
  const reduceMotion = useReducedMotion();

  const { openCreateProfileFlow } = useCreateProfileFlow({
    // Future: forward to analytics.track("profile_creation_started", event)
  });

  return (
    <div className="w-full space-y-2xl">
      {/* ── Dashboard Header (PD-404) ────────────────────────────────── */}
      <DashboardHeader />

      {/* ── Quick Action Cards (PD-410) ──────────────────────────────── */}
      <DashboardQuickActions
        onAddMember={() => openCreateProfileFlow("dashboard")}
      />

      {/* ── Summary Card Shells (PD-423) ─────────────────────────────── */}
      <DashboardSummaryCards />

      {/* ── Health Timeline ──────────────────────────────────────────── */}
      <motion.div
        className="mb-0"
        variants={stagger(80)}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-40px" }}
      >
        <motion.div variants={fadeInUp} className="mb-md flex items-center justify-between">
          <h2 className="font-display text-lg font-bold text-foreground">
            Health Timeline
          </h2>
          <Link
            href={ROUTES.timeline}
            className="group flex items-center gap-xs font-sans text-xs font-semibold text-primary transition-colors hover:text-secondary"
          >
            View Full Journey
            <ArrowRight size={12} className="transition-transform group-hover:translate-x-0.5" />
          </Link>
        </motion.div>

        <motion.div variants={fadeInUp}>
          <Card>
            <CardContent className="p-0">
              <div className="flex gap-md overflow-x-auto px-xl py-lg [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {TIMELINE_EVENTS.map((event, i) => (
            <motion.div
              key={event.title}
              variants={fadeInUp}
              whileHover={reduceMotion ? undefined : { y: -2 }}
              transition={{ type: "spring", stiffness: 400, damping: 25 }}
              className="relative flex min-w-[220px] flex-1 cursor-default items-start gap-tight rounded-lg p-tight transition-colors hover:bg-teal-pale/40"
            >
              <div className="flex flex-col items-center pt-1">
                <motion.div
                  className={`h-3.5 w-3.5 shrink-0 rounded-full ${event.color} ring-4 ${event.dotRing}`}
                  initial={reduceMotion ? false : { scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", stiffness: 400, damping: 15, delay: i * 0.1 }}
                />
                {i < TIMELINE_EVENTS.length - 1 && (
                  <motion.div
                    className="mt-1 h-full w-px bg-border"
                    initial={reduceMotion ? false : { scaleY: 0 }}
                    whileInView={{ scaleY: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.1 + 0.15 }}
                    style={{ transformOrigin: "top" }}
                  />
                )}
              </div>
              <div>
                <p className="font-sans text-[10px] font-bold uppercase tracking-[0.1em] text-muted-foreground">
                  {event.date}
                </p>
                <p className="mt-xs font-display text-sm font-semibold text-foreground">
                  {event.title}
                </p>
                <p className="font-sans text-xs text-secondary">{event.subtitle}</p>
              </div>
            </motion.div>
          ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>

      {/* ── Bottom Grid: Recent Uploads + Pending Requests ───────────── */}
      <motion.div
        className="mb-0 grid grid-cols-1 gap-md lg:grid-cols-12 lg:gap-x-lg"
        variants={stagger(100)}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-40px" }}
      >
        {/* Recent Vault Uploads */}
        <motion.div variants={fadeInUp} className="lg:col-span-8">
          <div className="mb-md flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-foreground">
              Recent Vault Uploads
            </h2>
            <motion.button
              type="button"
              className="text-muted-foreground transition-colors hover:text-primary"
              aria-label="Refresh uploads"
              whileHover={reduceMotion ? undefined : { rotate: 90 }}
              whileTap={reduceMotion ? undefined : { rotate: 180 }}
              transition={{ type: "spring", stiffness: 200, damping: 15 }}
            >
              <RefreshCw size={16} />
            </motion.button>
          </div>

          <Card>
            <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full text-left font-sans text-sm">
                <thead>
                  <tr className="border-b border-border/60">
                    <th className="px-md py-tight text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                      Document Name
                    </th>
                    <th className="hidden px-md py-tight text-[10px] font-bold uppercase tracking-widest text-muted-foreground sm:table-cell">
                      Type
                    </th>
                    <th className="hidden px-md py-tight text-[10px] font-bold uppercase tracking-widest text-muted-foreground sm:table-cell">
                      Date
                    </th>
                    <th className="px-md py-tight text-right text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {RECENT_UPLOADS.map((doc, i) => (
                    <motion.tr
                      key={doc.name}
                      className="border-b border-border/30 transition-colors hover:bg-teal-pale/20 last:border-b-0"
                      initial={reduceMotion ? false : { opacity: 0, x: -8 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: i * 0.08 }}
                    >
                      <td className="flex min-w-0 items-center gap-sm px-md py-tight">
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/8">
                          <FileText
                            size={14}
                            className="text-primary"
                          />
                        </div>
                        <span className="truncate font-medium text-foreground">
                          {doc.name}
                        </span>
                      </td>
                      <td className="hidden px-md py-tight text-foreground-secondary sm:table-cell">
                        {doc.type}
                      </td>
                      <td className="hidden px-md py-tight text-foreground-secondary sm:table-cell">
                        {doc.date}
                      </td>
                      <td className="px-md py-tight text-right">
                        <Badge variant={doc.statusVariant}>
                          {doc.status}
                        </Badge>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Pending Requests */}
        <motion.div variants={fadeInUp} className="lg:col-span-4">
          <h2 className="mb-md font-display text-lg font-bold text-foreground">
            Pending Requests
          </h2>

          <div className="flex flex-col gap-md">
            {PENDING_REQUESTS.map((req, i) => (
              <motion.div
                key={req.provider}
                initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: i * 0.1 }}
              >
                <Card className="transition-colors hover:border-border/90">
                  <CardContent className="flex flex-col gap-tight">
                    <div className="flex items-start justify-between gap-sm">
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold text-foreground">
                          {req.provider}
                        </p>
                        <p className="truncate text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                          {req.type}
                        </p>
                      </div>
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-warning/10">
                        <Clock
                          size={14}
                          className="text-warning"
                        />
                      </div>
                    </div>

                    {req.progress != null ? (
                      <>
                        <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                          <span>Progress</span>
                          <span className="text-primary">{req.progress}%</span>
                        </div>
                        <div className="h-2 overflow-hidden rounded-full bg-border/40">
                          <motion.div
                            className="h-full rounded-full"
                            style={{
                              background: "linear-gradient(90deg, var(--color-primary), var(--color-accent))",
                            }}
                            initial={reduceMotion ? { width: `${req.progress}%` } : { width: "0%" }}
                            whileInView={{ width: `${req.progress}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
                          />
                        </div>
                        {req.note && (
                          <p className="text-[11px] leading-relaxed text-foreground-secondary">
                            {req.note}
                          </p>
                        )}
                      </>
                    ) : (
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                          Status
                        </span>
                        <Badge variant="info">{req.status}</Badge>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            ))}

            <Button
              variant="primary"
              className="w-full"
              leftIcon={PlusCircle}
            >
              New Request
            </Button>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
