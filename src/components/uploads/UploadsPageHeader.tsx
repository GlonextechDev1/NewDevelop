"use client";

import { CloudUpload, Files, ShieldCheck } from "lucide-react";

import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { SearchInput } from "@/components/ui/SearchInput";

import {
  CATEGORY_OPTIONS,
  type UploadCategory,
  UPLOADS_COPY,
  type UploadStatus,
} from "./uploads-copy";

interface UploadsPageHeaderProps {
  activeUploadCount: number;
  visibleUploadCount: number;
  profileName: string | null;
  search: string;
  statusFilter: "all" | UploadStatus;
  categoryFilter: "all" | UploadCategory;
  onUploadRecord: () => void;
  onSearchChange: (value: string) => void;
  onSearchClear: () => void;
  onStatusFilterChange: (value: "all" | UploadStatus) => void;
  onCategoryFilterChange: (value: "all" | UploadCategory) => void;
}

const STATUS_FILTERS: Array<{ value: "all" | UploadStatus; label: string }> = [
  { value: "all", label: "All statuses" },
  { value: "uploading", label: "Uploading" },
  { value: "done", label: "Done" },
  { value: "review", label: "Needs review" },
  { value: "error", label: "Attention" },
];

export default function UploadsPageHeader({
  activeUploadCount,
  visibleUploadCount,
  profileName,
  search,
  statusFilter,
  categoryFilter,
  onUploadRecord,
  onSearchChange,
  onSearchClear,
  onStatusFilterChange,
  onCategoryFilterChange,
}: UploadsPageHeaderProps) {
  const contextLabel = profileName
    ? `Focused on ${profileName}'s records`
    : "General intake queue";

  return (
    <header
      aria-labelledby="uploads-page-title"
      className="relative overflow-hidden rounded-[2rem] border border-secondary/15 bg-gradient-to-br from-secondary via-[#00796b] to-trust p-md text-white shadow-sm sm:p-lg"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.26),transparent_34%),linear-gradient(135deg,rgba(255,255,255,0.14),transparent_42%)]" />
      <div className="relative grid gap-lg xl:grid-cols-[minmax(0,1fr)_minmax(360px,0.6fr)]">
        <div className="flex min-w-0 flex-col gap-md">
          <div className="flex flex-wrap items-center gap-sm">
            <Badge className="border-white/20 bg-white/15 text-white" dot>
              {UPLOADS_COPY.header.badge}
            </Badge>
            <span className="rounded-full bg-white/10 px-sm py-xs text-xs font-semibold text-white/80">
              {contextLabel}
            </span>
          </div>

          <div className="flex items-start gap-md">
            <span className="hidden h-16 w-16 shrink-0 items-center justify-center rounded-3xl bg-white/15 text-white ring-1 ring-white/20 sm:flex">
              <CloudUpload size={34} aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-white/70">
                {UPLOADS_COPY.page.kicker}
              </p>
              <h1
                id="uploads-page-title"
                className="mt-1 text-3xl font-bold tracking-tight sm:text-4xl"
              >
                {UPLOADS_COPY.header.title}
              </h1>
              <p className="mt-sm max-w-3xl text-sm leading-relaxed text-white/82 sm:text-base">
                {UPLOADS_COPY.header.description}
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-sm sm:flex-row sm:flex-wrap">
            <Button
              type="button"
              size="lg"
              variant="secondary"
              leftIcon={CloudUpload}
              onClick={onUploadRecord}
              className="min-h-11 w-full bg-white text-secondary hover:bg-white/90 sm:w-auto"
            >
              {UPLOADS_COPY.header.uploadCta}
            </Button>
            <Button
              type="button"
              size="lg"
              variant="outline"
              leftIcon={Files}
              disabled
              aria-describedby="uploads-bulk-upload-status"
              className="min-h-11 w-full border-white/25 bg-white/10 text-white opacity-80 sm:w-auto"
            >
              {UPLOADS_COPY.header.bulkUpload}
              <span
                id="uploads-bulk-upload-status"
                className="ml-xs rounded-full bg-white/15 px-xs py-0.5 text-[10px] uppercase tracking-wide"
              >
                {UPLOADS_COPY.header.bulkStatus}
              </span>
            </Button>
          </div>
        </div>

        <div className="rounded-3xl border border-white/18 bg-white/14 p-md shadow-inner backdrop-blur">
          <div className="mb-md flex items-center gap-sm">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-white/16 text-white">
              <ShieldCheck size={21} aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-white/68">
                Header controls
              </p>
              <p className="text-sm font-semibold text-white">
                Search and filter-ready
              </p>
            </div>
          </div>

          <div className="grid gap-sm">
            <SearchInput
              value={search}
              onChange={(event) => onSearchChange(event.target.value)}
              onClear={onSearchClear}
              placeholder={UPLOADS_COPY.recent.searchPlaceholder}
              aria-label={UPLOADS_COPY.header.searchLabel}
              className="border-white/20 bg-white text-foreground"
            />
            <div className="grid gap-sm sm:grid-cols-2">
              <select
                value={statusFilter}
                onChange={(event) =>
                  onStatusFilterChange(event.target.value as "all" | UploadStatus)
                }
                className="min-h-11 rounded-xl border border-white/20 bg-white px-sm text-sm font-medium text-foreground outline-none focus:border-white focus:ring-2 focus:ring-white/40"
                aria-label={UPLOADS_COPY.header.statusLabel}
              >
                {STATUS_FILTERS.map((filter) => (
                  <option key={filter.value} value={filter.value}>
                    {filter.label}
                  </option>
                ))}
              </select>
              <select
                value={categoryFilter}
                onChange={(event) =>
                  onCategoryFilterChange(
                    event.target.value as "all" | UploadCategory,
                  )
                }
                className="min-h-11 rounded-xl border border-white/20 bg-white px-sm text-sm font-medium text-foreground outline-none focus:border-white focus:ring-2 focus:ring-white/40"
                aria-label={UPLOADS_COPY.header.categoryLabel}
              >
                <option value="all">All categories</option>
                {CATEGORY_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <dl className="mt-md grid grid-cols-2 gap-sm" aria-live="polite">
            <div className="rounded-2xl bg-white/12 p-sm">
              <dt className="text-[10px] font-bold uppercase tracking-wider text-white/65">
                {UPLOADS_COPY.header.activeQueueLabel}
              </dt>
              <dd className="mt-1 text-2xl font-bold text-white">
                {activeUploadCount}
              </dd>
            </div>
            <div className="rounded-2xl bg-white/12 p-sm">
              <dt className="text-[10px] font-bold uppercase tracking-wider text-white/65">
                {UPLOADS_COPY.header.archiveLabel}
              </dt>
              <dd className="mt-1 text-2xl font-bold text-white">
                {visibleUploadCount}
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </header>
  );
}
