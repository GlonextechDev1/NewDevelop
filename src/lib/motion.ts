import type { Transition, Variants } from "framer-motion";

/*  ═══════════════════════════════════════════════════════════════════════════
    Centralized Motion System (PD-251 / PD-256)
    ─────────────────────────────────────────────────────────────────────────
    Single source of truth for every motion preset used in the app.
    Import what you need — never define raw values inline.

    Framer Motion respects `prefers-reduced-motion` automatically when using
    `<LazyMotion features={domAnimation}>` or the `useReducedMotion()` hook.
    ═══════════════════════════════════════════════════════════════════════ */

// ── Shared timing constants ────────────────────────────────────────────────
const EASE_OUT: [number, number, number, number] = [0.25, 0.46, 0.45, 0.94];
const EASE_IN_OUT: [number, number, number, number] = [0.45, 0, 0.55, 1];

export const duration = {
  fast: 0.2,
  normal: 0.35,
  slow: 0.5,
  slowest: 0.65,
} as const;

export const spring = {
  snappy: { type: "spring", stiffness: 400, damping: 30 } satisfies Transition,
  gentle: { type: "spring", stiffness: 260, damping: 25 } satisfies Transition,
} as const;

// ── 1. Page fade-in (PD-256) ───────────────────────────────────────────────
export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: duration.normal, ease: EASE_OUT },
  },
};

// ── 2. Fade-in with upward slide — hero sections, content blocks ───────────
export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: duration.slow, ease: EASE_OUT },
  },
};

// ── 3. Scale entrance — imagery / visual panels ────────────────────────────
export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: duration.slow, ease: EASE_OUT },
  },
};

// ── 4. Card hover lift (PD-255) ────────────────────────────────────────────
export const cardHover = {
  rest: { y: 0, boxShadow: "var(--elevation-raised)" },
  hover: {
    y: -4,
    boxShadow: "var(--elevation-floating)",
    transition: { duration: duration.fast, ease: EASE_OUT },
  },
} satisfies Variants;

// ── 5. Modal entry (PD-252) ────────────────────────────────────────────────
export const modalOverlay: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: duration.fast, ease: EASE_OUT },
  },
  exit: {
    opacity: 0,
    transition: { duration: duration.fast, ease: EASE_IN_OUT },
  },
};

export const modalContent: Variants = {
  hidden: { opacity: 0, scale: 0.96, y: 8 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: duration.normal, ease: EASE_OUT },
  },
  exit: {
    opacity: 0,
    scale: 0.96,
    y: 8,
    transition: { duration: duration.fast, ease: EASE_IN_OUT },
  },
};

// ── 6. Slide panel — drawers, side-sheets (PD-254) ────────────────────────
export const slidePanelRight: Variants = {
  hidden: { x: "100%" },
  visible: {
    x: 0,
    transition: { duration: duration.normal, ease: EASE_OUT },
  },
  exit: {
    x: "100%",
    transition: { duration: duration.fast, ease: EASE_IN_OUT },
  },
};

export const slidePanelLeft: Variants = {
  hidden: { x: "-100%" },
  visible: {
    x: 0,
    transition: { duration: duration.normal, ease: EASE_OUT },
  },
  exit: {
    x: "-100%",
    transition: { duration: duration.fast, ease: EASE_IN_OUT },
  },
};

export const slidePanelBottom: Variants = {
  hidden: { y: "100%" },
  visible: {
    y: 0,
    transition: { duration: duration.normal, ease: EASE_OUT },
  },
  exit: {
    y: "100%",
    transition: { duration: duration.fast, ease: EASE_IN_OUT },
  },
};

// ── 7. Stagger container — orchestrate children sequentially ───────────────
export function stagger(staggerMs = 60): Variants {
  return {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: staggerMs / 1000,
        delayChildren: 0.05,
      },
    },
  };
}

// ── 8. Float loop — decorative idle motion (e.g. VaultCard) ────────────────
export const float: Variants = {
  animate: {
    y: [0, -8, 0],
    transition: {
      duration: 4,
      ease: "easeInOut",
      repeat: Infinity,
    },
  },
};
