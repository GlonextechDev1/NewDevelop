# P-P NEXUS (nexusapp)

Next.js frontend for the P-P NEXUS healthcare landing experience. Built with the App Router, TypeScript, and Tailwind CSS.

## Tech stack (PD-113)

| Area | Choice |
|------|--------|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| Component library | shadcn/ui |
| Forms | React Hook Form |
| Validation | Zod |
| Data fetching | TanStack Query |
| Icons | Lucide React |
| Animations | Framer Motion |

## Frontend folder structure (PD-47)

The `src/` tree is organised by product discipline:

```
src/
├── app/              # Next.js App Router (layout.tsx, page.tsx, globals.css)
├── assets/           # Static assets (e.g. logo.svg)
├── components/       # Shared reusable UI (Navbar, Hero, FeatureCard, …)
│   └── ui/           # shadcn/ui components (auto-generated)
├── config/           # Navigation, constants, env-related config
├── features/         # Feature-scoped UI and logic (demo/ validates PD-50 boundaries)
├── hooks/            # Reusable hooks
├── lib/              # Shared internals (utils.ts, API client)
├── providers/        # Client-side providers (QueryClientProvider, etc.)
├── services/         # Backend API layer (demoClient.ts stub for demo feature)
├── store/            # State management
├── types/            # Shared TypeScript types / DTOs
└── utils/            # General helpers
```

### Modular scaling (PD-50)

- **Shared UI** lives in `components/`. **Product flows** live under `features/<name>/`.
- Import feature entry points from the barrel when present: `import { DemoPanel } from '@/features/demo'`.
- **Services** (`services/`) hold API-facing functions; feature components call those instead of inlining fetch logic.
- The **`features/demo`** slice (`DemoPanel` + `services/demoClient.ts`) exists only to prove imports, async service stubs, and the app shell compose without breaking the tree. Remove or replace when real features land.

## Route architecture (PD-158)

See **[ROUTES.md](./ROUTES.md)** for the complete route tree, naming conventions,
route group strategy, and dynamic segment patterns.

## Design tokens (PD-206) — Done

All colors live in **one file**: `src/app/globals.css` inside the `@theme` block (light) and `.dark` override. Components consume them via Tailwind classes — **never** use raw hex, `rgba()`, or default Tailwind palette names (`red-500`, `amber-300`, etc.).

### Token map

| Token | Role | Tailwind class examples |
|-------|------|------------------------|
| `primary` | Main interactive / brand | `bg-primary`, `text-primary`, `outline-primary` |
| `secondary` | Deeper brand, primary CTAs | `bg-secondary`, `text-secondary` |
| `accent` | Lighter brand, gradients, glows | `to-accent`, `bg-accent/12` |
| `background` | Page background | `bg-background` (aliased as `bg-bg-page`) |
| `card` | Card / surface fill | `bg-card` (aliased as `bg-bg-white`) |
| `border` | Borders, dividers | `border-border` |
| `foreground` | Primary body text | `text-foreground` (aliased as `text-text-dark`) |
| `foreground-secondary` | Secondary body text | `text-foreground-secondary` (aliased as `text-text-mid`) |
| `muted-foreground` | Captions, placeholders | `text-muted-foreground` |
| `success` | Positive states | `text-success`, `bg-success` |
| `warning` / `-subtle` / `-border` / `-foreground` | Caution badges, banners | `bg-warning-subtle text-warning-foreground border-warning-border` |
| `error` | Validation, destructive | `border-error`, `text-error` |
| `trust` | Security / compliance accent (violet) | `text-trust`, `bg-trust/12` |
| `teal-pale` | Hover tint, pale highlight surface | `bg-teal-pale` |
| `staging` / `-subtle` / `-border` / `-foreground` | Non-prod staging badge | `bg-staging-subtle text-staging-foreground` |

### Shared utilities

| Class | Purpose |
|-------|---------|
| `glass` / `glass-sm` / `glass-heavy` | Glassmorphic surfaces (blur + card-derived fill) |
| `glow-teal` | Soft ambient accent glow |
| `bg-radial-accent-soft` / `bg-radial-accent-medium` | Hero / decorative radial blobs |
| `shadow-primary-cta` | Primary-button hover lift shadow |

### Legacy aliases

Older classes (`bg-teal-dark`, `text-text-mid`, `bg-bg-white`, etc.) still work — they point to semantic tokens via `var()`. **Prefer semantic names** in new code; legacy aliases exist only for backward compatibility and will be deprecated.

### Rules

1. **One source of truth** — edit `globals.css @theme` / `.dark`, nowhere else.
2. **No hardcoded colors** — no inline `#hex`, `rgb()`, or default palette classes.
3. **Dark mode for free** — the `.dark` block overrides every token; components don't need conditional dark styles for color.
4. **Swapping the brand** — replace hex values in `@theme` + `.dark`; no component changes needed.

## Spacing system (PD-211)

All spacing is defined in **`src/app/globals.css`** inside `@theme` as `--spacing-*`. Tailwind exposes these as **`p-*`, `m-*`, `gap-*`, `px-*`, etc.** using the same token names (for example `p-md`, `gap-lg`, `mt-2xl`).

### Scale

| Token | Rem | Px (≈) | Typical use |
|-------|-----|--------|-------------|
| `xs` | 0.25 | 4 | Micro gaps, tight stacks |
| `sm` | 0.5 | 8 | Icon gaps, compact controls |
| `tight` | 0.75 | 12 | Nav item padding, breadcrumbs |
| `md` | 1 | 16 | Default padding, main content gutters |
| `lg` | 1.5 | 24 | Section spacing, sidebar padding |
| `xl` | 2 | 32 | Large section gaps |
| `2xl` | 3 | 48 | Page header blocks, major vertical rhythm |
| `3xl` | 4 | 64 | Hero / marketing scale |

### Shell usage

These components are aligned to the scale first: **`app/(protected)/layout.tsx`**, **`ProtectedTopNav`**, **`ProtectedFamilyNav`**, **`PageShell`**, **`app/(auth)/layout.tsx`**, **`app/(admin)/layout.tsx`**. Prefer named tokens over raw `p-4` / `gap-3` in new shell or layout code.

### Top app bar (`ProtectedTopNav`) — PD-385

- **Component**: `src/components/ui/ProtectedTopNav.tsx` (client), rendered from `ProtectedShell`.
- **Layout**: Brand + contextual page title (from `getProtectedPageTitle()` in `src/lib/page-title.ts`), desktop search field, mobile search icon, notifications control, overflow (⋯) menu, and account initials linking to Settings.
- **Title mapping**: Longest-prefix match against `NAVIGATION` in `src/config/navigation.ts`, plus fallbacks for dynamic routes (e.g. `/requests/[id]`, `/family-vault/[profileId]`).
- **Look & motion**: Same linear gradient and soft radial accents as the auth login shell (`linear-gradient(150deg, #e4f4ef 0%, #eef8f4 35%, #e0f2ec 70%, #e8f5f0 100%)`); light Framer Motion on notifications and ambient layers; honors `prefers-reduced-motion`.
- **Overflow menu**: Settings and Help; footer note documents room for future actions. Click-outside and Escape close the panel.
- **Resilience**: Safe-area insets on the header, capped dropdown width on narrow viewports, `touch-manipulation` on icon targets.

### Horizontal function nav (`ProtectedFamilyNav`) — PD-398

- **Component**: `src/components/ui/ProtectedFamilyNav.tsx` (client), rendered from `ProtectedShell` between the top bar and `<main>`.
- **Data source**: `NAVIGATION` groups from `src/config/navigation.ts`. First `FAMILY_NAV_MAX_VISIBLE` (5) groups are primary tabs; the rest collapse into a **"More"** overflow dropdown.
- **Single-item groups** (e.g. Dashboard, Family Vault) render as direct links.
- **Multi-item groups** (e.g. Records & Timeline, Care Workflows, Hubs) render as **dropdown sub-menus**: clicking the group label reveals child links.
- **Overflow "More"**: Groups beyond the visible cap appear in a single overflow dropdown, sectioned by group label.
- **Active state**: Parent tab highlights when any child route matches (`isNavGroupActive`).
- **Adding a new page**: Add the route to `ROUTES`, add a `NavItem` to the appropriate `NavGroup` in `NAVIGATION` — the nav and sub-menus update automatically.
- **Extending (future)**: The story notes recency-based swapping, family grouping, and context-aware shifts. Replace the static `NAVIGATION` slice with a dynamic source; the component consumes whatever groups it receives.
- **Styling**: Glassmorphic bar consistent with the top app bar. Framer Motion on sub-menu open/close. `touch-manipulation` on all targets, safe-area insets, capped dropdown widths.

### Dashboard header (`DashboardHeader`) — PD-404

- **Component**: `src/components/ui/DashboardHeader.tsx` (client), consumed by `/dashboard` page.
- **Data source**: User name and email from `useAuth()` — greeting adapts dynamically.

#### Sections

| Section | Content | Breakpoints |
|---------|---------|-------------|
| **Welcome row** | Time-of-day greeting + user first name (from AuthProvider), avatar with initials, subtitle copy | Stacks vertically on mobile; side-by-side on `sm+` |
| **Quick Action Buttons** | Upload Document, New Request, Share Summary — config-driven links using `<Button>` variants (`secondary`, `outline`, `primary`) | Wrap on mobile; inline row on `sm+` |
| **Summary Status Cards** | 3 cards: Latest Visit (with follow-up badge), Active Meds (count + list), Allergies (with critical badge) | 1 col mobile → 2 col `sm` → 3 col `lg` |

#### Animation

- Staggered Framer Motion entrance using `stagger(70)` + `fadeInUp` from `@/lib/motion`.
- Summary cards have a subtle `whileHover` lift (`y: -3`); respects `prefers-reduced-motion`.

#### Responsiveness (PD-409)

- Safe-area insets via `env(safe-area-inset-left/right)`.
- `touch-manipulation` on avatar, quick action buttons, and summary cards.
- `truncate` on greeting and subtitle; `line-clamp-2` on card detail text.
- `min-w-0` on flex containers to prevent overflow with long names.

#### Extending

- **Real data**: Replace the static `SUMMARY_CARDS` array with API-driven data; the component renders whatever cards it receives.
- **Adding quick actions**: Add an entry to the `QUICK_ACTIONS` array — the layout adapts automatically.
- **Profile context**: When richer user data is available (role, last login, plan), extend the subtitle area.

### Dashboard Quick Action Cards (`DashboardQuickActions`) — PD-410

- **Component**: `src/components/ui/DashboardQuickActions.tsx` (client), consumed by `/dashboard` page below `DashboardHeader`.
- **Data source**: Static `QUICK_ACTION_CARDS` config array — each entry has `title`, `description`, `icon`, `href`, `iconBg`, `iconColor`.

#### Cards

| Card | Icon | Route | Icon color |
|------|------|-------|------------|
| Upload Record | `Upload` | `/uploads` | Primary (teal) |
| Add Family Member | `UserPlus` | `/family-vault` | Trust (violet) |
| Request Records | `Send` | `/requests` | Accent (green) |
| Share Records | `Share2` | `/shares` | Secondary (dark teal) |
| View Timeline | `Clock` | `/timeline` | Warning (amber) |

#### Layout

- Each card is an `<a>` (via Next.js `<Link>`) wrapping a glassmorphic `Card` with icon, title, description, and a hover/focus-reveal "Go →" CTA.
- Responsive grid: `1 col` (< 400px) → `2 col` (400px+) → `3 col` (`sm`) → `5 col` (`lg`)
- Staggered Framer Motion entrance (`stagger(60)` + `fadeInUp`); hover lift (`y: -4`).

#### Accessibility (PD-421)

- `role="list"` / `role="listitem"` on grid and cards for screen readers.
- Descriptive `aria-label` on each link: title + description combined.
- `focus-visible:outline-primary` on links; "Go →" CTA appears on `group-focus-visible` (keyboard), not just hover.
- `aria-hidden="true"` on decorative icons and CTA text.
- `touch-manipulation` on all card wrappers for mobile tap responsiveness.

#### Extending

- **Adding a card**: Push a new entry to `QUICK_ACTION_CARDS` — the grid adapts automatically.
- **Real data**: Replace static config with API-driven actions (e.g. user-specific shortcuts).
- **Linking to modals**: Change `href` to an `onClick` handler when actions open modals instead of navigating.

### Rules

1. **One source of truth** — edit spacing only in `globals.css` `@theme`.
2. **Prefer semantic spacing classes** — `p-md` over `p-4` where the value matches the scale.
3. **Rare one-offs** — icon-inset offsets (e.g. `pl-9` for a search field with a left icon) may stay numeric until a pattern repeats.

### Review checklist (PD-213)

Use this for design/dev sign-off on PD-211:

- [ ] Sidebar and main content padding feel consistent at `md` and `lg` breakpoints.
- [ ] Top bar and family nav align visually; no accidental “almost the same” gaps from mixed numeric and token classes.
- [ ] Auth and admin shells match the same rhythm as the protected shell where applicable.
- [ ] Changing `--spacing-md` in `globals.css` updates layout density predictably.

## Radius, shadow, blur, and elevation tokens (PD-214) — Done

All values live in `src/app/globals.css` under `@theme` (light) and `.dark`. Components use Tailwind classes or the utility classes below.

### Radius

| Token | Px | Typical use |
|-------|-----|-------------|
| `radius-sm` | 8 | Inputs, small controls |
| `radius-md` | 16 | Cards, section panels |
| `radius-lg` | 24 | Modals, dialogs |
| `radius-xl` | 32 | Hero cards, large containers |
| `radius-card` | 16 | Alias — any card surface |
| `radius-modal` | 24 | Alias — modal / dialog |
| `radius-pill` | 9999 | Buttons, badges, tags |

Use as: `rounded-card`, `rounded-modal`, `rounded-pill`, `rounded-sm`, etc.

### Shadow (elevation depth)

| Token | Level | Use |
|-------|-------|-----|
| `shadow-sm` | Subtle | Cards at rest, nav bars |
| `shadow-md` | Medium | Dropdowns, floating panels |
| `shadow-lg` | Heavy | Modals, overlays |
| `shadow-primary-cta` | CTA lift | Primary button hover |

### Blur intensity

| Token | Px | Use |
|-------|-----|-----|
| `blur-sm` | 8 | Light glass, hover states |
| `blur-md` | 12 | Default glass surfaces |
| `blur-lg` | 20 | Heavy glass, overlays |
| `blur-xl` | 32 | Full-screen overlays, modals |

### Soft borders

| Token | Use |
|-------|-----|
| `--border-soft` | Glass surface border (card-tinted, bright) |
| `--border-soft-subtle` | Muted divider on glass (border-tinted, translucent) |

These are consumed by `.glass-*` and `.elevation-*` utilities; rarely used directly.

### Glassmorphic utilities

| Class | Blur | Background | Border | When to use |
|-------|------|------------|--------|-------------|
| `glass-sm` | `blur-sm` (8px) | 50% card | Subtle | Light overlays, hover popups |
| `glass` | `blur-md` (12px) | 70% card | Soft | Default glass surface |
| `glass-heavy` | `blur-lg` (20px) | 85% card | Soft | Dense content panels, sidebars |

### Elevation tiers

| Class | Shadow | Blur | Border | Hierarchy level |
|-------|--------|------|--------|-----------------|
| `elevation-flat` | None | None | None | Inline / embedded content |
| `elevation-raised` | `shadow-sm` | None | Subtle | Cards, list items |
| `elevation-floating` | `shadow-md` | `blur-sm` | Soft | Dropdowns, popovers |
| `elevation-overlay` | `shadow-lg` | `blur-lg` | Soft | Modals, command palette |

### Rules

1. **One source of truth** — all radius, shadow, blur, border, and elevation values in `globals.css @theme` / `.dark`.
2. **Compose, don't duplicate** — use `glass-*` or `elevation-*` instead of manually combining `shadow-*` + `backdrop-blur-*` + `border`.
3. **Radius naming** — prefer semantic aliases (`rounded-card`, `rounded-pill`) over generic (`rounded-2xl`).
4. **Dark mode** — `.dark` overrides shadow intensity automatically; no per-component dark styling needed.

### Review checklist (PD-215)

- [ ] Glass utilities render a frosted, layered look on both light and dark themes.
- [ ] Elevation tiers create clear visual hierarchy (flat < raised < floating < overlay).
- [ ] Radius tokens map correctly (card = 16px, modal = 24px, pill = full-round).
- [ ] Changing `--blur-md` in `globals.css` updates all glass surfaces predictably.

## Button variants (PD-220) — Done

Reusable `<Button>` component at **`src/components/ui/Button.tsx`**. Built with CVA (class-variance-authority) + Radix Slot.

### Variants

| Variant | Appearance | Use |
|---------|------------|-----|
| `primary` | Filled teal, pill, hover lift + glow | Main CTAs (Get Started, Submit) |
| `secondary` | Pale teal fill, pill | Lower-priority positive actions |
| `ghost` | Transparent, rounded-lg | Inline actions, nav items |
| `outline` | Bordered, pill, hover tint | Alternative actions, filters |
| `danger` | Red fill, pill, hover lift | Destructive actions (Delete, Remove) |

### Sizes

| Size | Height | Use |
|------|--------|-----|
| `sm` | 32px | Compact controls, table actions |
| `md` | 40px | Default — forms, toolbars |
| `lg` | 48px | Hero CTAs, page-level actions |
| `icon` | 36x36 | Icon-only buttons (close, menu) |

### Props

| Prop | Type | Default | Purpose |
|------|------|---------|---------|
| `variant` | `primary \| secondary \| ghost \| outline \| danger` | `primary` | Visual style |
| `size` | `sm \| md \| lg \| icon` | `md` | Dimensions |
| `loading` | `boolean` | `false` | Shows spinner, disables interaction, sets `aria-busy` |
| `disabled` | `boolean` | `false` | 50% opacity, `pointer-events-none` |
| `leftIcon` | `LucideIcon` | — | Icon before label |
| `rightIcon` | `LucideIcon` | — | Icon after label |
| `asChild` | `boolean` | `false` | Renders as child element (e.g. Next.js `<Link>`) via Radix Slot |

### Usage examples

```tsx
import { ArrowRight, Trash2 } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

<Button>Submit</Button>
<Button variant="secondary" size="sm">Save Draft</Button>
<Button variant="ghost" leftIcon={ArrowRight}>Continue</Button>
<Button variant="danger" leftIcon={Trash2} loading={isDeleting}>Delete</Button>
<Button size="icon" variant="ghost" leftIcon={X} />
<Button asChild><Link href="/register">Get Started</Link></Button>
```

### Rules

1. **Use `<Button>` for every action** — no inline `<button className="...">` hacks.
2. **`asChild` for links** — wrap `<Link>` with `<Button asChild>` to get button styling on a real anchor.
3. **Icon-only buttons** — use `size="icon"` with `leftIcon`; no text children.
4. **Loading replaces icon** — spinner auto-replaces the `leftIcon` during loading state.

## Input field system (PD-228) — Done

Form-ready input primitives at **`src/components/ui/`**. All components use `forwardRef` and are compatible with React Hook Form's `register()`.

### Components

| Component | File | Purpose |
|-----------|------|---------|
| **InputWrapper** | `ui/InputWrapper.tsx` | Shared layout: label above, input slot, error/helper below |
| **Input** | `ui/Input.tsx` | Base text input with `leftIcon`/`rightIcon` slots |
| **PasswordInput** | `ui/PasswordInput.tsx` | Password with Eye/EyeOff visibility toggle |
| **SearchInput** | `ui/SearchInput.tsx` | Search icon (left) + X clear button (right) |
| **Textarea** | `ui/Textarea.tsx` | Multi-line, resizable, same styling as Input |
| **FormField** | `ui/FormField.tsx` | RHF composite: InputWrapper + Input/PasswordInput + auto error binding |

### InputWrapper props

| Prop | Type | Purpose |
|------|------|---------|
| `label` | `string` | Label text above the input |
| `htmlFor` | `string` | Associates label with input id |
| `helperText` | `string` | Hint text below input (hidden when error present) |
| `error` | `string` | Error message below input (red, role="alert") |
| `disabled` | `boolean` | Dims the entire wrapper |

### Input / PasswordInput / Textarea shared props

| Prop | Type | Purpose |
|------|------|---------|
| `error` | `boolean` | Red border when true |
| `disabled` | `boolean` | Disabled state |
| `ref` | `Ref` | forwardRef — works with RHF `register()` |

Input also supports `leftIcon` / `rightIcon` (LucideIcon). PasswordInput has a built-in visibility toggle. SearchInput accepts `value` + `onClear`.

### Usage examples

```tsx
import { Input } from "@/components/ui/Input";
import InputWrapper from "@/components/ui/InputWrapper";
import { PasswordInput } from "@/components/ui/PasswordInput";
import { SearchInput } from "@/components/ui/SearchInput";
import { Textarea } from "@/components/ui/Textarea";
import FormField from "@/components/ui/FormField";

{/* Standalone with wrapper */}
<InputWrapper label="Email" htmlFor="email" error={errors.email}>
  <Input id="email" type="email" placeholder="you@example.com" error={!!errors.email} />
</InputWrapper>

{/* Password with toggle */}
<InputWrapper label="Password" htmlFor="pw">
  <PasswordInput id="pw" placeholder="••••••••" />
</InputWrapper>

{/* Search with clear */}
<SearchInput value={query} onChange={e => setQuery(e.target.value)} onClear={() => setQuery("")} />

{/* Textarea */}
<InputWrapper label="Notes" htmlFor="notes" helperText="Optional — max 500 chars">
  <Textarea id="notes" rows={4} />
</InputWrapper>

{/* React Hook Form shorthand */}
<FormField form={form} name="email" label="Email" type="email" />
<FormField form={form} name="password" label="Password" type="password" />
```

### Rules

1. **Use InputWrapper for layout** — label, error, and helper text come from the wrapper, not the input.
2. **Use FormField for RHF forms** — auto-binds `register()`, error state, and switches to PasswordInput for `type="password"`.
3. **No inline `<input>`** — all raw inputs live inside the system components.
4. **Token-driven styling** — colors from PD-206 (border-primary, text-error, text-muted-foreground), spacing from PD-211, radius from PD-214.

## Card system (PD-235) — Done

Composable card primitives and pre-built card types at **`src/components/ui/`**. All cards use the `glass` utility for the frosted glassmorphic surface.

### Base primitives (`Card.tsx`)

| Component | Default classes | Purpose |
|-----------|----------------|---------|
| `Card` | `glass rounded-card shadow-sm` | Container surface |
| `CardHeader` | `p-md pb-0` | Top region (title + actions) |
| `CardTitle` | uppercase, muted-foreground | Section heading |
| `CardDescription` | foreground-secondary | Supporting text |
| `CardContent` | `p-md` | Main body |
| `CardFooter` | `px-md py-tight border-t` | Bottom actions / links |

### Pre-built card types

| Component | File | Props | Use case |
|-----------|------|-------|----------|
| **StatusCard** | `ui/StatusCard.tsx` | `icon`, `title`, `statusLabel`, `status` (success/warning/error/info/neutral) | Active states, health indicators |
| **SummaryCard** | `ui/SummaryCard.tsx` | `icon`, `label`, `value`, `trend` | KPI widgets, dashboard metrics |
| **ActionCard** | `ui/ActionCard.tsx` | `icon`, `title`, `description`, `action` (ReactNode) | Quick-action prompts, onboarding |
| **DashboardCard** | `ui/DashboardCard.tsx` | `title`, `headerActions`, `footer`, `children` | Dashboard panels, section wrappers |

`SectionCard` is a legacy alias for `DashboardCard` — same props, same output.

### Usage examples

```tsx
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/Card";
import StatusCard from "@/components/ui/StatusCard";
import SummaryCard from "@/components/ui/SummaryCard";
import ActionCard from "@/components/ui/ActionCard";
import DashboardCard from "@/components/ui/DashboardCard";
import { Button } from "@/components/ui/Button";
import { ShieldCheck, FileText, Upload } from "lucide-react";

{/* Base composition */}
<Card>
  <CardHeader><CardTitle>Section Title</CardTitle></CardHeader>
  <CardContent>Any content here</CardContent>
  <CardFooter>Footer actions</CardFooter>
</Card>

{/* Status card */}
<StatusCard icon={ShieldCheck} title="Vault Status" statusLabel="Active" status="success" />

{/* Summary card */}
<SummaryCard icon={FileText} label="Total Records" value={42} trend="+12%" />

{/* Action card */}
<ActionCard icon={Upload} title="Upload Records" description="Add new documents to your vault." action={<Button size="sm">Upload</Button>} />

{/* Dashboard card */}
<DashboardCard title="Recent Activity" footer={<a href="/timeline">View all</a>}>
  Activity feed content
</DashboardCard>
```

### Rules

1. **Use Card primitives for custom layouts** — compose `Card` + `CardHeader` + `CardContent` + `CardFooter`.
2. **Use pre-built types for standard patterns** — StatusCard, SummaryCard, ActionCard, DashboardCard.
3. **No inline card wrappers** — no `<div className="rounded-xl border bg-bg-white ...">` hacks.
4. **Glass by default** — all cards inherit the `glass` surface; add `elevation-raised` or `elevation-floating` for depth.

## Badge / Status Pill system (PD-242) — Done

Single `<Badge>` component at **`src/components/ui/Badge.tsx`**. Built with CVA. Pill-shaped, compact, uppercase text with optional dot indicator.

### Variants

| Variant | Colors | Use case |
|---------|--------|----------|
| `success` | green border/bg/text | Active meds, completed |
| `warning` | amber | Pending requests, placeholders |
| `error` | red | Expired, failed |
| `info` | teal (default) | Shared records, general info |
| `trust` | violet | Linked insurance, security |
| `outline` | border only, transparent bg | Release key, neutral status |
| `secondary` | deep teal | Adult profiles, primary tags |
| `staging` | orange | Non-prod environment badge |

### Props

| Prop | Type | Default | Purpose |
|------|------|---------|---------|
| `variant` | see table above | `info` | Color scheme |
| `dot` | `boolean` | `false` | Animated dot indicator before label |
| `className` | `string` | — | Merge extra classes |
| `children` | `ReactNode` | — | Badge label text |

### Usage examples

```tsx
import { Badge } from "@/components/ui/Badge";

<Badge variant="success" dot>Active</Badge>
<Badge variant="warning" dot>Pending</Badge>
<Badge variant="error">Expired</Badge>
<Badge variant="trust">Insured</Badge>
<Badge variant="outline" dot>Key Active</Badge>
<Badge variant="secondary">Adult</Badge>
<Badge variant="info">Child</Badge>
```

### Rules

1. **Use `<Badge>` for every status pill** — no inline `<span className="rounded-full border ...">` hacks.
2. **`dot` for live states** — add `dot` when the badge represents an active/changing state (e.g. "Active", "Pending").
3. **Variant maps to semantic meaning** — don't use `warning` for non-caution states; pick the variant that matches the intent.

## Available scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Dev server at [http://localhost:3000](http://localhost:3000) |
| `npm run build` | Production build |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |

## Motion presets (PD-251) — Done

Centralized Framer Motion variants in **`src/lib/motion.ts`** — import presets instead of writing inline values.

### Available presets

| Export | Type | Purpose | Duration |
|--------|------|---------|----------|
| `fadeIn` | Variants (`hidden`/`visible`) | Page-level opacity entrance | 0.35s |
| `fadeInUp` | Variants (`hidden`/`visible`) | Content block reveal (opacity + y:24) | 0.5s |
| `scaleIn` | Variants (`hidden`/`visible`) | Visual panel entrance (opacity + scale:0.95) | 0.5s |
| `cardHover` | Variants (`rest`/`hover`) | Card lift on hover (y:-4, shadow) | 0.2s |
| `modalOverlay` | Variants (`hidden`/`visible`/`exit`) | Overlay backdrop fade | 0.2s |
| `modalContent` | Variants (`hidden`/`visible`/`exit`) | Modal scale+slide entrance | 0.35s |
| `slidePanelRight` | Variants (`hidden`/`visible`/`exit`) | Drawer from right edge | 0.35s |
| `slidePanelLeft` | Variants (`hidden`/`visible`/`exit`) | Drawer from left edge | 0.35s |
| `slidePanelBottom` | Variants (`hidden`/`visible`/`exit`) | Bottom sheet | 0.35s |
| `stagger(ms)` | Function → Variants | Orchestrate children sequentially | — |
| `float` | Variants (`animate`) | Decorative idle bob (y: 0→-8→0) | 4s loop |
| `duration` | Object | Shared timing: `fast` 0.2s, `normal` 0.35s, `slow` 0.5s, `slowest` 0.65s | — |
| `spring` | Object | Spring configs: `snappy`, `gentle` | — |

### Skeleton shimmer (`<Skeleton>`)

`src/components/ui/Skeleton.tsx` — CSS-based shimmer for loading placeholders.

```tsx
import { Skeleton } from "@/components/ui/Skeleton";

<Skeleton className="h-4 w-48" />           {/* text line */}
<Skeleton className="h-20 w-full" />         {/* content block */}
<Skeleton circle className="size-10" />      {/* avatar */}
```

### Usage examples

```tsx
import { motion } from "framer-motion";
import { fadeInUp, cardHover, stagger } from "@/lib/motion";

{/* Page section entrance */}
<motion.div variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
  <h2>Section title</h2>
</motion.div>

{/* Card hover */}
<motion.div variants={cardHover} initial="rest" whileHover="hover">
  <Card>…</Card>
</motion.div>

{/* Staggered list */}
<motion.ul variants={stagger(80)} initial="hidden" animate="visible">
  {items.map(i => (
    <motion.li key={i.id} variants={fadeInUp}>{i.name}</motion.li>
  ))}
</motion.ul>
```

### Rules

1. **Never write inline** `initial`/`animate`/`transition` — import from `@/lib/motion`
2. **Subtle durations only** — 0.2–0.5s range; nothing flashy
3. Easing is `[0.25, 0.46, 0.45, 0.94]` — premium deceleration curve
4. Components using `AnimatePresence` must include `exit` variant state
5. `<Skeleton>` uses CSS keyframes; respects `prefers-reduced-motion: reduce`
6. `stagger(ms)` takes milliseconds (e.g. `stagger(80)` → 0.08s between children)

## Skeleton loading components (PD-259) — Done

Composed skeletons in **`src/components/ui/skeletons.tsx`** — import a skeleton that matches the UI shape you're loading.
Base primitive: **`src/components/ui/Skeleton.tsx`** (shimmer rectangle / circle from PD-253).

### Available components

| Component | Props | Purpose |
|-----------|-------|---------|
| `PageHeaderSkeleton` | `breadcrumb?` (default true), `description?` (default false) | Mimics `PageShell` header: breadcrumb row + title bar + optional description |
| `CardSkeleton` | `header?` (true), `lines?` (3), `footer?` (false) | Mimics `DashboardCard`: glass card with header, content lines, optional footer |
| `TableRowSkeleton` | `rows?` (5), `columns?` (4) | Header row + data rows with configurable column count |
| `ListSkeleton` | `rows?` (4), `avatar?` (true) | Repeatable items: optional avatar circle + two text lines |

### Usage — Next.js `loading.tsx`

The canonical pattern is a `loading.tsx` file co-located with your `page.tsx`. Next.js renders it automatically during route transitions.

```tsx
// app/(protected)/dashboard/loading.tsx
import { CardSkeleton, PageHeaderSkeleton } from "@/components/ui/skeletons";

export default function DashboardLoading() {
  return (
    <div className="mx-auto w-full max-w-6xl px-md py-lg sm:px-lg">
      <PageHeaderSkeleton description />
      <div className="mt-2xl grid gap-4 sm:grid-cols-2">
        <CardSkeleton header lines={2} />
        <CardSkeleton header lines={2} footer />
      </div>
    </div>
  );
}
```

### Inline usage (conditional rendering)

```tsx
import { ListSkeleton } from "@/components/ui/skeletons";

{isLoading ? <ListSkeleton rows={3} /> : <ActualList items={items} />}
```

### Rules

1. **Match the real layout** — skeleton shape should mirror the loaded UI (same grid, same card structure)
2. **Use `loading.tsx`** for route-level loading; use inline `{isLoading ? <Skeleton> : <Content>}` for component-level
3. **Keep it simple** — 2–5 skeleton blocks per section; don't over-detail
4. Skeletons use the base `<Skeleton>` shimmer animation which respects `prefers-reduced-motion`
5. `TableRowSkeleton` and `ListSkeleton` include `role="status"` and `aria-label` for accessibility

## Auth Page Wrapper (PD-276) — Done

Reusable layout for all auth pages in **`src/components/auth/AuthPageWrapper.tsx`**.

### Zones

| Zone | What it renders |
|------|-----------------|
| **Header** | Logo + brand name (links to `/`) + optional `navLinks` (e.g. "Support", "Register") |
| **Background** | Two radial accent gradient orbs (top-right, bottom-left) using `--color-accent` |
| **Card** | Centered glass card (`rounded-card shadow-md`) with heading, subtitle, form area, and inline trust line |
| **Form area** | `children` prop — each auth page passes its own form content |
| **Trust line** | "Verified by Aura AI" + "256-bit encryption active" with icons (inside card, below form) |
| **Branding panel (PD-283)** | Optional column: product identity, family continuity, privacy/trust copy, subtle clinical motif — see **`AuthBrandingPanel`** (`brandingPanel` prop) |
| **Trust mini-card** | Bottom-left glassmorphic card with "Human-Centric Encryption" copy (desktop only, toggled via `trustCard` prop) |
| **Graphic** | SVG network/node illustration on `lg+` screens (right column) |
| **Footer** | Version label (default: "P-P NEXUS Ecosystem v4.0.2") |

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `heading` | `string` | required | Page title (e.g. "Guardian Access") |
| `subtitle` | `string?` | — | Subtitle below heading |
| `navLinks` | `{ label, href }[]?` | — | Top-right navigation links |
| `brandingPanel` | `boolean` | `true` | Show/hide the PD-283 branding column (set `false` for minimal flows, e.g. forgot-password) |
| `trustCard` | `boolean` | `true` | Show/hide bottom-left encryption card |
| `versionLabel` | `string?` | `"P-P NEXUS Ecosystem v4.0.2"` | Footer version string |
| `children` | `ReactNode` | required | Form area content |

### Auth Branding Panel (PD-283) — Done

Standalone component: **`src/components/auth/AuthBrandingPanel.tsx`**. Rendered inside **`AuthPageWrapper`** when `brandingPanel` is true (before the form card on the main row). Covers product identity, family continuity, privacy/trust positioning, and a light clinical visual (decorative `Activity` motif). Styling uses PD-206 tokens only (`teal-pale`, `primary`, `secondary`, etc.).

**Integration:** import is handled by the wrapper; auth routes normally do nothing extra. To opt out: `<AuthPageWrapper brandingPanel={false} …>`.

**Sub-task PD-284:** usage and integration guidelines are documented in this README subsection; extend here when the panel gains new props or slots.

### Usage

```tsx
import AuthPageWrapper from "@/components/auth/AuthPageWrapper";

export default function LoginPage() {
  return (
    <AuthPageWrapper
      heading="Guardian Access"
      subtitle="Enter your credentials to secure your clinical environment."
      navLinks={[{ label: "Support", href: "/help" }]}
    >
      {/* Form fields, buttons, links go here */}
    </AuthPageWrapper>
  );
}
```

### Rules

1. **One wrapper, all auth pages** — login, register, forgot-password, and any future auth routes use `AuthPageWrapper`
2. **Form content = children** — the wrapper never owns form state; each page is responsible for its own fields
3. **Trust copy is placeholder** — "Aura AI," "Guardian-3," "SOC2" are mockup strings; replace with legal-approved text when ready
4. **Biometric stubs** are non-functional placeholders (`disabled` buttons) — real WebAuthn integration is a future ticket
5. Use `trustCard={false}` and `brandingPanel={false}` for simpler pages (e.g. forgot-password) where the extra chrome feels heavy

## Login Screen (PD-287) — Done

File: **`src/app/(auth)/login/page.tsx`**

### Architecture

| Concern | Implementation |
|---------|---------------|
| **Form library** | React Hook Form (`useForm`) + `@hookform/resolvers/zod` |
| **Validation schema** | `LoginSchema` — `emailField` (from `@/lib/validations`) + required password |
| **Validation mode** | `onTouched` — errors appear after the user leaves a field |
| **Server errors** | `serverError` state rendered as a banner above form fields |
| **Loading** | `isSubmitting` boolean; CTA shows `Loader2` spinner + "Signing In…" and is `disabled` |
| **Layout** | `AuthPageWrapper` with branding panel, trust zones, biometric stubs |

### Form fields

| Field | Type | Validation | Icon |
|-------|------|-----------|------|
| Email | `email` | Required, valid email format (`emailField`) | `Mail` |
| Password | `password` (toggleable) | Required (min 1 char) | `KeyRound` |

### Validation states

| State | Visual |
|-------|--------|
| **Neutral** | `border-border bg-background` — default input border |
| **Focused** | `border-primary/50 ring-primary/10` — teal border + subtle ring |
| **Error** | `border-error/50 bg-error/5 ring-error/10` — red border, pink tint, icon turns red, error message below field |
| **Server error** | Red banner (`AlertCircle` icon) above form: "Invalid credentials…" |

### CTA button

| State | Appearance |
|-------|-----------|
| **Default** | "Unlock Vault" + `KeyRound` icon, `bg-secondary`, hover lifts to `bg-primary` |
| **Loading** | "Signing In…" + `Loader2` spinner, `disabled`, 60% opacity, no pointer events |

### Links

| Link | Target |
|------|--------|
| **Forgot Password?** | `/forgot-password` (inline with password label) |
| **Create Account** | `/register` |

### Biometric stubs

Three `disabled` buttons (Face ID, Fingerprint, Voice) — dashed border, 50% opacity, `cursor-not-allowed`. Non-functional; future WebAuthn ticket.

### Wiring real auth (PD-270)

Replace the `onSubmit` function body. The current implementation simulates a 1.5s delay and returns a demo error. When backend is ready:

```tsx
const onSubmit = async (data: LoginValues) => {
  setServerError(null);
  setIsSubmitting(true);
  try {
    await authService.login(data.email, data.password);
    // redirect on success
  } catch (err) {
    setServerError(err.message);
  } finally {
    setIsSubmitting(false);
  }
};
```

### Rules

1. **Validation lives in Zod** — use shared fields from `@/lib/validations`; don't duplicate rules
2. **Server errors are separate from field errors** — `serverError` state for API failures; `formState.errors` for client validation
3. **Loading disables the CTA** — never allow double-submit
4. **`noValidate` on `<form>`** — browser validation is off; Zod handles everything

## Register Screen (PD-294) — Done

File: **`src/app/(auth)/register/page.tsx`**

### Architecture

| Concern | Implementation |
|---------|---------------|
| **Form library** | React Hook Form (`useForm`) + `@hookform/resolvers/zod` |
| **Validation schema** | `RegisterSchema` — `nameFields`, `emailField`, `passwordField` (from `@/lib/validations`) + confirm-password refinement + terms `z.literal(true)` |
| **Validation mode** | `onTouched` — errors appear after the user leaves a field |
| **Server errors** | `serverError` state rendered as a banner above form fields |
| **Loading** | `isSubmitting` boolean; CTA shows `Loader2` spinner + "Creating Account…" and is `disabled` |
| **Terms gate** | CTA is `disabled` until the terms checkbox is checked |
| **Layout** | `AuthPageWrapper` with branding panel and step indicator |

### Form fields

| Field | Type | Validation | Icon |
|-------|------|-----------|------|
| First Name | `text` | Required, max 50 chars (`nameFields.firstName`) | `UserRound` |
| Last Name | `text` | Required, max 50 chars (`nameFields.lastName`) | `UserRound` |
| Email | `email` | Required, valid email format (`emailField`) | `Mail` |
| Password | `password` (toggleable) | Min 8 chars, 1 uppercase, 1 number (`passwordField`) | `KeyRound` |
| Confirm Password | `password` (toggleable) | Must match password (`.refine()`) | `KeyRound` |
| Terms | `checkbox` | Must be `true` (`z.literal(true)`) | — |

### Validation states

| State | Visual |
|-------|--------|
| **Neutral** | `border-border bg-background` — default input border |
| **Focused** | `border-primary/50 ring-primary/10` — teal border + subtle ring |
| **Error** | `border-error/50 bg-error/5 ring-error/10` — red border, pink tint, icon turns red, error message below field |
| **Server error** | Red banner (`AlertCircle` icon) above form: "An account with this email already exists." |

### CTA button

| State | Appearance |
|-------|-----------|
| **Default** | "Create Account" + `ArrowRight` icon, `bg-secondary`, hover lifts to `bg-primary` |
| **Disabled (terms)** | 50% opacity, no pointer events — re-enabled when terms checkbox is checked |
| **Loading** | "Creating Account…" + `Loader2` spinner, `disabled`, no pointer events |

### Terms checkbox (PD-301)

The user must check "I agree to the Terms of Service and Privacy Policy" before the CTA becomes active. Links to Terms and Privacy are placeholder `#` anchors — replace with real URLs when legal pages are available.

### Step indicator

A 4-step visual indicator (ACCOUNT → IDENTITY → BIOMETRICS → SYNC) is rendered above the form. Currently locked to step 1; future multi-step registration flow will advance through steps.

### Links

| Link | Target |
|------|--------|
| **Sign In** | `/login` |
| **Back to home** | `/` |

### Wiring real auth (PD-270)

Replace the `onSubmit` function body. The current implementation simulates a 1.5s delay and returns a demo error. When backend is ready:

```tsx
const onSubmit = async (data: RegisterValues) => {
  setServerError(null);
  setIsSubmitting(true);
  try {
    await authService.register(data);
    // redirect on success
  } catch (err) {
    setServerError(err.message);
  } finally {
    setIsSubmitting(false);
  }
};
```

### Rules

1. **Validation lives in Zod** — reuse shared fields from `@/lib/validations`; don't duplicate rules
2. **Confirm-password check uses `.refine()`** — cross-field validation at schema level, not in submit handler
3. **Terms must be accepted** — CTA is `disabled` until the checkbox is checked
4. **Server errors are separate from field errors** — `serverError` state for API failures; `formState.errors` for client validation
5. **Loading disables the CTA** — never allow double-submit
6. **`noValidate` on `<form>`** — browser validation is off; Zod handles everything

## Forgot Password Screen (PD-305) — Done

File: **`src/app/(auth)/forgot-password/page.tsx`**

### Architecture

| Concern | Implementation |
|---------|---------------|
| **Form library** | React Hook Form + `@hookform/resolvers/zod` |
| **Validation** | `ForgotPasswordSchema` — single `emailField` from `@/lib/validations` |
| **Layout** | `AuthPageWrapper` with `trustCard={false}` and `brandingPanel={false}` (minimal chrome) |
| **Screen state** | `screen`: `"form"` \| `"success"` \| `"error"` — drives which block renders below the wrapper heading |
| **Loading (PD-306)** | `isSubmitting`; CTA shows `Loader2` + "Sending link…", `disabled` while submitting |
| **Success (PD-308)** | Icon, copy referencing submitted email, "Send to another email" + "Back to Sign In" |
| **Error / retry (PD-307)** | Banner + "Try again" (returns to form) + "Back to Sign In" |

### Demo / QA: simulated failure

Until PD-270 wires a real API, submit uses a short delay. Using email **`reset-fail@nexus.care`** (exact match, case-insensitive after trim) triggers the **error** screen so retry UI can be tested. Any other valid email shows the **success** screen.

### Wiring real API (PD-270)

Replace the `onSubmit` body: call your password-reset endpoint, map failures to `setScreen("error")`, success to `setScreen("success")` and set `submittedEmail`. Use `catch` for network errors and the same error screen.

### Rules

1. **One email field** — Zod validates; no browser `required` bypass (`noValidate` on form).
2. **Don’t leak account existence** — success copy uses neutral wording ("If an account exists…").
3. **Retry** — error screen must offer a clear path back to the form without losing context where possible.

## Form Schemas (PD-316) — Done

File: **`src/lib/schemas/auth.ts`**

All auth form schemas are centralized in one file. Pages import schemas and types — no inline `z.object()` in page components.

### Architecture

```
src/lib/
├── validations.ts        # Field-level validators (emailField, passwordField, nameFields, etc.)
└── schemas/
    └── auth.ts           # Composed form schemas (LoginSchema, RegisterSchema, ForgotPasswordSchema)
```

**Layer 1 — Field validators** (`validations.ts`): atomic Zod rules for individual fields. Reused across schemas.

**Layer 2 — Form schemas** (`schemas/auth.ts`): compose field validators into page-specific schemas with cross-field refinements (e.g. confirm password match). Export both the schema and its inferred TypeScript type.

### Exports

| Export | Type | Used by |
|--------|------|---------|
| `LoginSchema` | `ZodObject` | `login/page.tsx` |
| `LoginValues` | TypeScript type | `login/page.tsx` |
| `RegisterSchema` | `ZodEffects` (has `.refine()`) | `register/page.tsx` |
| `RegisterValues` | TypeScript type | `register/page.tsx` |
| `ForgotPasswordSchema` | `ZodObject` | `forgot-password/page.tsx` |
| `ForgotPasswordValues` | TypeScript type | `forgot-password/page.tsx` |

### Usage

```tsx
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import { LoginSchema } from "@/lib/schemas/auth";
import type { LoginValues } from "@/lib/schemas/auth";

const { register, handleSubmit, formState: { errors } } = useForm<LoginValues>({
  resolver: zodResolver(LoginSchema),
  defaultValues: { email: "", password: "" },
  mode: "onTouched",
});
```

### Adding a new auth form

1. Add field validators to `validations.ts` if they don't exist yet.
2. Compose a new schema in `schemas/auth.ts` using those fields.
3. Export both `const MySchema` and `type MyValues = z.infer<typeof MySchema>`.
4. Import in the page — no `z` import needed in page files.

### Rules

1. **No inline schemas** — all form schemas live in `schemas/auth.ts`, not in page components.
2. **Compose, don't duplicate** — reuse `emailField`, `passwordField`, `nameFields` from `validations.ts`.
3. **Export types** — every schema exports a `z.infer<>` type alias for React Hook Form generics.
4. **Cross-field validation** — use `.refine()` at schema level (e.g. confirm password), not in submit handlers.

---

## Auth Service Stubs (PD-336)

**File**: `src/services/authService.ts`

Mocked async service methods that mirror the future API contract. Each method simulates network latency, validates responses through Zod schemas, and throws typed `AuthServiceError` on failure. Replace each method body with a real HTTP/SDK call when the backend is ready — the signatures and return types stay the same.

### Architecture

```
authService.ts
├── Shared types:  AuthUser, AuthTokens (Zod schemas + TS types)
├── login()           → LoginResponse
├── register()        → RegisterResponse
├── forgotPassword()  → ForgotPasswordResponse
├── logout()          → LogoutResponse
└── refreshSession()  → RefreshSessionResponse
```

### Method Reference

| Method | Signature | Mock behaviour |
|--------|-----------|----------------|
| `login` | `(data: LoginValues) → Promise<LoginResponse>` | Succeeds for `test@nexus.health` / `Test1234`, rejects otherwise |
| `register` | `(data: RegisterValues) → Promise<RegisterResponse>` | Rejects for `taken@nexus.health`, succeeds for all others |
| `forgotPassword` | `(data: ForgotPasswordValues) → Promise<ForgotPasswordResponse>` | Rejects for `fail@nexus.health`, succeeds for all others |
| `logout` | `() → Promise<LogoutResponse>` | Always succeeds (`{ success: true }`) |
| `refreshSession` | `(refreshToken: string) → Promise<RefreshSessionResponse>` | Rejects for empty or `"expired"` tokens, succeeds otherwise |

### Error Handling

All stubs throw `AuthServiceError` (extends `Error`) on failure. Consuming pages should catch it:

```tsx
import { AuthServiceError, login } from "@/services/authService";

try {
  const res = await login(data);
  // redirect on success
} catch (err) {
  if (err instanceof AuthServiceError) {
    setServerError(err.message);
  } else {
    setServerError("Something went wrong. Please try again.");
  }
}
```

### Wiring Status

| Stub | Wired to UI | Page |
|------|-------------|------|
| `login` | Yes | `login/page.tsx` |
| `register` | Yes | `register/page.tsx` |
| `forgotPassword` | Yes | `forgot-password/page.tsx` |
| `logout` | Not yet | Pending navbar/AuthProvider integration |
| `refreshSession` | Not yet | Pending AuthProvider token refresh logic |

### Migrating to Real API

1. Replace the body of each function with a `fetch()`/SDK call.
2. Keep the Zod response schemas — `.parse()` the API response for runtime safety.
3. Throw `AuthServiceError` for non-200 responses so the UI error handling stays unchanged.
4. Remove `sleep()` calls — real latency replaces the simulated delay.

---

## Coding Conventions & Guidelines (PD-432)

Established during the Week 1 refactoring pass. All contributors must follow these to keep the codebase scalable into Week 2+.

### File & Component Naming

| Type | Convention | Example |
|------|-----------|---------|
| Component files | **PascalCase** | `DashboardHeader.tsx`, `Skeletons.tsx` |
| Utility / hook files | **camelCase** or **kebab-case** | `utils.ts`, `page-title.ts` |
| Config files | **camelCase** | `routes.ts`, `navigation.ts` |
| Route pages | `page.tsx` (Next.js convention) | `src/app/(protected)/dashboard/page.tsx` |
| Loading states | `loading.tsx` (Next.js convention) | `src/app/(protected)/dashboard/loading.tsx` |

### Import Rules

Enforced by ESLint (`simple-import-sort/imports`, `@typescript-eslint/no-unused-vars`):

1. **Sorting** — Imports are auto-sorted: external packages → internal `@/` paths → relative paths
2. **Type imports** — Use inline type imports: `import { type LucideIcon } from "lucide-react"`
3. **No unused imports** — Any unused import is a lint error
4. **No duplicate imports** — Importing from the same module twice is an error

### CSS / Styling Tokens

Use **semantic token classes only** — legacy aliases have been removed.

| Use this | NOT this (removed) |
|----------|-------------------|
| `text-foreground` | ~~`text-text-dark`~~ |
| `text-foreground-secondary` | ~~`text-text-mid`~~ |
| `text-muted-foreground` | ~~`text-text-gray`~~ |
| `bg-background` | ~~`bg-bg-page`~~ |
| `bg-card` | ~~`bg-bg-white`~~ |
| `text-primary` | ~~`text-teal-mid`~~ |
| `text-secondary` | ~~`text-teal-dark`~~ |
| `text-accent` | ~~`text-teal-light`~~ |

Custom spacing utilities: `p-xs`, `p-sm`, `p-tight`, `p-md`, `p-lg`, `p-xl`, `p-2xl`, `p-3xl`.

### Route Management

1. **Define all routes** in `src/config/routes.ts` as `ROUTES` constants
2. **Never hardcode** route strings — always reference `ROUTES.dashboard`, `ROUTES.uploads`, etc.
3. Dynamic routes use function form: `ROUTES.familyVaultProfile(id)`
4. Navigation config in `src/config/navigation.ts` references `ROUTES` exclusively
5. Page title resolution in `src/lib/page-title.ts` covers all protected + dynamic routes

### Shared Utilities

Common helpers live in `src/lib/utils.ts` to prevent duplication:

- `cn()` — Tailwind class merging
- `getInitials(name)` — Extract two-letter initials from a full name
- `getFirstName(fullName)` — Extract first word from a name
- `getGreeting()` — Time-of-day greeting string

### Responsiveness Checklist

When building new components:

- [ ] Add `min-w-0` on flex children that contain text
- [ ] Use `truncate` or `line-clamp-N` on long text
- [ ] Icon buttons minimum `h-10 w-10` (40px) for touch targets
- [ ] Use `safe-area-inset-*` padding on edge-to-edge layouts
- [ ] Test dropdown menus don't exceed viewport width (use `w-[min(Xpx,calc(100vw-2rem))]`)
- [ ] Horizontal scroll containers: `overflow-x-auto` + hide scrollbar utilities

### Animation Patterns

Uses Framer Motion with accessibility support:

```tsx
const reduceMotion = useReducedMotion();

<motion.div
  variants={fadeInUp}
  whileHover={reduceMotion ? undefined : { y: -4 }}
/>
```

- Entrance animations: `stagger(N)` + `fadeInUp` from `@/lib/motion`
- Scroll-triggered: `whileInView` with `viewport={{ once: true }}`
- Spring physics for hover: `type: "spring", stiffness: 300, damping: 20`
- Always gate animations on `reduceMotion` for accessibility

---

## Dashboard Summary Card Shells (`DashboardSummaryCards`) — PD-423

Compact KPI cards providing at-a-glance metrics. Positioned between Quick Actions and the Health Timeline on the dashboard.

### Cards

| Card | Placeholder Value | Links To | Accent |
|------|------------------|----------|--------|
| Active Profiles | 4 | `/family-vault` | trust (indigo) |
| Pending Requests | 2 | `/requests` | warning (amber) |
| Recent Uploads | 12 | `/uploads` | primary (teal) |
| Medication Reminders | 3 | `/prescriptions` | accent (green) |
| Linked Providers | 5 | `/providers` | secondary (dark teal) |

### Data Source

All placeholder data lives in the `SUMMARY_CARD_SHELLS` array inside `src/components/ui/DashboardSummaryCards.tsx`. Each card follows the `SummaryCardShell` interface:

```typescript
interface SummaryCardShell {
  id: string;          // unique key (e.g. "active-profiles")
  title: string;       // card heading
  value: string;       // large metric display
  detail: string;      // supporting text
  icon: LucideIcon;    // icon component
  href: string;        // navigation target (from ROUTES)
  iconBg: string;      // Tailwind bg class for icon badge
  iconColor: string;   // Tailwind text class for icon
  hoverBorder: string; // border color on hover
  badge?: { text: string; variant: string };  // optional status badge
  trend?: { direction: string; label: string }; // optional trend label
}
```

### Replacing with Real Data

1. Fetch metrics from your API (e.g. via TanStack Query)
2. Map API response to `SummaryCardShell[]`
3. Either replace the static constant or pass data as a prop (change `export default function DashboardSummaryCards({ cards }: { cards: SummaryCardShell[] })`)

### Responsive Layout

- **< 400px**: 1 column
- **400px+**: 2 columns
- **640px+ (sm)**: 3 columns
- **1024px+ (lg)**: 5 columns (all cards in one row)

### Accessibility

- `role="list"` container, `role="listitem"` per card
- Descriptive `aria-label` on each link: `"{title}: {value} — {detail}"`
- Decorative icons: `aria-hidden="true"`
- Arrow indicator visible on keyboard focus (`group-focus-visible`)
- `touch-manipulation` for mobile interaction
- `safe-area-inset-*` edge padding

---

For more on Next.js, see the [Next.js documentation](https://nextjs.org/docs).
