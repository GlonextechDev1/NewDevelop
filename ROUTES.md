# Route Map — P-P NEXUS (PD-158)

Reference for every route in the application, the naming conventions used,
and how Next.js App Router features (route groups, dynamic segments, layouts)
map to product areas.

---

## Route tree

```
src/app/
│
├── layout.tsx                          # Root layout (font, providers, metadata)
├── page.tsx                            # Landing / marketing page  (/)
├── globals.css
│
├── (auth)/                             # Route group — auth pages
│   ├── layout.tsx                      # Centered, minimal chrome layout
│   ├── login/
│   │   └── page.tsx                    # /login
│   ├── register/
│   │   └── page.tsx                    # /register
│   └── forgot-password/
│       └── page.tsx                    # /forgot-password
│
├── (protected)/                        # Route group — authenticated pages
│   ├── layout.tsx                      # Dashboard shell (sidebar + topbar)
│   ├── dashboard/
│   │   └── page.tsx                    # /dashboard
│   ├── family-vault/
│   │   ├── page.tsx                    # /family-vault
│   │   ├── ui-standards/
│   │   │   ├── page.tsx                # /family-vault/ui-standards
│   │   │   ├── validation/page.tsx     # /family-vault/ui-standards/validation
│   │   │   ├── spacing/page.tsx        # /family-vault/ui-standards/spacing
│   │   │   ├── tabs/page.tsx           # /family-vault/ui-standards/tabs
│   │   │   ├── modals-drawers/page.tsx # /family-vault/ui-standards/modals-drawers
│   │   │   ├── responsiveness/page.tsx # /family-vault/ui-standards/responsiveness
│   │   │   ├── testing/page.tsx        # /family-vault/ui-standards/testing
│   │   │   └── documentation/page.tsx  # /family-vault/ui-standards/documentation
│   │   └── [profileId]/
│   │       ├── page.tsx                # /family-vault/:profileId
│   │       ├── [section]/
│   │       │   └── page.tsx            # /family-vault/:profileId/:section
│   │       ├── independent-transfer/
│   │       │   ├── page.tsx            # /family-vault/:profileId/independent-transfer (PD-940)
│   │       │   └── loading.tsx
│   │       └── loading.tsx
│   ├── uploads/
│   │   └── page.tsx                    # /uploads
│   ├── timeline/
│   │   └── page.tsx                    # /timeline
│   ├── requests/
│   │   ├── page.tsx                    # /requests
│   │   └── [requestId]/
│   │       └── page.tsx               # /requests/:requestId
│   ├── shares/
│   │   └── page.tsx                    # /shares
│   ├── providers/
│   │   └── page.tsx                    # /providers
│   ├── prescriptions/
│   │   └── page.tsx                    # /prescriptions
│   ├── insurance/
│   │   └── page.tsx                    # /insurance
│   ├── settings/
│   │   └── page.tsx                    # /settings
│   └── help/
│       └── page.tsx                    # /help
│
├── provider-upload/
│   └── [token]/
│       └── page.tsx                    # /provider-upload/:token  (public)
│
└── (admin)/                            # Route group — admin pages
    ├── layout.tsx                      # Admin-specific layout
    └── admin/
        └── page.tsx                    # /admin
```

---

## Route groups

Next.js **route groups** (folders wrapped in parentheses) share a layout
without affecting the URL path.

| Group | Purpose | Layout behaviour |
|-------|---------|------------------|
| `(auth)` | Login, register, forgot-password | Centered card layout — no sidebar, no topbar |
| `(protected)` | All authenticated product pages | Dashboard shell — sidebar + topbar + content area |
| `(admin)` | Admin panel | Separate admin layout (future: role-gated) |
| _(none)_ | Landing page, provider-upload | Root layout only |

### Why route groups?

- **Shared layouts without URL pollution** — `/login` instead of `/auth/login`.
- **Future middleware scoping** — `(protected)` routes can be guarded by a
  single middleware check; `(auth)` routes redirect authenticated users away.
- **Independent loading / error states** — each group can define its own
  `loading.tsx` and `error.tsx`.

---

## Dynamic segments

| Segment | Route | Description |
|---------|-------|-------------|
| `[profileId]` | `/family-vault/:profileId` | UUID of a family member's health profile |
| `[requestId]` | `/requests/:requestId` | UUID of a records request |
| `[token]` | `/provider-upload/:token` | One-time upload token sent to a healthcare provider |

### Conventions

- **Name the segment after the domain entity**, not a generic `[id]`.
  This improves readability in `params` destructuring:
  ```ts
  // Good
  export default function Page({ params }: { params: { profileId: string } }) {}

  // Avoid
  export default function Page({ params }: { params: { id: string } }) {}
  ```
- All dynamic values are treated as **strings** at the route level.
  Validate / parse them (e.g. UUID check) inside the page component or a
  server-side function before using them.

---

## Naming conventions

| Convention | Rule | Example |
|------------|------|---------|
| Route folders | **kebab-case** | `family-vault/`, `forgot-password/` |
| Dynamic folders | **camelCase** inside brackets | `[profileId]/`, `[requestId]/` |
| Page files | Always `page.tsx` | `src/app/(protected)/dashboard/page.tsx` |
| Layout files | Always `layout.tsx` | `src/app/(auth)/layout.tsx` |
| Loading states | `loading.tsx` (when needed) | `src/app/(protected)/loading.tsx` |
| Error boundaries | `error.tsx` (when needed) | `src/app/(protected)/error.tsx` |
| Not-found | `not-found.tsx` (when needed) | `src/app/(protected)/not-found.tsx` |

---

## Layout nesting

```
Root layout  (src/app/layout.tsx)
 ├── Landing page  (/)
 ├── (auth) layout
 │    ├── /login
 │    ├── /register
 │    └── /forgot-password
 ├── (protected) layout
 │    ├── /dashboard
 │    ├── /family-vault
 │    ├── /uploads
 │    ├── /timeline
 │    ├── /requests
 │    ├── /shares
 │    ├── /providers
 │    ├── /prescriptions
 │    ├── /insurance
 │    ├── /settings
 │    └── /help
 ├── (admin) layout
 │    └── /admin
 └── /provider-upload/:token
```

Every page inherits the **root layout** (font, providers, global styles).
Group layouts add chrome specific to that section.

---

## Access patterns (future)

| Route group | Access | Notes |
|-------------|--------|-------|
| `/` (landing) | Public | Marketing / landing page |
| `(auth)/*` | Public (unauthenticated only) | Redirect to `/dashboard` if already logged in |
| `(protected)/*` | Authenticated | Redirect to `/login` if not logged in |
| `/provider-upload/[token]` | Public (token-gated) | Valid token required; no login needed |
| `(admin)/*` | Authenticated + admin role | Redirect to `/dashboard` if not admin |

---

## `PageShell` — shared page container (PD-163 / PD-169)

`PageShell` is the reusable page container used by all non-auth pages. It
provides a consistent page header, content max-width, spacing rhythm, optional
action buttons, and responsive behaviour across every screen.

**Source:** `src/components/ui/PageShell.tsx`

### Prop reference

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `title` | `string` | _(required)_ | Page heading rendered as `h1` |
| `description` | `string` | _(required)_ | Subtitle below the title |
| `breadcrumbs` | `BreadcrumbItem[]` | `undefined` | `›`-separated navigation trail; last item has no `href` |
| `badge` | `string` | `undefined` | Amber pill label (e.g. `"Placeholder"`) — remove when page is implemented |
| `actions` | `ReactNode` | `undefined` | Buttons / controls rendered opposite the title |
| `plannedSections` | `PlannedSection[]` | `undefined` | Dashed-border cards describing future content areas |
| `maxWidth` | `PageMaxWidth` | `"6xl"` | Content max-width: `"md"` \| `"lg"` \| `"xl"` \| `"2xl"` \| `"4xl"` \| `"6xl"` \| `"7xl"` \| `"full"` |
| `children` | `ReactNode` | `undefined` | Page body content — rendered between the header and planned sections |
| `className` | `string` | `undefined` | Additional CSS classes on the root wrapper |

All types (`BreadcrumbItem`, `PlannedSection`, `PageMaxWidth`, `PageShellProps`)
are exported from the component file.

### Visual structure

```
┌─────────────────────────────────────────────────┐
│ Breadcrumbs (optional)                          │
│                                                 │
│ Title  Badge (optional)          Actions (opt.) │
│ Description                                     │
│                                                 │
│ ┌─ children ──────────────────────────────────┐ │
│ │                                             │ │
│ └─────────────────────────────────────────────┘ │
│                                                 │
│ ┌─ Planned Section ─┐  ┌─ Planned Section ─┐   │
│ │  (dashed border)   │  │  (dashed border)   │  │
│ └────────────────────┘  └────────────────────┘  │
└─────────────────────────────────────────────────┘
              ◄── max-w-6xl, mx-auto ──►
```

### Responsive behaviour

| Breakpoint | Layout behaviour |
|------------|------------------|
| **< 640px** (mobile) | Title `text-xl`, header stacks vertically (title above actions), planned sections single column, layouts use `p-4` padding |
| **≥ 640px** (sm) | Title `text-2xl`, header side-by-side (title left, actions right), planned sections 2-column grid, layouts use `p-6` padding |
| **≥ 768px** (md) | Sidebar appears (protected layout), mobile branding hides |

Breadcrumbs use `flex-wrap` to handle long trails on narrow screens.

### Usage examples

**Basic page (most common):**

```tsx
import PageShell from "@/components/ui/PageShell";

export default function DashboardPage() {
  return (
    <PageShell
      title="Dashboard"
      description="Overview of your family's clinical records."
      badge="Placeholder"
      plannedSections={[
        { title: "Quick Stats", description: "Record counts and activity." },
        { title: "Recent Activity", description: "Latest uploads and shares." },
      ]}
    />
  );
}
```

**With a single action button:**

```tsx
<PageShell
  title="Uploads"
  description="Upload and manage clinical documents."
  badge="Placeholder"
  actions={
    <button
      type="button"
      className="rounded-lg bg-teal-dark px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-teal-mid"
    >
      Upload File
    </button>
  }
  plannedSections={[...]}
/>
```

**With multiple action buttons (secondary + primary):**

```tsx
<PageShell
  title="Shares"
  description="View and manage records shared with others."
  actions={
    <>
      <button
        type="button"
        className="rounded-lg border border-border bg-bg-white px-4 py-2 text-sm font-medium text-text-mid transition-colors hover:bg-teal-pale hover:text-teal-dark"
      >
        Manage Access
      </button>
      <button
        type="button"
        className="rounded-lg bg-teal-dark px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-teal-mid"
      >
        Create Share
      </button>
    </>
  }
  plannedSections={[...]}
/>
```

**With breadcrumbs (nested / detail pages):**

```tsx
<PageShell
  title="Member Profile"
  description={`Viewing health profile ${profileId}`}
  badge="Placeholder"
  breadcrumbs={[
    { label: "Family Vault", href: "/family-vault" },
    { label: "Profile" },
  ]}
  plannedSections={[...]}
/>
```

**With custom max-width:**

```tsx
<PageShell
  title="Settings"
  description="Account preferences and security."
  maxWidth="4xl"
  plannedSections={[...]}
/>
```

**With children (real page content):**

```tsx
<PageShell title="Dashboard" description="Your clinical records overview.">
  <DashboardStats />
  <RecentActivity />
</PageShell>
```

### Auth card pattern (login, register, forgot-password)

Auth pages do **not** use `PageShell`. They use a centered card layout from the
`(auth)` layout group with planned form fields shown as dashed-border rows:

```tsx
const PLANNED_FIELDS = ["Email input", "Password input", "OAuth providers"];
// Rendered as a vertical stack of dashed-border field placeholders
```

Each auth page includes a "Placeholder" badge and cross-navigation links
(login ↔ register, login → forgot-password, all → home).

### Converting a placeholder to a real page

1. Replace the `plannedSections` prop with real UI components passed as
   `children`.
2. Remove the `badge="Placeholder"` prop.
3. Keep `title`, `description`, `breadcrumbs`, and `actions` — they become the
   production page header.
4. Set `maxWidth` if the default `6xl` isn't appropriate for the page content.
5. Update this file (`ROUTES.md`) to remove the "Placeholder" note if applicable.

---

## `SectionCard` — shared section container (PD-175)

`SectionCard` is the glassmorphic card component used inside pages to group
related content. It provides a consistent frosted-glass appearance, optional
title header with CTA slot, body content, and optional footer.

**Source:** `src/components/ui/SectionCard.tsx`

### Prop reference

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `title` | `string` | `undefined` | Uppercase tracking label in the card header |
| `headerActions` | `ReactNode` | `undefined` | CTA / controls rendered right of the title (links, badges, buttons) |
| `footer` | `ReactNode` | `undefined` | Content below the body, separated by a subtle top border |
| `children` | `ReactNode` | _(required)_ | Card body content |
| `className` | `string` | `undefined` | Additional CSS classes on the root wrapper |

All types (`SectionCardProps`) are exported from the component file.

### Visual structure

```
┌────────────────────────────────────────┐
│  TITLE (optional)   headerActions (opt)│  ← uppercase label + CTA
│                                        │
│  ┌─ children ───────────────────────┐  │
│  │  (body content)                  │  │  ← main content area
│  └──────────────────────────────────┘  │
│                                        │
│──── border-t ──────────────────────────│  ← only when footer provided
│  footer (optional)                     │
└────────────────────────────────────────┘
        glass + rounded-2xl + shadow-sm
```

### Glassmorphic appearance

`SectionCard` uses the `glass` utility class defined in `globals.css`:

| Mode | Background | Backdrop filter | Border |
|------|-----------|----------------|--------|
| Light | `rgba(255, 255, 255, 0.7)` | `blur(12px) saturate(180%)` | `rgba(255, 255, 255, 0.25)` |
| Dark | `rgba(17, 46, 38, 0.7)` | same | `rgba(255, 255, 255, 0.08)` |

Plus `rounded-2xl` corners and `shadow-sm` from the design tokens.

### Layout patterns

`SectionCard` is designed to be used as `children` of `PageShell`. Two common
layouts:

**Grid layout** (dashboard cards, vault sections, hub pages):

```tsx
<PageShell title="Dashboard" description="...">
  <div className="grid gap-4 sm:grid-cols-2">
    <SectionCard title="Stats">...</SectionCard>
    <SectionCard title="Activity">...</SectionCard>
  </div>
</PageShell>
```

**Stack layout** (settings, timeline — sequential sections):

```tsx
<PageShell title="Settings" description="...">
  <div className="space-y-4">
    <SectionCard title="Profile">...</SectionCard>
    <SectionCard title="Security">...</SectionCard>
  </div>
</PageShell>
```

### Usage examples

**Basic card:**

```tsx
import SectionCard from "@/components/ui/SectionCard";

<SectionCard title="Quick Stats">
  <p className="text-sm text-text-mid">Content here.</p>
</SectionCard>
```

**With a CTA header action:**

```tsx
<SectionCard
  title="Family Members"
  headerActions={
    <Link href="/family-vault" className="text-xs font-medium text-teal-dark hover:underline">
      View all
    </Link>
  }
>
  <p className="text-sm text-text-mid">Member cards here.</p>
</SectionCard>
```

**With a footer:**

```tsx
<SectionCard
  title="Recent Activity"
  footer={
    <Link href="/timeline" className="text-xs font-medium text-teal-dark hover:underline">
      View full timeline &rarr;
    </Link>
  }
>
  <p className="text-sm text-text-mid">Activity feed here.</p>
</SectionCard>
```

**With both header action and footer:**

```tsx
<SectionCard
  title="Pending Invitations"
  headerActions={<span className="text-xs text-text-mid">3 pending</span>}
  footer={<p className="text-xs text-muted-foreground">Invitations expire after 14 days.</p>}
>
  <p className="text-sm text-text-mid">Invitation list here.</p>
</SectionCard>
```

### Current integrations

| Page | Layout | Features used |
|------|--------|---------------|
| Dashboard | 2-col grid | `footer` (link), `headerActions` (link) |
| Family Vault | 2-col grid | `headerActions` (counter badge) |
| Timeline | Vertical stack | Basic (title + body) |
| Settings | Vertical stack | Basic (title + body) |
| Providers | 2-col grid | `headerActions` (counter), `footer` (info) |

---

## Authenticated Layout Wrapper (PD-366)

The `(protected)` route group uses a multi-component layout wrapper that
provides the sidebar, top nav, family nav, content area, and overlay system.

### Architecture

```
layout.tsx  (server component — thin wrapper)
 └── ProtectedShell  (client component — manages state)
      ├── ProtectedSidebar      (desktop sidebar — branding, nav, footer)
      ├── Mobile Drawer          (slide-in overlay < md breakpoint)
      ├── ProtectedTopNav        (top bar — logo, search, actions, hamburger)
      ├── ProtectedFamilyNav     (horizontal tab bar — nav group links)
      ├── NavigationProgress     (thin progress bar on route change)
      ├── <main>                 (scrollable content area — children render here)
      └── OverlayProvider        (context for side overlay panels)
```

### Component reference

| Component | Path | Type | Purpose |
|-----------|------|------|---------|
| `ProtectedShell` | `src/components/ui/ProtectedShell.tsx` | Client | Root shell — layout grid, mobile drawer state, overlay provider |
| `ProtectedSidebar` | `src/components/ui/ProtectedSidebar.tsx` | Client | Sidebar content — branding, nav links, emergency access, patient info |
| `ProtectedTopNav` | `src/components/ui/ProtectedTopNav.tsx` | Server-compatible | Top bar — logo, search field, notification/account icons |
| `ProtectedFamilyNav` | `src/components/ui/ProtectedFamilyNav.tsx` | Client | Horizontal nav tabs — scrollable, active state, overflow menu |
| `NavigationProgress` | `src/components/ui/NavigationProgress.tsx` | Client | Thin animated bar at top of content area during navigation |
| `SideOverlay` | `src/components/ui/SideOverlay.tsx` | Client | Reusable slide-in panel (right side) for detail views |
| `OverlayProvider` | `src/providers/OverlayProvider.tsx` | Client | Context managing which overlay is open + data payload |

### Visual layout

```
┌──────────────────────────────────────────────────────────────────┐
│ ┌─────────┐ ┌──────────────────────────────────────────────────┐ │
│ │         │ │  ProtectedTopNav (hamburger, logo, search, icons)│ │
│ │         │ ├──────────────────────────────────────────────────┤ │
│ │ Sidebar │ │  ProtectedFamilyNav (horizontal tabs)           │ │
│ │  (md+)  │ ├──────────────────────────────────────────────────┤ │
│ │         │ │  NavigationProgress (thin bar)                   │ │
│ │         │ │  ┌──────────────────────────────────────────┐    │ │
│ │         │ │  │  <main> — page content (children)       │    │ │
│ │         │ │  │  (scrollable, bg-bg-page, p-md/p-lg)    │    │ │
│ │         │ │  └──────────────────────────────────────────┘    │ │
│ └─────────┘ └──────────────────────────────────────────────────┘ │
└──────────────────────────────────────────────────────────────────┘
  h-screen, overflow-hidden root — only <main> scrolls
```

### Responsive breakpoints

| Breakpoint | Sidebar | Top nav | Family nav |
|------------|---------|---------|------------|
| **< 768px** (mobile) | Hidden — hamburger opens slide-in drawer | Hamburger + logo + search icon + action icons | Horizontally scrollable, auto-scrolls active tab |
| **≥ 768px** (md) | Fixed 240px column | Logo + full search bar + action icons | Tabs with overflow "More" button |

### Side overlay system

The overlay system allows any page to open a slide-in panel without modifying
the layout. Overlays render at `z-50` above all content.

**Opening an overlay from a page component:**

```tsx
"use client";
import { useOverlay } from "@/providers/OverlayProvider";

export default function SomePage() {
  const overlay = useOverlay();

  return (
    <button onClick={() => overlay.open("record-detail", { id: "abc" })}>
      View Detail
    </button>
  );
}
```

**Rendering the overlay panel (place inside any protected page or layout):**

```tsx
import SideOverlay from "@/components/ui/SideOverlay";
import { useOverlay } from "@/providers/OverlayProvider";

function RecordDetailOverlay() {
  const { data } = useOverlay();

  return (
    <SideOverlay id="record-detail" title="Record Detail">
      <p>Viewing record: {(data as { id: string })?.id}</p>
    </SideOverlay>
  );
}
```

**SideOverlay props:**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `id` | `string` | _(required)_ | Must match the ID passed to `overlay.open()` |
| `title` | `string` | `undefined` | Header text with close button |
| `widthClass` | `string` | `"w-80 sm:w-96"` | Tailwind width classes for the panel |
| `children` | `ReactNode` | _(required)_ | Panel body content |

### Loading states

Every protected page should have a `loading.tsx` file that renders skeleton
components matching the page layout. Available skeleton primitives:

| Skeleton | Source | Use case |
|----------|--------|----------|
| `PageHeaderSkeleton` | `src/components/ui/skeletons.tsx` | Title + optional breadcrumb + description |
| `CardSkeleton` | `src/components/ui/skeletons.tsx` | Card with header, content lines, optional footer |
| `TableRowSkeleton` | `src/components/ui/skeletons.tsx` | Tabular data rows |
| `ListSkeleton` | `src/components/ui/skeletons.tsx` | Avatar + text list items |
| `Skeleton` | `src/components/ui/Skeleton.tsx` | Base primitive — arbitrary shape |

**Example `loading.tsx`:**

```tsx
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

---

## Adding a new route

1. Decide which **route group** the page belongs to.
2. Create the folder under `src/app/<group>/<route-name>/`.
3. Add a `page.tsx` exporting a default React component.
4. If the route has a dynamic param, name the folder `[paramName]` using
   camelCase that matches the domain entity.
5. Use `PageShell` with `badge="Placeholder"` and either `plannedSections`
   or `SectionCard` children to describe what the page will contain. Add
   `actions` if the page will have primary actions, and `breadcrumbs` if it
   is a nested / detail page.
6. Add a `loading.tsx` file with skeleton components matching the page layout.
7. Add the route to `src/config/routes.ts`.
8. Update navigation config (`NAVIGATION`) if the route should appear
   in the sidebar.
