"use client";

import { Filter, Grid2X2, List as ListIcon, Search, X } from "lucide-react";

import { cn } from "@/lib/utils";

import { getUploadLifecycleStatusConfig } from "../upload-status";
import {
  CATEGORY_OPTIONS,
  formatUploadCategory,
  type RecentUpload,
  type UploadCategory,
  type UploadStatus,
} from "../uploads-copy";

type RecentView = "list" | "grid";

interface RecentUploadsCardProps {
  uploads: RecentUpload[];
  view: RecentView;
  search: string;
  statusFilter: "all" | UploadStatus;
  categoryFilter: "all" | UploadCategory;
  onViewChange: (value: RecentView) => void;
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

/**
 * Recent uploads — list or grid, with search + status + category
 * filters living in the card header to match the overview pattern.
 */
export default function RecentUploadsCard({
  uploads,
  view,
  search,
  statusFilter,
  categoryFilter,
  onViewChange,
  onSearchChange,
  onSearchClear,
  onStatusFilterChange,
  onCategoryFilterChange,
}: RecentUploadsCardProps) {
  return (
    <section className="border-primary/10 bg-card/70 px-lg py-md rounded-[20px] border">
      <header className="mb-md flex flex-col gap-2.5">
        <div className="gap-md flex items-center justify-between">
          <div>
            <p className="text-muted-foreground text-[10px] font-bold tracking-[0.1em] uppercase">
              Archive preview
            </p>
            <h2 className="text-foreground mt-1 text-sm font-bold">
              Recent uploads
            </h2>
          </div>
          <ViewToggle view={view} onChange={onViewChange} />
        </div>

        <div className="grid gap-2 sm:grid-cols-[minmax(0,1fr)_auto_auto]">
          <label className="border-primary/15 bg-card focus-within:border-primary focus-within:ring-primary/20 relative flex min-h-9 items-center rounded-lg border px-2.5 focus-within:ring-2">
            <Search
              size={13}
              className="text-muted-foreground"
              aria-hidden="true"
            />
            <input
              value={search}
              onChange={(event) => onSearchChange(event.target.value)}
              placeholder="Search uploads, providers, profiles…"
              aria-label="Search uploads"
              className="text-foreground placeholder:text-muted-foreground ml-2 min-w-0 flex-1 bg-transparent text-xs outline-none"
            />
            {search.length > 0 && (
              <button
                type="button"
                onClick={onSearchClear}
                aria-label="Clear search"
                className="text-muted-foreground hover:bg-primary/10 hover:text-foreground ml-1 flex h-6 w-6 items-center justify-center rounded"
              >
                <X size={12} aria-hidden="true" />
              </button>
            )}
          </label>

          <select
            value={statusFilter}
            onChange={(event) =>
              onStatusFilterChange(event.target.value as "all" | UploadStatus)
            }
            aria-label="Filter by status"
            className="border-primary/15 bg-card text-foreground focus:border-primary focus:ring-primary/20 min-h-9 rounded-lg border px-2.5 text-xs font-medium transition-colors outline-none focus:ring-2"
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
            aria-label="Filter by category"
            className="border-primary/15 bg-card text-foreground focus:border-primary focus:ring-primary/20 min-h-9 rounded-lg border px-2.5 text-xs font-medium transition-colors outline-none focus:ring-2"
          >
            <option value="all">All categories</option>
            {CATEGORY_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </header>

      {uploads.length === 0 ? (
        <div className="border-primary/15 bg-primary/[0.02] p-md rounded-[12px] border border-dashed text-center">
          <Filter
            className="text-muted-foreground mx-auto mb-1"
            size={18}
            aria-hidden="true"
          />
          <p className="text-foreground text-xs font-semibold">
            No uploads match those filters.
          </p>
          <p className="text-muted-foreground mt-0.5 text-[11px]">
            Clear search or pick a broader status / category.
          </p>
        </div>
      ) : view === "list" ? (
        <ul className="flex flex-col gap-2" role="list">
          {uploads.map((upload) => (
            <RecentUploadRow key={upload.id} upload={upload} />
          ))}
        </ul>
      ) : (
        <ul className="grid gap-2 sm:grid-cols-2" role="list">
          {uploads.map((upload) => (
            <RecentUploadCard key={upload.id} upload={upload} />
          ))}
        </ul>
      )}
    </section>
  );
}

/* ── View toggle ────────────────────────────────────────────────────── */

function ViewToggle({
  view,
  onChange,
}: {
  view: RecentView;
  onChange: (value: RecentView) => void;
}) {
  return (
    <div className="border-primary/15 bg-primary/[0.04] inline-flex items-center gap-0.5 rounded-lg border p-0.5">
      <ToggleButton
        active={view === "list"}
        label="List view"
        onClick={() => onChange("list")}
      >
        <ListIcon size={13} aria-hidden="true" />
      </ToggleButton>
      <ToggleButton
        active={view === "grid"}
        label="Grid view"
        onClick={() => onChange("grid")}
      >
        <Grid2X2 size={13} aria-hidden="true" />
      </ToggleButton>
    </div>
  );
}

function ToggleButton({
  active,
  label,
  onClick,
  children,
}: {
  active: boolean;
  label: string;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      aria-pressed={active}
      className={`flex h-7 w-7 items-center justify-center rounded-md transition-colors ${
        active
          ? "bg-card text-primary shadow-sm"
          : "text-muted-foreground hover:text-foreground"
      }`}
    >
      {children}
    </button>
  );
}

/* ── Row + grid card ────────────────────────────────────────────────── */

function RecentUploadRow({ upload }: { upload: RecentUpload }) {
  const Icon = upload.icon;
  const status = getUploadLifecycleStatusConfig(upload.status);
  return (
    <li
      role="listitem"
      className="border-primary/10 bg-primary/[0.03] px-md flex items-center gap-2.5 rounded-[14px] border py-2.5"
    >
      <span className="bg-primary/[0.08] text-primary flex h-9 w-9 shrink-0 items-center justify-center rounded-lg">
        <Icon size={17} aria-hidden="true" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-foreground truncate text-xs font-semibold">
          {upload.fileName}
        </p>
        <p className="text-muted-foreground mt-0.5 text-[10px]">
          {formatUploadCategory(upload.category)} · {upload.profileName} ·{" "}
          {upload.size}
        </p>
      </div>
      <div className="flex shrink-0 flex-col items-end gap-1">
        <span
          className={cn(
            "rounded-md border px-1.5 py-[2px] text-[9px] font-bold tracking-[0.07em] uppercase",
            status.badgeClassName,
          )}
          aria-label={`${status.label}. ${status.description}`}
          title={status.description}
        >
          {status.shortLabel}
        </span>
        <span className="text-muted-foreground text-[10px]">
          {upload.uploadedAt}
        </span>
      </div>
    </li>
  );
}

function RecentUploadCard({ upload }: { upload: RecentUpload }) {
  const Icon = upload.icon;
  const status = getUploadLifecycleStatusConfig(upload.status);
  return (
    <li
      role="listitem"
      className="border-primary/10 bg-primary/[0.03] p-md rounded-[14px] border"
    >
      <div className="mb-2 flex items-start justify-between gap-2">
        <span className="bg-primary/[0.08] text-primary flex h-10 w-10 shrink-0 items-center justify-center rounded-lg">
          <Icon size={18} aria-hidden="true" />
        </span>
        <span
          className={cn(
            "rounded-md border px-1.5 py-[2px] text-[9px] font-bold tracking-[0.07em] uppercase",
            status.badgeClassName,
          )}
          aria-label={`${status.label}. ${status.description}`}
          title={status.description}
        >
          {status.shortLabel}
        </span>
      </div>
      <p className="text-foreground truncate text-xs font-semibold">
        {upload.fileName}
      </p>
      <p className="text-muted-foreground mt-0.5 text-[10px] leading-snug">
        {formatUploadCategory(upload.category)} · {upload.profileName} ·{" "}
        {upload.uploadedAt}
      </p>
    </li>
  );
}
