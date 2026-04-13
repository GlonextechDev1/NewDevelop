"use client";

import {
  AlertTriangle,
  ArrowRight,
  Clock,
  FileText,
  Pill,
  PlusCircle,
  RefreshCw,
  Share2,
  Stethoscope,
  Upload,
} from "lucide-react";
import Link from "next/link";

import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 18) return "Good afternoon";
  return "Good evening";
}

const SUMMARY_CARDS = [
  {
    label: "Latest Visit",
    icon: Stethoscope,
    value: "General GP",
    detail: "June 10, 2024",
    badge: { text: "Follow Up Recommended", variant: "info" as const },
  },
  {
    label: "Active Medications",
    icon: Pill,
    value: "3",
    detail: "Lisinopril, Atorvastatin, Metformin",
    badge: null,
  },
  {
    label: "Allergies",
    icon: AlertTriangle,
    value: "Penicillin",
    detail: "Severe reaction (Anaphylaxis)",
    badge: { text: "Critical Alert", variant: "error" as const },
  },
];

const TIMELINE_EVENTS = [
  {
    date: "Today, 09:40 AM",
    title: "Blood Work Results",
    subtitle: "Normal Range",
    color: "bg-primary",
  },
  {
    date: "June 12, 2024",
    title: "Influenza Vaccine",
    subtitle: "Annual Dose",
    color: "bg-border",
  },
  {
    date: "June 10, 2024",
    title: "Cardiology Consultation",
    subtitle: "St. Mary's Clinic",
    color: "bg-border",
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
  return (
    <div className="mx-auto w-full max-w-7xl">
      {/* ── Greeting + Actions ──────────────────────────────────────────── */}
      <div className="mb-xl flex flex-col gap-md sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold italic text-text-dark sm:text-3xl">
            {getGreeting()}, Bruno
          </h1>
          <p className="mt-xs text-sm text-text-mid">
            Your health ecosystem is secure and up to date.
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap items-center gap-sm">
          <Button variant="ghost" size="sm" leftIcon={PlusCircle}>
            Add Record
          </Button>
          <Button variant="ghost" size="sm" leftIcon={Upload}>
            Upload Document
          </Button>
          <Button variant="primary" size="sm" leftIcon={Share2}>
            Share Summary
          </Button>
        </div>
      </div>

      {/* ── Summary Cards ───────────────────────────────────────────────── */}
      <div className="mb-xl grid gap-md sm:grid-cols-3">
        {SUMMARY_CARDS.map((card) => {
          const Icon = card.icon;
          return (
            <Card key={card.label}>
              <CardContent className="flex flex-col gap-tight">
                <div className="flex items-center gap-xs text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                  <Icon size={14} className="text-primary" />
                  {card.label}
                </div>
                <p className="text-xl font-bold text-text-dark">{card.value}</p>
                <p className="text-xs text-text-mid">{card.detail}</p>
                {card.badge && (
                  <Badge variant={card.badge.variant} className="mt-xs w-fit">
                    {card.badge.text}
                  </Badge>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* ── Health Timeline ──────────────────────────────────────────────── */}
      <div className="mb-xl">
        <div className="mb-md flex items-center justify-between">
          <h2 className="text-base font-bold text-text-dark">
            Health Timeline
          </h2>
          <Link
            href="/timeline"
            className="flex items-center gap-xs text-xs font-medium text-primary hover:underline"
          >
            View Full Journey
            <ArrowRight size={12} />
          </Link>
        </div>

        <div className="flex gap-md overflow-x-auto pb-sm [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {TIMELINE_EVENTS.map((event, i) => (
            <div
              key={event.title}
              className="relative flex min-w-[220px] flex-1 items-start gap-tight"
            >
              <div className="flex flex-col items-center pt-1">
                <div
                  className={`h-3 w-3 shrink-0 rounded-full ${event.color} ring-4 ring-bg-page`}
                />
                {i < TIMELINE_EVENTS.length - 1 && (
                  <div className="mt-1 h-full w-px bg-border" />
                )}
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                  {event.date}
                </p>
                <p className="mt-xs text-sm font-semibold text-text-dark">
                  {event.title}
                </p>
                <p className="text-xs text-primary">{event.subtitle}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Bottom Grid: Recent Uploads + Pending Requests ───────────── */}
      <div className="grid gap-md lg:grid-cols-[1fr_380px]">
        {/* Recent Vault Uploads */}
        <div>
          <div className="mb-md flex items-center justify-between">
            <h2 className="text-base font-bold text-text-dark">
              Recent Vault Uploads
            </h2>
            <button
              type="button"
              className="text-text-mid transition-colors hover:text-primary"
              aria-label="Refresh uploads"
            >
              <RefreshCw size={16} />
            </button>
          </div>

          <Card>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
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
                  {RECENT_UPLOADS.map((doc) => (
                    <tr
                      key={doc.name}
                      className="border-b border-border/30 last:border-b-0"
                    >
                      <td className="flex items-center gap-sm px-md py-tight">
                        <FileText
                          size={16}
                          className="shrink-0 text-muted-foreground"
                        />
                        <span className="font-medium text-text-dark">
                          {doc.name}
                        </span>
                      </td>
                      <td className="hidden px-md py-tight text-text-mid sm:table-cell">
                        {doc.type}
                      </td>
                      <td className="hidden px-md py-tight text-text-mid sm:table-cell">
                        {doc.date}
                      </td>
                      <td className="px-md py-tight text-right">
                        <Badge variant={doc.statusVariant}>
                          {doc.status}
                        </Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>

        {/* Pending Requests */}
        <div>
          <h2 className="mb-md text-base font-bold text-text-dark">
            Pending Requests
          </h2>

          <div className="flex flex-col gap-md">
            {PENDING_REQUESTS.map((req) => (
              <Card key={req.provider}>
                <CardContent className="flex flex-col gap-tight">
                  <div className="flex items-start justify-between gap-sm">
                    <div>
                      <p className="text-sm font-semibold text-text-dark">
                        {req.provider}
                      </p>
                      <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                        {req.type}
                      </p>
                    </div>
                    <Clock
                      size={16}
                      className="shrink-0 text-muted-foreground"
                    />
                  </div>

                  {req.progress != null ? (
                    <>
                      <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                        <span>Progress</span>
                        <span>{req.progress}%</span>
                      </div>
                      <div className="h-1.5 overflow-hidden rounded-full bg-border/60">
                        <div
                          className="h-full rounded-full bg-primary transition-all"
                          style={{ width: `${req.progress}%` }}
                        />
                      </div>
                      {req.note && (
                        <p className="text-[11px] leading-relaxed text-text-mid">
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
            ))}

            <Button
              variant="primary"
              className="w-full"
              leftIcon={PlusCircle}
            >
              New Request
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
