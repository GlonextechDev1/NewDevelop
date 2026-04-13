"use client";

import { X } from "lucide-react";
import { type ReactNode, useEffect } from "react";

import { cn } from "@/lib/utils";
import { useOverlay } from "@/providers/OverlayProvider";

export interface SideOverlayProps {
  /** Unique identifier — must match the `id` passed to `overlay.open(id)`. */
  id: string;
  /** Panel title shown in the header. */
  title?: string;
  /** Width class for the panel (default `w-80 sm:w-96`). */
  widthClass?: string;
  children: ReactNode;
}

export default function SideOverlay({
  id,
  title,
  widthClass = "w-80 sm:w-96",
  children,
}: SideOverlayProps) {
  const { isOpen, close } = useOverlay();
  const open = isOpen(id);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, close]);

  return (
    <div
      className={cn(
        "fixed inset-0 z-50",
        open ? "pointer-events-auto" : "pointer-events-none",
      )}
      aria-hidden={!open}
    >
      <div
        className={cn(
          "absolute inset-0 bg-black/30 transition-opacity duration-300",
          open ? "opacity-100" : "opacity-0",
        )}
        onClick={close}
        role="button"
        tabIndex={-1}
        aria-label="Close overlay"
      />

      <aside
        className={cn(
          "absolute inset-y-0 right-0 flex flex-col border-l border-border bg-bg-white shadow-lg transition-transform duration-300 ease-in-out",
          widthClass,
          open ? "translate-x-0" : "translate-x-full",
        )}
        role="dialog"
        aria-modal="true"
        aria-label={title ?? "Side panel"}
      >
        {title && (
          <div className="flex h-14 shrink-0 items-center justify-between border-b border-border px-md">
            <h2 className="text-sm font-bold text-text-dark">{title}</h2>
            <button
              type="button"
              onClick={close}
              aria-label="Close"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-text-mid transition-colors hover:bg-teal-pale hover:text-teal-dark"
            >
              <X size={16} />
            </button>
          </div>
        )}
        <div className="flex-1 overflow-y-auto p-md">{children}</div>
      </aside>
    </div>
  );
}
