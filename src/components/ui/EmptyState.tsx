import type { LucideIcon } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export interface EmptyStateProps {
  /** Lucide icon rendered in a teal badge above the title. */
  icon?: LucideIcon;
  /** Primary heading — keep to a short phrase (e.g. "No uploads yet"). */
  title: string;
  /** Supporting copy that explains what the user can do next. */
  message: string;
  /** Label for the call-to-action button. Requires `ctaAction` or `ctaHref`. */
  ctaLabel?: string;
  /** Click handler — renders a `<button>`. Ignored when `ctaHref` is set. */
  ctaAction?: () => void;
  /** URL — renders a Next.js `<Link>`. Takes precedence over `ctaAction`. */
  ctaHref?: string;
  /** Optional slot for a custom illustration (SVG, Image, Lottie, etc.) above the icon. */
  illustration?: ReactNode;
  /** Additional Tailwind classes merged onto the root container. */
  className?: string;
}

/**
 * Shared empty state used when a page or section has no data to display.
 *
 * Supports four configurations — mix and match as needed:
 *
 * **Icon only (minimal):**
 * ```tsx
 * <EmptyState icon={Inbox} title="No messages" message="You're all caught up." />
 * ```
 *
 * **With an onClick CTA (client component):**
 * ```tsx
 * <EmptyState
 *   icon={Upload}
 *   title="No uploads yet"
 *   message="Upload documents to get started."
 *   ctaLabel="Upload File"
 *   ctaAction={() => setOpen(true)}
 * />
 * ```
 *
 * **With a link CTA (works in server components):**
 * ```tsx
 * <EmptyState
 *   icon={Send}
 *   title="No requests yet"
 *   message="Request records from your providers."
 *   ctaLabel="New Request"
 *   ctaHref="/requests/new"
 * />
 * ```
 *
 * **With a custom illustration:**
 * ```tsx
 * <EmptyState
 *   icon={Users}
 *   illustration={<MyCustomSvg />}
 *   title="No family members"
 *   message="Add members to manage their records."
 *   ctaLabel="Add Member"
 *   ctaAction={() => {}}
 * />
 * ```
 */
export default function EmptyState({
  icon: Icon,
  title,
  message,
  ctaLabel,
  ctaAction,
  ctaHref,
  illustration,
  className,
}: EmptyStateProps) {
  const hasCta = ctaLabel && (ctaAction || ctaHref);

  return (
    <div
      className={cn(
        "glass flex flex-col items-center rounded-2xl px-6 py-16 text-center shadow-sm sm:px-12 sm:py-20",
        className,
      )}
    >
      {illustration && <div className="mb-6">{illustration}</div>}

      {Icon && (
        <div
          className={cn(
            "flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-pale text-teal-dark",
            illustration ? "mb-4" : "mb-5",
          )}
        >
          <Icon size={28} />
        </div>
      )}

      <h3 className="text-lg font-bold text-text-dark">{title}</h3>

      <p className="mt-2 max-w-sm text-sm leading-relaxed text-text-mid">
        {message}
      </p>

      {hasCta &&
        (ctaHref ? (
          <Link
            href={ctaHref}
            className="mt-6 inline-flex items-center rounded-lg bg-teal-dark px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-teal-mid"
          >
            {ctaLabel}
          </Link>
        ) : (
          <button
            type="button"
            onClick={ctaAction}
            className="mt-6 inline-flex items-center rounded-lg bg-teal-dark px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-teal-mid"
          >
            {ctaLabel}
          </button>
        ))}
    </div>
  );
}
