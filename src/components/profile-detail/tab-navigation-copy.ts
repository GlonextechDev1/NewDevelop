/**
 * Profile Section Navigation — Microcopy Constant (PD-896 / PD-895 / PD-899)
 *
 * Single source of truth for every string the navigation surface renders
 * OUTSIDE of the registry-sourced labels.
 *
 * Item labels are NOT in this file — they come verbatim from
 * `getOrderedProfileSections().map(s => s.label)`. Forking the labels
 * here would create two sources of truth and violate PD-896 §1.5.
 *
 * Landmark label `"Profile sections"` is NOT set by this module either
 * — it is owned by `ProfileDetailShell.tsx` (line 96), which stamps
 * `aria-label="Profile sections"` on the `<aside>` that wraps the
 * `nav` slot. The string below is a reference copy for PD-855 §E
 * Appendix A traceability only; PD-897's DOM sweep asserts the shell's
 * attribute matches this constant verbatim.
 *
 * Spec: docs/usability/pd-896-tab-navigation-copy.md (Appendix A)
 *
 * Tone gates inherited from PD-833 §5 + PD-870 §5.1 + PD-876 §4.1 +
 * PD-883 §4 + PD-887 §4 + PD-890 §4 + PD-896 §4:
 *   - No exclamation marks (anywhere — including ARIA values).
 *   - No emojis.
 *   - Sentence case (nav-item labels are sourced from the registry;
 *     the registry enforces sentence case at PD-855 §E §3.1).
 *   - No uppercase chrome anywhere on this surface.
 *   - No terminal punctuation on labels.
 *   - Present-active register; noun phrases only.
 *   - No "your" anywhere.
 *   - No imperative verbs anywhere.
 *   - No "Tab <N>" / "Section <N>" / "Click here" / "Tap here" /
 *     "Coming soon" / "TBD" / "N/A" / "Empty" / "Unknown".
 *
 * No interpolation sites at v1.
 *
 * If you change a string here, update PD-896 Appendix A in the same
 * change so the QA microcopy-parity sweep keeps passing.
 */
export const TAB_NAVIGATION_COPY = {
  /**
   * ARIA landmark label for the `<aside>` wrapping this nav. Sourced
   * here for reference only — the actual attribute is set on the shell
   * (ProfileDetailShell.tsx line 96). PD-897 verifies the shell's
   * string matches this constant verbatim.
   */
  landmarkLabel: "Profile sections",

  /**
   * ARIA-current value used on the active nav item.
   *
   * Per ARIA 1.2 §6.6.2, `"location"` is the correct token when the
   * current-item relationship is "the current item within a set of
   * items in a container or context", which describes the
   * nav-vs-section-stack relationship exactly. `"page"` is incorrect
   * (this is not a paginated list); `"true"` is legal but less
   * specific.
   */
  ariaCurrent: "location",
} as const;

export type TabNavigationCopy = typeof TAB_NAVIGATION_COPY;
