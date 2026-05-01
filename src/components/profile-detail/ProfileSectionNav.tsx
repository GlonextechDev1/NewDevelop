"use client";

/**
 * Profile Section Navigation — Registry-driven nav surface (PD-895 / PD-899)
 *
 * Registry-driven navigation surface that fills the `nav` slot of
 * `<ProfileDetailShell>`. The shell already carries the sticky
 * desktop-rail CSS (`md:grid-cols-[220px_1fr]`,
 * `lg:grid-cols-[260px_1fr]`, `md:sticky` positioning) and the
 * `<aside aria-label="Profile sections">` landmark — this component
 * renders the list of links inside that landmark AND owns the
 * switching behaviour on the client.
 *
 * Layering
 * --------
 * PD-895 (prior pass) landed the presentational scaffold:
 *   - `<nav><ul><li><a href="#section-<id>">{Icon} {label}</a>`.
 *   - Static `activeId` (first registry entry).
 *   - Native hash navigation on click (instant jump, non-smooth).
 *
 * PD-899 (this pass) layers the behaviour on top, in-place:
 *   - Initial hash reader (deep-link) — honours `#section-<id>` on
 *     first paint, scrolls the matching section into view, and seeds
 *     `activeId` from the URL (PD-896 §3.3 deep-link contract).
 *   - Scrollspy via `IntersectionObserver` with the
 *     `rootMargin: "-30% 0px -70% 0px"` band (PD-896 §3.1 ADR-3).
 *     The topmost intersecting section wins when multiple overlap,
 *     so the active indicator never ambiguously references the
 *     "second-visible" section.
 *   - URL hash sync: `history.replaceState` on scroll-driven updates
 *     (no back-button spam) and `history.pushState` on explicit
 *     clicks (intentional navigation entries the user can rewind).
 *     Canonical URL cleaning: when the **first** section becomes
 *     active through scroll, the hash is dropped from the URL
 *     (PD-896 §3.3 + ADR-4 — the default landing state has no hash).
 *   - Reduced-motion respect: `prefers-reduced-motion: reduce`
 *     swaps smooth-scroll for an instant jump (PD-896 §3.2 ADR-3
 *     reduced-motion clause).
 *   - Click-time telemetry: every activation fires
 *     `trackHeroAction("view-section-<id>", …)`. Scroll-driven
 *     active-state changes are intentionally NOT tracked
 *     (PD-896 §3.1 ADR-5) — they'd be event-noise at analytics volume.
 *
 * What's still explicitly out of scope here
 * -----------------------------------------
 * - No `role="tablist"`/`role="tab"` ARIA pattern. PD-896 §3.1 ADR-2
 *   ratifies the **navigation landmark** semantics: all sections are
 *   mounted, the component is a table of contents, and the
 *   `aria-current="location"` + `aria-label="Profile sections"` pair
 *   carries the semantic contract.
 * - No roving `tabindex` keyboard model. Keyboard activation is the
 *   native link contract (Tab / Shift-Tab / Enter) — correct for a
 *   navigation landmark, and audited by the axe/QA pass in PD-897.
 *
 * Why 'use client'
 * ----------------
 * PD-896 §3.1 ADR-1: IntersectionObserver, `window.history`, and
 * `window.matchMedia` are browser-only APIs, and the effect-driven
 * `activeId` state must live in the client module graph.
 *
 * Why registry-driven (no hardcoded list)
 * ---------------------------------------
 * PD-896 §1.5 registry-length-parity invariant restatement:
 *   `PROFILE_SECTIONS.length === skeletonCount(loading.tsx) ===
 *    navItemCount(ProfileSectionNav)`
 * Hardcoding a 6-item list here would break the invariant the moment a
 * future ticket (e.g., PART 2 PD-904) extends the registry. Every item
 * rendered by this component MUST come from `getOrderedProfileSections()`.
 *
 * Why no props beyond `profile`
 * -----------------------------
 * PD-896 Appendix D: component is a closed object over the registry.
 * No `sections`, `activeId`, `onNavigate`, or `className` props — each
 * would invite callers to fork the list or drift the visual treatment.
 * `profile` is consumed solely for telemetry context (`profileId`,
 * `profileType`) fed into `trackHeroAction`.
 *
 * Spec: docs/usability/pd-896-tab-navigation-copy.md
 *       (§1 placement, §2 inventory, §3 interaction model,
 *        §4 tone gates, §6 telemetry contract, §8 deep-linking)
 */
import {
  type MouseEvent as ReactMouseEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import { getOrderedProfileSections } from "@/components/profile-detail/section-registry";
import { TAB_NAVIGATION_COPY } from "@/components/profile-detail/tab-navigation-copy";
import {
  type SectionNavActionId,
  trackHeroAction,
} from "@/lib/profile-detail/hero-telemetry";
import type { DetailProfile } from "@/lib/profile-detail/types";
import { cn } from "@/lib/utils";

export interface ProfileSectionNavProps {
  /**
   * The resolved profile. Only `id` and `profileType` are consumed,
   * and only for telemetry context (`trackHeroAction(…, { profileId,
   * profileType })`). The navigation item list is profile-agnostic by
   * design (PD-896 Appendix E) and comes from the registry.
   */
  profile: DetailProfile;
}

/**
 * Coerce a registry section id to its telemetry action id. The enum
 * on the telemetry side (`SECTION_NAV_ACTION_IDS`) is 1:1 with the
 * registry (PD-896 §6), so the `as` is safe — and the enum will
 * expand in the same PR the registry does (PD-896 Appendix B).
 */
function getSectionNavActionId(sectionId: string): SectionNavActionId {
  return `view-section-${sectionId}` as SectionNavActionId;
}

/**
 * Returns `true` when the OS / browser reports that the user has
 * asked for reduced motion. SSR-safe (falls back to `false`).
 */
function prefersReducedMotion(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return false;
  }
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Scrollspy activation band. Sections whose top crosses into the
 * middle 40% of the viewport (`-30%` from the top, `-70%` from the
 * bottom) count as "active." Matches PD-896 §3.1 ADR-3.
 *
 * Extracted as a module-level constant so QA can reference it
 * verbatim when writing IntersectionObserver-mocked unit tests.
 */
const SCROLLSPY_ROOT_MARGIN = "-30% 0px -70% 0px";

/**
 * Window (ms) during which scrollspy-driven `activeId` updates are
 * ignored after an explicit click-to-scroll. Smooth-scroll crosses
 * multiple observer thresholds; without this guard the active
 * indicator "flickers" through intermediate sections en route to
 * the destination. 600 ms comfortably covers a full-page smooth
 * scroll at the sections' typical heights; under reduced-motion the
 * jump is instantaneous and the window simply expires unused.
 */
const CLICK_SUPPRESS_WINDOW_MS = 600;

export default function ProfileSectionNav({ profile }: ProfileSectionNavProps) {
  const sections = getOrderedProfileSections();
  const firstSectionId = sections[0]?.id ?? "personal-information";

  /**
   * Initial active id = first section in registry order. The
   * deep-link effect below will overwrite this during first paint
   * when the URL carries a `#section-<id>` hash.
   */
  const [activeId, setActiveId] = useState<string>(() => firstSectionId);

  /**
   * Epoch (ms) before which scrollspy updates are suppressed because
   * the user just clicked a nav item. Stored in a ref because it's
   * consulted from an effect callback that we don't want to re-bind
   * on every state change.
   */
  const suppressScrollspyUntilRef = useRef<number>(0);

  // --- Deep-link reader (runs once on mount) -----------------------------
  //
  // If the page was loaded with `#section-<id>` in the URL, honour it:
  // seed `activeId` from the hash and scroll the matching section into
  // view after first paint. Browsers already perform a best-effort jump
  // to the anchor at parse time, but it happens BEFORE our sticky-
  // header CSS and `scroll-mt-2xl` spacers settle, so we re-scroll on
  // `requestAnimationFrame` to put the top of the section cleanly
  // below the sticky topbar.
  useEffect(() => {
    if (typeof window === "undefined") return;
    const hash = window.location.hash;
    if (!hash.startsWith("#section-")) return;
    const candidateId = hash.slice("#section-".length);
    const match = sections.find((s) => s.id === candidateId);
    if (!match) return;
    setActiveId(match.id);
    // Suppress scrollspy briefly — otherwise the smooth re-scroll
    // would race the observer and stutter the active indicator.
    suppressScrollspyUntilRef.current = Date.now() + CLICK_SUPPRESS_WINDOW_MS;
    const rafId = window.requestAnimationFrame(() => {
      const el = document.getElementById(`section-${match.id}`);
      if (!el) return;
      el.scrollIntoView({
        behavior: prefersReducedMotion() ? "auto" : "smooth",
        block: "start",
      });
    });
    return () => {
      window.cancelAnimationFrame(rafId);
    };
    // `sections` is stable for the lifetime of the registry; listing
    // it silences the exhaustive-deps lint without creating a re-run.
  }, [sections]);

  // --- Scrollspy (IntersectionObserver) ----------------------------------
  useEffect(() => {
    if (
      typeof window === "undefined" ||
      typeof IntersectionObserver === "undefined"
    ) {
      return;
    }

    const elements = sections
      .map((s) => document.getElementById(`section-${s.id}`))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        // Honour the click-suppression window so in-flight smooth-
        // scrolls don't cause the active indicator to tick through
        // every section on the way to the target.
        if (Date.now() < suppressScrollspyUntilRef.current) {
          return;
        }

        const intersecting = entries
          .filter((e) => e.isIntersecting)
          .sort(
            (a, b) => a.boundingClientRect.top - b.boundingClientRect.top,
          );

        const first = intersecting[0];
        if (!first) return;

        const topmost = first.target as HTMLElement;
        const sectionId = topmost.id.replace(/^section-/, "");

        setActiveId((prev) => (prev === sectionId ? prev : sectionId));

        // Keep the URL in sync without polluting the back-button
        // history. Clean-URL rule: the first registry entry is the
        // page's default landing state and should never carry a
        // hash in the address bar (PD-896 §3.3).
        try {
          const url = new URL(window.location.href);
          const nextHash =
            sectionId === firstSectionId ? "" : `#section-${sectionId}`;
          if (url.hash !== nextHash) {
            url.hash = nextHash;
            window.history.replaceState(
              window.history.state,
              "",
              url.toString(),
            );
          }
        } catch {
          // `new URL` throws on exotic `location.href` values (none
          // in practice in the app, but we defensively swallow so
          // scrollspy never breaks the page).
        }
      },
      { rootMargin: SCROLLSPY_ROOT_MARGIN, threshold: 0 },
    );

    elements.forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
    };
  }, [sections, firstSectionId]);

  // --- Click handler -----------------------------------------------------
  const handleClick = useCallback(
    (event: ReactMouseEvent<HTMLAnchorElement>, sectionId: string) => {
      // Let modifier-keyed clicks (open-in-new-tab, save-target-as,
      // middle-click, ...) fall through to the browser so native
      // affordances keep working.
      if (
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey ||
        event.button !== 0
      ) {
        return;
      }

      event.preventDefault();

      const el = document.getElementById(`section-${sectionId}`);
      if (!el) return;

      setActiveId(sectionId);
      suppressScrollspyUntilRef.current =
        Date.now() + CLICK_SUPPRESS_WINDOW_MS;

      el.scrollIntoView({
        behavior: prefersReducedMotion() ? "auto" : "smooth",
        block: "start",
      });

      // Explicit navigation intent → push a history entry so
      // back/forward rewinds one nav step at a time.
      try {
        const url = new URL(window.location.href);
        url.hash = `section-${sectionId}`;
        window.history.pushState(window.history.state, "", url.toString());
      } catch {
        // See scrollspy: defensive swallow.
      }

      trackHeroAction(getSectionNavActionId(sectionId), {
        profileId: profile.id,
        profileType: profile.profileType,
      });
    },
    [profile.id, profile.profileType],
  );

  return (
    <nav className="w-full" aria-label={TAB_NAVIGATION_COPY.landmarkLabel}>
      <ul
        role="list"
        className={cn(
          // Mobile (< md): horizontal pill row, scrollable on overflow.
          "flex flex-row gap-sm overflow-x-auto",
          // Desktop (md+): vertical rail list.
          "md:flex-col md:gap-xs md:overflow-visible",
        )}
      >
        {sections.map((section) => {
          const Icon = section.icon;
          const isActive = section.id === activeId;
          const href = `#section-${section.id}`;

          return (
            <li key={section.id} className="shrink-0 md:shrink">
              <a
                href={href}
                onClick={(event) => handleClick(event, section.id)}
                aria-current={
                  isActive ? TAB_NAVIGATION_COPY.ariaCurrent : undefined
                }
                className={cn(
                  // Shared: flex row, icon + label, transition on colour only.
                  "flex items-center gap-sm rounded-card text-sm font-medium whitespace-nowrap",
                  "transition-colors duration-150",
                  // Focus + hover states (non-active baseline chrome).
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                  "hover:bg-foreground-muted/30",
                  // Mobile: pill shape, 44+px hit area via py-sm px-md.
                  "px-md py-sm",
                  // Desktop: full-rail-width row, left-border accent slot.
                  "md:w-full md:rounded-none md:border-l-4 md:border-transparent md:pl-md md:pr-sm md:py-tight",
                  // Active-state affordance.
                  isActive
                    ? [
                        "bg-foreground-muted/40 text-secondary",
                        "md:border-l-4 md:border-secondary md:bg-foreground-muted/30",
                      ]
                    : "text-foreground",
                )}
              >
                <Icon
                  aria-hidden="true"
                  className={cn(
                    "h-4 w-4 shrink-0",
                    isActive
                      ? "text-secondary"
                      : "text-foreground-secondary",
                  )}
                  strokeWidth={2}
                />
                <span className="overflow-hidden text-ellipsis">
                  {section.label}
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
