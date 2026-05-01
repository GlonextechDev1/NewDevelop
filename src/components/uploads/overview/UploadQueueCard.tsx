"use client";

import { Archive, FileText, Trash2, X } from "lucide-react";

import { cn } from "@/lib/utils";

import {
  getUploadLifecycleStatusConfig,
  getUploadProgressValue,
  type UploadQueueStatus,
} from "../upload-status";

export interface UploadQueueItem {
  id: string;
  name: string;
  size: string;
  progress: number;
  status: UploadQueueStatus;
}

interface UploadQueueCardProps {
  queue: UploadQueueItem[];
  onRemove: (id: string) => void;
}

/**
 * Active queue card — mirrors the overview's Demographic data layout
 * (rounded panel + header + content rows). Rows show progress and a
 * remove control.
 */
export default function UploadQueueCard({
  queue,
  onRemove,
}: UploadQueueCardProps) {
  return (
    <section className="border-primary/10 bg-card/70 px-lg py-md rounded-[20px] border">
      <header className="mb-md flex items-center justify-between">
        <div>
          <p className="text-muted-foreground text-[10px] font-bold tracking-[0.1em] uppercase">
            Active queue
          </p>
          <h2 className="text-foreground mt-1 text-sm font-bold">
            Upload status
          </h2>
        </div>
        <span className="border-primary/15 bg-primary/[0.04] text-primary rounded-full border px-2.5 py-0.5 text-[10px] font-bold tracking-[0.07em] uppercase">
          {queue.length} files
        </span>
      </header>

      {queue.length === 0 ? (
        <p className="border-primary/15 bg-primary/[0.02] p-md text-muted-foreground rounded-[12px] border border-dashed text-xs">
          No active uploads yet. Choose an intake path above to begin.
        </p>
      ) : (
        <ul className="flex flex-col gap-2" role="list">
          {queue.map((item) => {
            const status = getUploadLifecycleStatusConfig(item.status);
            const progress = getUploadProgressValue({
              status: item.status,
              progress: item.progress,
            });
            const progressLabel = `${item.name}: ${status.label}, ${progress}% complete. ${status.description}`;
            return (
              <li
                key={item.id}
                className="border-primary/10 bg-primary/[0.03] px-md py-tight rounded-[14px] border"
              >
                <div
                  className="flex items-start gap-2.5"
                  aria-live={status.ariaLive}
                >
                  <span className="bg-primary/[0.08] text-primary flex h-9 w-9 shrink-0 items-center justify-center rounded-lg">
                    <FileText size={17} aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-1">
                      <p className="text-foreground truncate text-xs font-semibold">
                        {item.name}
                      </p>
                      <span
                        className={cn(
                          "shrink-0 rounded-md border px-1.5 py-[2px] text-[9px] font-bold tracking-[0.07em] uppercase",
                          status.badgeClassName,
                        )}
                        title={status.description}
                      >
                        {status.shortLabel}
                      </span>
                    </div>
                    <div
                      className="bg-border/60 mt-1.5 h-1.5 overflow-hidden rounded-full"
                      role="progressbar"
                      aria-label={progressLabel}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-valuenow={progress}
                    >
                      <div
                        className={cn(
                          "h-full rounded-full transition-all",
                          status.progressClassName,
                        )}
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                    <p className="text-muted-foreground mt-1 text-[10px]">
                      {item.size} · {progress}% complete · {status.description}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onRemove(item.id)}
                    aria-label={`Remove ${item.name}`}
                    className="text-muted-foreground hover:bg-primary/10 hover:text-foreground focus-visible:outline-primary flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
                  >
                    {item.status === "done" ? (
                      <Trash2 size={14} aria-hidden="true" />
                    ) : (
                      <X size={14} aria-hidden="true" />
                    )}
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      )}

      <div className="mt-md text-muted-foreground flex items-center gap-1.5 text-[10px]">
        <Archive size={12} aria-hidden="true" />
        <span>Files move to the archive once intake completes.</span>
      </div>
    </section>
  );
}
