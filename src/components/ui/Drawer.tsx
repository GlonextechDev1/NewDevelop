"use client";

import { useReducedMotion } from "framer-motion";
import { X } from "lucide-react";
import {
  type ReactNode,
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";

import { cn } from "@/lib/utils";

/* ── Props ───────────────────────────────────────────────────────────────── */

export interface DrawerProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  description?: string;
  children: ReactNode;
  headerActions?: ReactNode;
  className?: string;
  bodyClassName?: string;
  width?: "sm" | "md" | "lg";
}

const DRAWER_WIDTH: Record<NonNullable<DrawerProps["width"]>, string> = {
  sm: "32rem",
  md: "40rem",
  lg: "56rem",
};

/* ── Component ───────────────────────────────────────────────────────────── */

export function Drawer({
  open,
  onClose,
  title,
  description,
  children,
  headerActions,
  className,
  bodyClassName,
  width = "md",
}: DrawerProps) {
  const idRoot = useId();
  const titleId = title ? `${idRoot}-title` : undefined;
  const descId = description ? `${idRoot}-desc` : undefined;
  const reduceMotion = useReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const [portalTarget, setPortalTarget] = useState<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setPortalTarget(document.body);
  }, []);

  useEffect(() => {
    if (open) {
      requestAnimationFrame(() => setVisible(true));
    } else {
      setVisible(false);
    }
  }, [open]);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }

      if (e.key !== "Tab" || !panelRef.current) return;

      const focusable = panelRef.current.querySelectorAll<HTMLElement>(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
      );
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (!first || !last) return;

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    },
    [onClose],
  );

  useEffect(() => {
    if (open) {
      previousFocusRef.current = document.activeElement as HTMLElement;
      document.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";

      requestAnimationFrame(() => {
        panelRef.current?.focus();
      });
    }

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
      if (!open) {
        previousFocusRef.current?.focus();
      }
    };
  }, [open, handleKeyDown]);

  if (!portalTarget || !open) return null;

  return createPortal(
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 99999,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        boxSizing: "border-box",
        padding:
          "max(0.75rem, env(safe-area-inset-top)) max(0.75rem, env(safe-area-inset-right)) max(0.75rem, env(safe-area-inset-bottom)) max(0.75rem, env(safe-area-inset-left))",
      }}
    >
      {/* ── Backdrop ───────────────────────────────────────── */}
      <div
        onClick={onClose}
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          backgroundColor: "rgba(0, 0, 0, 0.5)",
          backdropFilter: "blur(4px)",
          WebkitBackdropFilter: "blur(4px)",
          transition: reduceMotion ? "none" : "opacity 200ms ease",
          opacity: visible ? 1 : 0,
        }}
      />

      {/* ── Panel ──────────────────────────────────────────── */}
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descId}
        tabIndex={-1}
        className={cn(
          "flex max-h-[min(92dvh,56rem)] w-full min-w-0 flex-col outline-none",
          className,
        )}
        style={{
          position: "relative",
          maxWidth: DRAWER_WIDTH[width],
          maxHeight: "min(92dvh, 56rem)",
          backgroundColor: "var(--color-card, #ffffff)",
          border: "1px solid var(--color-border, #e5e7eb)",
          borderRadius: "1rem",
          boxShadow:
            "0 25px 50px -12px rgba(0, 0, 0, 0.25), 0 0 0 1px rgba(0, 0, 0, 0.05)",
          transition: reduceMotion
            ? "none"
            : "opacity 250ms ease, transform 250ms cubic-bezier(0.32, 0.72, 0, 1)",
          opacity: visible ? 1 : 0,
          transform: reduceMotion
            ? "none"
            : visible
              ? "scale(1) translateY(0)"
              : "scale(0.96) translateY(8px)",
        }}
      >
        {/* ── Header ───────────────────────────────────────── */}
        {(title || headerActions) && (
          <div className="flex shrink-0 items-start justify-between gap-sm border-b border-border/50 px-md py-md sm:px-lg">
            <div className="min-w-0 flex-1">
              {title && titleId && (
                <h2
                  id={titleId}
                  className="text-lg font-bold text-foreground"
                >
                  {title}
                </h2>
              )}
              {description && descId && (
                <p
                  id={descId}
                  className="mt-0.5 text-xs text-foreground-secondary"
                >
                  {description}
                </p>
              )}
            </div>

            <div className="flex items-center gap-sm">
              {headerActions}
              <button
                type="button"
                onClick={onClose}
                aria-label="Close dialog"
                className="flex min-h-11 min-w-11 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-border/30 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-primary"
              >
                <X size={18} aria-hidden />
              </button>
            </div>
          </div>
        )}

        {/* ── Body ─────────────────────────────────────────── */}
        <div
          className={cn("flex-1 overflow-y-auto", bodyClassName)}
          style={{ borderRadius: "0 0 1rem 1rem" }}
        >
          {children}
        </div>
      </div>
    </div>,
    portalTarget,
  );
}
