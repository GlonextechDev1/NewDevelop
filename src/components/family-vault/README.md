# Family Vault — Main Route Screen

> **Route:** `/family-vault`
> **Jira:** PD-574, PD-583, PD-590, PD-596, PD-602, PD-610, PD-617, PD-624, PD-640, PD-647, PD-654, PD-661, PD-666, PD-671 (retired — superseded by PD-819), PD-677, PD-682, PD-686, PD-706 (Task 8.1 — Health Basics Step), PD-710 (microcopy), PD-708 (usability test), PD-709 (Task 8.1 documentation), PD-711 (Task 8.2 — Tag Entry / Structured Field UX), PD-714 (tag microcopy), PD-712 (tag UI polish), PD-713 (Task 8.2 documentation), PD-715 (tag cross-device QA), PD-806 (Task 8.3 — "Skip for Now" UX Logic), PD-813 (Skip implementation), PD-816 (Skip microcopy), PD-815 (Skip documentation), PD-814 (Skip cross-device QA), PD-819 (Task 8.4 — Profile Control Setup Step), PD-821 (control microcopy), PD-823 (control implementation), PD-820 (control documentation), PD-822 (control cross-device QA), PD-829 (Task 8.5 — Release Key Intro UX), PD-833 (release key microcopy), PD-831 (release key implementation), PD-832 (release key documentation), PD-834 (release key cross-device QA), PD-835 (Task 8.6 — Release Readiness Placeholder States), PD-838 (placeholder microcopy), PD-839 (placeholder documentation pass), PD-837 (placeholder cross-device QA), PD-841 (Task 8.7 — Profile Review Screen), PD-845 (review microcopy), PD-843 (review documentation pass), PD-844 (review cross-device QA), PD-846 (Task 8.8 — Confirmation / Success State), PD-849 (success microcopy + surface-shape spec), PD-850 (success implementation), PD-848 (this documentation pass), PD-847 (success cross-device QA) and subtasks
> **Status:** Implemented

## Purpose

The Family Vault is the user's **family health command center**. It surfaces every family member under care, provides executive-level health metrics, and serves as the primary entry point into each member's health profile.

---

## File Map

```
src/
├── app/(protected)/family-vault/
│   ├── page.tsx                  # Route page — composes all sections
│   ├── loading.tsx               # Skeleton matching the 5-section layout
│   └── [profileId]/page.tsx      # Individual profile page (separate ticket)
│
├── components/family-vault/
│   ├── index.ts                  # Barrel export + re-exported types
│   ├── FamilyVaultHeader.tsx     # Page header with premium title treatment
│   ├── FamilyVaultSummary.tsx    # 5 summary metric cards (uses SummaryCard)
│   ├── FamilyVaultQuickActions.tsx # 4 shortcut action cards
│   ├── FamilyProfileCard.tsx     # Reusable profile card component (PD-596)
│   ├── FamilyProfileListRow.tsx  # Compact list row component (PD-610)
│   ├── FamilyMemberGrid.tsx      # Grid/list layout container with view toggle (PD-610)
│   ├── CreateProfileWizard.tsx   # Multi-step profile creation drawer wizard (PD-647)
│   ├── FamilyVaultEmptyState.tsx  # "No profiles yet" onboarding state (PD-617)
│   ├── IncompleteSetupBanner.tsx  # Incomplete profile setup nudge (PD-624)
│   ├── FamilyVaultTrust.tsx      # Privacy/guidance reassurance section
│
│ src/hooks/
│   └── use-create-profile-flow.ts # Shared profile creation trigger hook (PD-640)
│
│ src/components/ui/
│   ├── Drawer.tsx               # Reusable centered modal dialog (PD-647)
│   ├── StepProgress.tsx         # Reusable step progress indicator (PD-654)
│   └── FloatingActionButton.tsx  # FAB shell for future use (PD-642)
│   └── README.md                 # This file
│
├── components/ui/SummaryCard.tsx  # Reusable summary metric card (shared)
├── components/ui/ViewToggle.tsx  # Reusable segmented toggle (shared, PD-610)
├── config/routes.ts              # ROUTES.familyVault, ROUTES.familyVaultProfile()
└── lib/motion.ts                 # fadeInUp, stagger, etc.
```

---

## Page Structure (top → bottom)

| # | Section | Component | Columns (lg) |
|---|---------|-----------|-------------|
| 1 | **Header** | `FamilyVaultHeader` | Full width |
| 2 | **Family Overview** | `FamilyVaultSummary` | 5 |
| 3 | **Quick Actions** | `FamilyVaultQuickActions` | 4 |
| 4 | **Family Profiles** | `FamilyMemberGrid` | 4 |
| 5 | **Trust & Guidance** | `FamilyVaultTrust` | 2 |

All sections use Framer Motion (`fadeInUp` + `stagger`) for entrance animations with `useReducedMotion` guards.

---

## FamilyVaultHeader — Props API (PD-583)

The header is a fully reusable, props-driven component. All props are optional with sensible defaults.

```typescript
interface FamilyVaultHeaderProps {
  title?: string;              // Default: "Family Vault"
  subtitle?: string;           // Default: "Your family health command center…"
  ctaLabel?: string;           // Default: "Add Profile"
  ctaIcon?: LucideIcon;        // Default: UserPlus
  onCtaClick?: () => void;     // CTA click handler
  showSearch?: boolean;         // Default: true — show search input
  searchPlaceholder?: string;   // Default: "Search family profiles…"
  searchValue?: string;         // Controlled search value (uncontrolled if omitted)
  onSearchChange?: (v) => void; // Controlled search change handler
  showFilters?: boolean;        // Default: true — show filter/sort buttons
  onFilterClick?: () => void;   // Filter button handler
  onSortClick?: () => void;     // Sort button handler
  actions?: ReactNode;          // Extra actions slot (renders before CTA)
}
```

**Usage examples:**

```tsx
// Zero-config — all defaults
<FamilyVaultHeader />

// Custom title + disabled toolbar
<FamilyVaultHeader title="Dependents" subtitle="Profiles you manage" showSearch={false} showFilters={false} />

// Controlled search
<FamilyVaultHeader searchValue={query} onSearchChange={setQuery} onFilterClick={openFilterSheet} />
```

Search supports both **controlled** (pass `searchValue` + `onSearchChange`) and **uncontrolled** (omit both) modes.

---

## SummaryCard — Reusable Shared Component (PD-590)

Located at `src/components/ui/SummaryCard.tsx`. A generic metric card usable across any page.

```typescript
interface SummaryMetric {
  id: string;
  title: string;
  value: string | number;
  detail: string;
  icon: LucideIcon;
  iconBg: string;           // e.g. "bg-trust/10"
  iconColor: string;        // e.g. "text-trust"
  accentBorder: string;     // e.g. "group-hover:border-trust/30"
  href?: string;            // Optional — wraps card in a Link
  badge?: { text: string; variant: BadgeVariant };
  trend?: { direction: "up" | "down" | "flat"; label: string };
}
```

**Features:**
- Static (informational) or navigational (with `href`)
- Optional badge and trend indicators with directional arrows
- Hover lift animation with `useReducedMotion` guard
- Works standalone or inside any grid layout

**FamilyVaultSummary** uses 5 `SummaryCard` instances and accepts a `metrics` prop for API binding:

```tsx
// Default: mock data
<FamilyVaultSummary />

// API-driven: pass fetched metrics
<FamilyVaultSummary metrics={fetchedMetrics} />
```

---

## FamilyProfileCard — Reusable Profile Card (PD-596)

The core visual component for each family member. Designed as a **personal medical identity capsule**, not a generic user card.

### `FamilyProfile` Interface

```typescript
interface FamilyProfile {
  id: string;
  name: string;
  relationship: string;
  profileType: ProfileType;         // "self" | "child" | "parent" | "spouse" | "dependent" | "care-managed"
  age: number;
  dob?: string;                     // Optional DOB summary (e.g. "Sep 2017")
  avatarInitials: string;
  avatarGradient: string;
  avatarUrl?: string;               // Optional avatar image URL (falls back to initials)
  status: ProfileStatus;            // "active" | "attention" | "stable" | "new" | "inactive"
  independenceStatus?: IndependenceStatus;  // "full-access" | "shared-access" | "view-only" | "independent"
  lastActivity: string;
  lastActivityDate: string;
  recordCount: number;
  activePlans: number;
  group: string;                    // Supports future grouping
  alerts?: number;                  // Alert count badge on avatar
  sharedWith?: number;              // Shared-with count in stats row
  isLocked?: boolean;               // PD-602: Renders card in restricted mode
  lockReason?: string;              // PD-602: Explains why access is restricted
  isIncomplete?: boolean;           // PD-602: Profile setup not finished
  completionPercent?: number;       // PD-602: 0–100 progress indicator
  managedBy?: string;               // PD-602: Who manages this profile (care-managed variant)
  guardianName?: string;            // PD-602: Guardian display for child profiles
}
```

### `FamilyProfileCardProps`

```typescript
interface FamilyProfileCardProps {
  profile: FamilyProfile;
  onQuickAction?: (action: string, profileId: string) => void;
  showQuickActions?: boolean;       // Default: true
  animationIndex?: number;          // Stagger delay multiplier
}
```

### Card Anatomy

All 5 zones always render across every variant — no layout jumps.

| Zone | Default | Incomplete | Locked | No Records | Child | Managed |
|------|---------|------------|--------|------------|-------|---------|
| **Identity** | Avatar + name | Same | Lock icon, muted name | Same | Same | Same |
| **Tags** | Type + Status | + "Setup Required" | + red "Locked" | Same | + "Guardian: X" | + "Managed by X" |
| **Activity** | Last activity | Warning prompt | Lock reason | Same | Same | Same |
| **Stats** | Record/Plan counts | Progress bar | "Records hidden" | Dashed empty state | Same | Same |
| **Actions** | Upload/Share/Edit | CTA: "Complete Setup" | "Request access" only | Same | Same | Same |

### Quick Actions

Buttons use `e.preventDefault()` + `e.stopPropagation()` to prevent triggering the parent card link. Actions dispatch via `onQuickAction(actionId, profileId)` where `actionId` is `"upload"`, `"share"`, `"edit"`, or `"request-access"` (locked).

### Profile Statuses

| Status | Badge | Visual |
|--------|-------|--------|
| `active` | Green "Active" | Normal |
| `attention` | Yellow "Needs Attention" | Animated pulse dot on avatar |
| `stable` | Blue "Up to Date" | Normal |
| `new` | Outline "New Profile" | Normal |
| `inactive` | Gray "Inactive" | Normal |

### Display Variants (PD-602)

Variants are **data-derived**, not prop-driven. The component determines its display from the composition of profile fields. Multiple conditions can compose (e.g., a locked child profile).

| Variant | Derived From | Key Visual Changes |
|---------|-------------|-------------------|
| **Active Complete** | Default (no flags) | Full stats, all actions |
| **Incomplete** | `isIncomplete: true` | Completion progress bar, "Setup Required" badge, "Complete Setup" CTA |
| **Locked** | `isLocked: true` | 75% opacity, lock icon avatar, "Locked" error badge, no hover lift, gated actions |
| **No Records** | `recordCount === 0` (and not incomplete) | Dashed empty-state box in stats zone |
| **Child** | `profileType: "child"` + `guardianName` | "Guardian: X" trust badge in tags |
| **Managed** | `profileType: "care-managed"` + `managedBy` | "Managed by X" badge in tags |

**Priority order when multiple conditions overlap:** Locked > Incomplete > No Records > Default

### Usage Examples

```tsx
// Active complete profile
<FamilyProfileCard profile={{ ...member, status: "active", recordCount: 24 }} />

// Incomplete profile with progress
<FamilyProfileCard profile={{ ...member, isIncomplete: true, completionPercent: 40 }} />

// Locked profile
<FamilyProfileCard profile={{ ...member, isLocked: true, lockReason: "Pending verification" }} />

// No records yet
<FamilyProfileCard profile={{ ...member, recordCount: 0 }} />

// Child with guardian
<FamilyProfileCard profile={{ ...member, profileType: "child", guardianName: "You" }} />

// Care-managed profile
<FamilyProfileCard profile={{ ...member, profileType: "care-managed", managedBy: "You" }} />

// API-driven grid
<FamilyMemberGrid profiles={fetchedProfiles} onQuickAction={handleAction} />
```

### Data Model Notes

Currently uses mock data in `FAMILY_PROFILES`. To connect to a real API:
1. Replace the constant with a data-fetching hook or server component
2. Keep the same `FamilyProfile` interface — components render whatever is passed
3. Pass `profiles` prop to `FamilyMemberGrid`

### Future Grouping (PD-582)

The `group` field on each profile enables future grouping by household, dependents, elderly care, or extended family. The component architecture supports rendering grouped sections by filtering profiles by `group`.

---

## ViewToggle — Reusable Shared Component (PD-610)

Located at `src/components/ui/ViewToggle.tsx`. A generic segmented control for switching between display modes.

```typescript
interface ViewOption<T extends string> {
  value: T;
  icon: LucideIcon;
  label: string;
}

interface ViewToggleProps<T extends string> {
  options: ViewOption<T>[];
  value: T;
  onChange: (value: T) => void;
  layoutId?: string;           // Framer Motion layout animation ID
  className?: string;
}
```

**Features:**
- Generic type parameter `T` — works with any string union (`ViewMode`, `"timeline" | "calendar"`, etc.)
- Framer Motion `layoutId` for smooth sliding active indicator
- `role="radiogroup"` with `role="radio"` buttons for screen readers
- Focus-visible outlines on each option
- Compact pill design (h-7 w-8 per option)

### Grid/List Layout Architecture (PD-610)

`FamilyMemberGrid` supports two view modes via the `viewMode` prop:

```tsx
type ViewMode = "grid" | "list";

// Page-level state management
const [viewMode, setViewMode] = useState<ViewMode>("grid");

<FamilyMemberGrid
  viewMode={viewMode}
  onViewModeChange={setViewMode}
/>
```

| Mode | Component | Layout | Hover Effect |
|------|-----------|--------|-------------|
| **Grid** | `FamilyProfileCard` | Responsive grid (1→2→4 cols) | Lift (y: -6) |
| **List** | `FamilyProfileListRow` | Full-width stacked rows | Nudge (x: 2) |

Transitions use `AnimatePresence mode="wait"` with 150ms crossfade.

### FamilyProfileListRow

Compact horizontal row rendering the same `FamilyProfile` data. Progressive disclosure by breakpoint:

| Breakpoint | Visible Columns |
|------------|----------------|
| Mobile (< 640px) | Avatar + name + arrow |
| sm (≥ 640px) | + relationship + badges + quick actions |
| lg (≥ 1024px) | + record/plan stats |
| xl (≥ 1280px) | + last activity text |

### Future Persistence Strategy

View mode state currently lives in `FamilyVaultPage` (`useState`). To persist:
1. Wrap with `localStorage`: `useState(() => localStorage.getItem("fv-view") ?? "grid")`
2. Or use a user-preferences API: `useUserPreference("family-vault-view")`
3. Zero component changes needed — just change the initial state source

---

## FamilyVaultEmptyState — "No Profiles Yet" Onboarding (PD-617)

Rendered automatically by `FamilyMemberGrid` when `profiles.length === 0`. Provides a welcoming first-time experience.

```typescript
interface FamilyVaultEmptyStateProps {
  onCreateProfile?: () => void;    // CTA click handler
}
```

**Layout (top to bottom):**
1. Gradient-glowed Users icon (80px)
2. Gradient headline: "Your Family Vault is Ready"
3. Explanation copy explaining the vault's purpose
4. Primary CTA button: "Add Your First Profile"
5. Trust card with 3 reassurance points (HIPAA, family management, values)

**Integration:**
- `FamilyMemberGrid` checks `profiles.length === 0`
- Section subtitle changes to onboarding copy
- View toggle hides (nothing to toggle)
- `onCreateProfile` prop flows from `FamilyMemberGrid` to the empty state

```tsx
// Triggered automatically
<FamilyMemberGrid profiles={[]} onCreateProfile={handleCreate} />

// Or standalone
<FamilyVaultEmptyState onCreateProfile={handleCreate} />
```

---

## IncompleteSetupBanner — Profile Setup Nudge (PD-624)

Page-level banner rendered by `FamilyMemberGrid` when any profile has `isIncomplete === true`. Surfaces between the section header and the grid/list layout.

```typescript
interface IncompleteField {
  field: string;     // machine key (e.g. "dob", "insurance")
  label: string;     // human label (e.g. "Date of birth")
}

interface IncompleteProfileSummary {
  id: string;
  name: string;
  avatarInitials: string;
  avatarGradient: string;
  completionPercent: number;
  missingFields: IncompleteField[];   // empty → auto-derived from percent
}

interface IncompleteSetupBannerProps {
  profiles: IncompleteProfileSummary[];
  onContinueSetup?: (profileId: string) => void;
  onDismiss?: () => void;
  dismissible?: boolean;               // default: true
}
```

**Layout:**
1. Warning icon + contextual headline (singular/plural aware)
2. Aggregate progress bar (animated fill, single profile shows exact %)
3. Expandable "Show missing fields" toggle
4. Primary CTA: "Continue Setup" → navigates to first incomplete profile
5. Expanded state: per-profile breakdown with avatar, completion badge, missing field tags, and per-profile CTA

**Integration:**
- `FamilyMemberGrid` derives `IncompleteProfileSummary[]` from `FamilyProfile[]` automatically
- `onContinueSetup(profileId)` callback flows from page → grid → banner
- `missingFields` defaults are auto-derived from `completionPercent` when not supplied
- Banner only renders when at least one profile is incomplete

**Future extension:**
- Supply real `missingFields` from API for accurate field-level guidance
- Persist dismiss state via `localStorage` or user preferences
- Deep-link `onContinueSetup` to specific setup step within profile

---

## StepProgress — Reusable Step Indicator (PD-654)

Located at `src/components/ui/StepProgress.tsx`. A generic, reusable progress indicator for multi-step flows.

```typescript
interface StepDefinition {
  id: string;
  label: string;
  icon?: LucideIcon;           // Falls back to step number if omitted
  description?: string;        // Shows below active step only
}

interface StepProgressProps {
  steps: StepDefinition[];
  currentStep: number;         // 0-based index
  compact?: boolean;           // Hides labels for tight containers
  className?: string;
  onStepClick?: (index: number) => void;  // Back-navigation to completed steps
}
```

**Visual states:**

| State | Circle | Label | Connector |
|-------|--------|-------|-----------|
| **Completed** | Filled primary + checkmark | Semibold foreground | Filled primary |
| **Active** | Primary/10 + ring + icon | Bold primary + description subtitle | Empty track |
| **Upcoming** | Border/40 + muted icon | Muted foreground | Empty track |

**Features:**
- Semantic `<ol>` list with `aria-label="Progress"`
- `aria-current="step"` on the active step
- Descriptive `aria-label` per step: `"Step 1: Relationship (completed)"`
- Completed steps are keyboard-focusable (`tabIndex={0}`); upcoming steps are skipped (`tabIndex={-1}`)
- Hover ring on clickable (completed) steps
- Animated connector fill (`transition-all duration-500`)
- Pure CSS transitions — no Framer Motion dependency
- `items-start` alignment prevents connector shift when description appears

**Usage examples:**

```tsx
// With icons and descriptions
<StepProgress
  steps={[
    { id: "type", label: "Type", icon: Users, description: "Choose type" },
    { id: "info", label: "Info", icon: User, description: "Basic details" },
    { id: "done", label: "Done", icon: Check, description: "Confirm" },
  ]}
  currentStep={1}
  onStepClick={(i) => setStep(i)}
/>

// Number-only (no icons)
<StepProgress
  steps={[{ id: "a", label: "Step A" }, { id: "b", label: "Step B" }]}
  currentStep={0}
/>

// Compact mode (icon-only, no labels)
<StepProgress steps={steps} currentStep={2} compact />
```

---

## Create Profile Wizard — Modal-Based Flow (PD-647 + PD-654 + PD-661)

**UX decision: Centered modal** — keeps user in Family Vault context, prominent on desktop, responsive full-width on mobile.

### Drawer — `src/components/ui/Drawer.tsx`

Reusable centered modal dialog rendered via `createPortal` on `document.body`.

```typescript
interface DrawerProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  description?: string;
  children: ReactNode;
  headerActions?: ReactNode;
}
```

**Features:** Focus trap (Tab cycling), Escape to close, backdrop click-to-close, body scroll lock, `role="dialog"` + `aria-modal`, previous focus restoration, 640px max-width, 90vh max-height, scale+fade entrance animation.

### Relationship Selection Step (PD-661)

The first step in the wizard. Users choose a relationship type via visual selection cards. This drives downstream logic (permissions defaults, display labels, card variants).

**6 Relationship Types (ordered by frequency):**

| Type | Label | Icon | Gradient | Helper Text |
|------|-------|------|----------|-------------|
| `self` | Myself | `User` | primary → trust | Track your own health records, medications, and appointments |
| `child` | Child | `Heart` | trust → primary | A son, daughter, or minor in your care — you'll manage their records |
| `parent` | Parent | `Shield` | accent → secondary | A mother, father, or elder you help coordinate care for |
| `spouse` | Spouse / Partner | `Users` | primary → accent | A husband, wife, or partner you share health decisions with |
| `dependent` | Dependent | `UserPlus` | secondary → trust | An adult dependent, ward, or someone whose care you're legally responsible for |
| `other` | Other Family Member | `HeartHandshake` | trust → accent | Grandparent, sibling, cousin, or anyone else you'd like to track health for |

**Visual design:**
- Each card has a 44px gradient icon badge, bold label, and helper description
- Selected card: `border-primary bg-primary/5 shadow-sm` + animated checkmark
- Unselected: `border-border/50` with hover highlight

**Accessibility:**
- `role="radiogroup"` container with `aria-label="Relationship type"`
- Each card: `role="radio"` + `aria-checked` + descriptive `aria-label`
- `focus-visible:outline-2 focus-visible:outline-primary` for keyboard users
- Checkmark animation guarded by `useReducedMotion`

**Validation:** "Continue" button disabled until a relationship is selected (`formData.relationship !== null`). Relationship selection also pre-fills `controlModel` via `DEFAULT_CONTROL_MODEL` so Step 4's control selector has a safe default ready. The PD-671 secondary branching question previously rendered here for parent/spouse/other was **retired under PD-819 / PD-823** — see the *"Profile Control Setup"* section below and [`docs/architecture/pd-819-profile-control-design.md`](../../docs/architecture/pd-819-profile-control-design.md) ADR-1.

### Profile Ownership Explanation (PD-666)

A contextual trust layer that appears within Step 1 after a relationship is selected. Explains who controls the profile, how records are managed, and how access can evolve — critical for child, parent, and dependent profiles.

**Placement:** Inline callout below the relationship card grid, above the footer. Appears dynamically on selection; re-animates when the user switches types.

**Data model:**

```typescript
interface OwnershipInfo {
  headline: string;   // Bold summary (e.g. "You'll manage this profile")
  detail: string;     // 1-2 sentence explanation
}

const OWNERSHIP_MESSAGES: Record<RelationshipType, OwnershipInfo>;
```

**Messages per type:**

| Relationship | Headline | Key Detail |
|---|---|---|
| Self | You'll have full control | Own your records, share anytime |
| Child | You'll manage this profile | Can grant independent access as they grow |
| Parent | They retain ownership | You coordinate care; they control access |
| Spouse | Shared access for both of you | Either partner can manage records |
| Dependent | You're the responsible manager | Legal guardian; all decisions through you |
| Other | You'll manage on their behalf | Can grant direct access or invite others |

**Visual treatment:**
- Trust-themed card: `bg-trust/5`, `border-trust/20`, `Shield` icon
- `AnimatePresence mode="wait"` with fade+slide animation, keyed by relationship type
- `useReducedMotion` guard on all animations

**Accessibility:**
- `role="status"` + `aria-live="polite"` announces message changes to screen readers
- Shield icon marked `aria-hidden="true"`

**Future extension:**
- Add relationship-specific default permission presets (e.g., child profiles auto-enable emergency access)
- Expand ownership messages with links to learn-more pages or help articles

### Record Management Branching Placeholder (PD-671 — RETIRED)

> **Status: RETIRED under PD-819 / PD-823.** The Step-1 branching question was removed when the 4-way *"Control model"* selector landed on Step 4 (see the *"Profile Control Setup"* section below). Everything after this callout describes the historical behaviour and is preserved only for readers landing here from old Jira references. For current behaviour, read the new section and [`docs/architecture/pd-819-profile-control-design.md`](../../docs/architecture/pd-819-profile-control-design.md) ADR-1.

A branching question within Step 1 that determines whether the person being added will manage their own health records or if the creator will manage on their behalf. Prepares for future adult handover logic.

**Branching logic:**

| Relationship | Management Path | How Resolved |
|---|---|---|
| Self | `independent` | Auto-derived (no question shown) |
| Child | `auto-managed` | Auto-derived (no question shown) |
| Dependent | `managed` | Auto-derived (no question shown) |
| Parent | User chooses | Branching question appears |
| Spouse / Partner | User chooses | Branching question appears |
| Other Family Member | User chooses | Branching question appears |

**Branching question (adult relationships only):**

Two visual radio cards appear below the ownership explanation callout:

| Option | Icon | Title | Description | Confirmation |
|---|---|---|---|---|
| Independent | `UserCheck` | Yes — they'll manage their own | They'll be able to view, upload, and share records on their own terms | "Perfect — we'll set things up so they have full control from the start." |
| Managed | `UserCog` | No — I'll take care of it | You'll manage records on their behalf, and can invite them to take over whenever they're ready | "Understood — you'll be in the driver's seat. Handover is always an option down the road." |

**Review step labels:**

| Path | Display Label |
|---|---|
| `independent` | Self-managed |
| `managed` | Managed by you |
| `auto-managed` | You manage (minor child) |

**Visual treatment:**
- Cards use same styling as relationship cards (`border-2`, `rounded-xl`, selected = `border-primary bg-primary/5`)
- Icon containers: 36px with conditional primary/muted background
- Animated entrance via `AnimatePresence` with fade+slide, `useReducedMotion` guard
- Confirmation text appears as italic helper below the cards

**Accessibility:**
- `role="radiogroup"` container with `aria-label="Record management preference"`
- Each option: `role="radio"` + `aria-checked` + `focus-visible:outline-2`
- Confirmation text: `role="status"` + `aria-live="polite"`

**Edge cases:**
- Switching from an adult type (parent) to an auto-derived type (child): management path auto-updates, branching question disappears
- Switching between adult types (parent → spouse): management path resets to `null`, user must re-answer
- Re-clicking the same relationship type: preserves the existing management path choice

**Future extension:**
- Add `"shared"` management path for spouse/partner co-management
- Wire management path to permission defaults (e.g., independent → all permissions enabled by default)
- Add handover flow: managed → independent transition for aging children or recovering adults

### Personal Details Form — Step 2 (PD-677 + PD-682)

The personal details step collects identity information with a "guided, not admin-style" approach. Only first name is required; all other fields are explicitly marked optional with inline hint text.

#### Avatar Upload Slot (PD-682)

An MVP-light avatar placeholder at the top of Step 2 that provides visual identity for the profile being created.

**Anatomy:**
- 80px circular avatar, centered above the form fields
- Gradient background matches the relationship type selected in Step 1
- Live initials preview: updates in real-time as user types first/last name
- Fallback: relationship-type icon (e.g., `User`, `Heart`, `Shield`) when no name entered yet
- Camera overlay badge (28px, bottom-right): `Camera` icon on primary background with `border-card` cutout
- Helper text below: "Photo upload coming soon" (when initials present) or "Initials will appear as you type" (when empty)

**Current limitations (MVP):**
- Camera button is a placeholder — `onClick` is a no-op, title reads "Photo upload coming soon"
- No `avatarUrl` field on `CreateProfileData` — purely visual, no data captured
- No file picker, cropper, or upload logic

**Accessibility:**
- Avatar circle: `aria-hidden="true"` (decorative — identity data is in form fields)
- Camera button: `aria-label="Upload photo (coming soon)"`, `title` tooltip, `focus-visible:outline-2`
- Hover animations guarded by `motion-reduce:transform-none`

**Future extension:**
- Add hidden `<input type="file" accept="image/*">` triggered by camera button click
- Add `avatarUrl` field to `CreateProfileData` with `URL.createObjectURL` preview
- Add image cropper modal (e.g., `react-easy-crop`)
- Wire to file upload API endpoint

**Fields:**

| Field | Type | Required | Layout | Hint |
|---|---|---|---|---|
| First Name | Text input | Yes | 2-col grid (sm+) | — |
| Last Name | Text input | No | 2-col grid (sm+) | — |
| Nickname / Display Name | Text input | No | Full width | "How they like to be called — this is what you'll see in the app" |
| Date of Birth | Date input | No | Full width | "Helps with age-appropriate health guidance and record matching" |
| Gender | Inline button group | No | Full width, flex wrap | 4 options: Male, Female, Other, Prefer not to say |
| ID / Passport Number | Text input | No | Full width | "Encrypted and only visible to you — useful for insurance or provider matching" |
| Quick Notes | Textarea | No | Full width | — |

**Gender selector design:**
- Inline pill buttons (not a dropdown) — feels modern, non-clinical
- Toggle-deselect: clicking a selected option clears it
- `role="radiogroup"` with `aria-label="Gender"`, each button has `role="radio"` + `aria-checked`
- `focus-visible:outline-2` for keyboard navigation
- Selected state: `border-primary bg-primary/10 text-primary`

**Accessibility:**
- All inputs have `<label htmlFor>` associations
- Hint text linked via `aria-describedby` for screen readers
- `autoComplete` attributes on all text inputs (`given-name`, `family-name`, `nickname`, `off` for ID)
- Required field marked with red `*`; optional fields show `(optional)` suffix

**Review step display:**
- Nickname shown inline with name in the profile card header: "Sophia Williams (Soph)"
- Gender, ID/passport shown as conditional summary rows (only when provided)

**Design principle:** "Do not overload the user with admin-style forms" — achieved via: only 1 required field, 6 optional with clear labels, subtle hint text, 2-column name layout to reduce perceived height, trust message emphasizing "skip anything you don't have handy".

### CreateProfileWizard — `src/components/family-vault/CreateProfileWizard.tsx`

```typescript
type RelationshipType = "child" | "spouse" | "parent" | "dependent" | "self" | "other";
// PD-823: renamed from `ManagementPath` (which was `"independent" | "managed" | "auto-managed"`).
// Keys align 1:1 with `CONTROL_STEP_COPY.options` — see the "Profile Control Setup" section.
type ControlModel = "managed" | "sharedLater" | "independentLater" | "releaseReady";
type Gender = "male" | "female" | "other" | "prefer-not-to-say" | "";

interface CreateProfileData {
  relationship: RelationshipType | null;
  controlModel: ControlModel | null;  // PD-823: renamed from `managementPath`
  firstName: string;
  lastName: string;
  nickname: string;
  dateOfBirth: string;
  gender: Gender;
  idNumber: string;
  notes: string;
  // ── Health (PD-706, PD-711) ──────────────────────────────────
  bloodType: string;
  allergies: string[];        // PD-706: tag list, not free-text
  conditions: string[];       // PD-711: tag list (was `string` until PD-711)
  medications: string[];      // PD-711: tag list (was `string` until PD-711)
  providerName: string;       // PD-706: primary care provider (name/clinic)
  providerPhone: string;      // PD-706: primary care provider (phone)
  insuranceProvider: string;  // PD-706: insurance / medical aid (provider)
  insuranceNumber: string;    // PD-706: insurance / medical aid (member #)
  // ── Permissions ──────────────────────────────────────────────
  canViewRecords: boolean;
  canShareWithProvider: boolean;
  emergencyAccess: boolean;
  notifyOnChanges: boolean;
}

interface CreateProfileWizardProps {
  open: boolean;
  onClose: () => void;
  onComplete?: (data: CreateProfileData) => void;
}
```

**5-step wizard (PD-654):**

| Step | Title | Content | Required | Validation (PD-686) | Trust Message |
|------|-------|---------|----------|---------------------|---------------|
| 1 | Who is this profile for? | Relationship selection (6 visual cards — see PD-661 section above). Selection pre-fills `controlModel` via `DEFAULT_CONTROL_MODEL` (PD-823) | Relationship | Button disabled until a relationship is selected | — |
| 2 | A few personal details | First name, last name, nickname, DOB, gender, ID/passport, notes (see PD-677 section) | First name | Name format, SA ID checksum, DOB range (see Validation section) | Encrypted, skip what you don't have |
| 3 | A few health basics (PD-706, PD-711) | Blood type (`<select>`), allergies / conditions / medications (all three `TagInput`, per PD-711), primary care provider (name + phone), insurance / medical aid (provider + member #) | None (all optional) | Pass-through (no required fields) | Skip any field — or the whole step (PD-710 tone). Footer renders an explicit **"Skip for now"** button (PD-806 / PD-813) — see the dedicated section below |
| 4 | Control & access (PD-819) | **Control Setup** — 4-card `ControlModel` selector (PD-823) — on top, **Permissions** — 4 toggle switches (view, share, emergency, notify) — below. When `controlModel === "releaseReady"`, an inline **Release Key intro** block appears between the confirmation line and the trust bar (PD-831 / PD-829). See *"Profile Control Setup"* and *"Release Key Intro"* sections | None (defaults provided for both sections; Release Key intro is read-only, no interaction required) | Pass-through (`controlModel` pre-filled, toggles have defaults) | Every option is adjustable later |
| 5 | Looking good — let's review | Profile preview card + **five named sections** (PD-841 / PD-845): *Identity*, *Personal details*, *Health basics*, *Control & access*, *Release readiness* — each rendered via the file-local `<ReviewSection>` primitive with `<h4>` headings sourced from `REVIEW_STEP_COPY.sections.*`. Includes `Control model` row sourced from `CONTROL_STEP_COPY.options[controlModel].reviewLabel` and a *Status* row inside *Release readiness* sourced from `RELEASE_READINESS_COPY.states[state].summary`. The profile-card header renders a status-pill cluster: the pre-existing `Protected` badge plus an optional **release-readiness badge** (PD-835 / PD-838) that only appears when `getReleaseReadinessState(formData) !== null` — see the dedicated *Profile Review Screen* section below | Confirm | Full sweep — validates all steps before submit | Upload & share next steps |

**Step progress indicator:** Uses the reusable `StepProgress` component with icons, contextual descriptions, and clickable back-navigation to completed steps.

**Microcopy principles (PD-657):**
- Warm, reassuring tone — "just enough to get started", "skip what you don't know"
- Every optional step says so explicitly in the description
- Trust messages reinforce security and user control at each step
- Permission descriptions explain what each toggle actually controls
- Review step uses encouraging language: "Looking good — let's review"

**Integration:** Wired to `useCreateProfileFlow` hook via `isOpen` → `open` prop, `closeFlow` → `onClose`.

```tsx
<CreateProfileWizard
  open={isOpen}
  onClose={closeFlow}
  onComplete={(data) => handleCreate(data)}
/>
```

**Internal sub-components:**
- `FormField` — labeled text input with `required`/`optional` markers, optional `hint`, `error` display (PD-686), and `onBlur` touch tracking (renders `aria-describedby`-linked helper/error text, `aria-invalid` on error)
- `FormTextarea` — labeled textarea with optional "(optional)" suffix and optional `helperText` (PD-710) rendered between the label and the input, wired to `aria-describedby`
- `PermissionToggle` — label + description + CSS-only toggle switch with `peer-checked:` + focus styles
- `TrustMessage` — icon + text reassurance bar (trust or primary color variants)
- `SummaryRow` — label/value row for the review step

**Shared UI primitives consumed by this wizard:**

- `TagInput` → `@/components/ui/TagInput` — chip-based input for multi-value fields. First landed here for allergies in PD-706 (co-located), polished in PD-712, promoted out to the shared UI layer in PD-711 when it gained two more consumers (conditions, medications). Enter or comma commits a tag; Backspace on empty draft pops the last tag; per-chip ✕ with descriptive `aria-label`; click anywhere in the wrapper focuses the input; case-insensitive de-duplication; empty state surfaces a reassuring `emptyHint` rather than a validation error. Full UX contract and deferred behaviours are documented in the primitive's docblock.

**Future extension:**
- Wire `onComplete` to API endpoint
- Support editing existing profiles via pre-populated `initialData` prop
- Add conditional steps based on relationship type (e.g., guardian consent for children)

---

## Health Basics Step (PD-706, PD-710, PD-711)

> **Full design rationale:** [`docs/architecture/pd-706-health-basics-design.md`](../../../docs/architecture/pd-706-health-basics-design.md)
> **Usability test plan:** [`docs/usability/pd-708-health-basics-test.md`](../../../docs/usability/pd-708-health-basics-test.md)

Step 3 of the Create Profile wizard. Mandate (from PD-706): *"Not full medical history yet. Just the starter health identity layer. Keep this step light and skippable."*

### Fields (all optional, zero validation)

| Field | Component | Type | Notes |
|---|---|---|---|
| Blood type | `<select>` | `string` | `BLOOD_TYPES` list + "Unknown" option. Empty string renders as "Select blood type…" |
| Allergies | `TagInput` (`@/components/ui/TagInput`) | `string[]` | Chip-based input. Enter / comma to add, ✕ or Backspace (empty) to remove |
| Ongoing conditions | `TagInput` (`@/components/ui/TagInput`) | `string[]` | Tag list since PD-711 (was `FormTextarea` / `string` under PD-706) |
| Current medications | `TagInput` (`@/components/ui/TagInput`) | `string[]` | Tag list since PD-711. Each tag is a free-form string (e.g. `"Metformin 500 mg twice daily"`); structured `{name, dose, frequency}` is a v2 concern — see ADR-2 |
| Primary care provider | 2 × `FormField` in a `<fieldset>` | `providerName`, `providerPhone` | Responsive 2-column grid (stacks on mobile). `autoComplete="tel"` on phone |
| Insurance / medical aid | 2 × `FormField` in a `<fieldset>` | `insuranceProvider`, `insuranceNumber` | Same fieldset pattern as provider |

### Single source of truth for copy: `HEALTH_STEP_COPY`

Every user-facing string in the Health step lives in a single `const` at the top of `CreateProfileWizard.tsx`:

```ts
const HEALTH_STEP_COPY = {
  step: { title, description },
  fields: {
    bloodType:   { label, helper, placeholderEmpty },
    allergies:   { label, helper, placeholder, removeAriaLabel, emptyHint },
    conditions:  { label, helper, placeholder, removeAriaLabel, emptyHint },  // PD-714
    medications: { label, helper, placeholder, removeAriaLabel, emptyHint },  // PD-714
    primaryProvider: { sectionLabel, sectionHelper, name: {…}, phone: {…} },
    insurance:       { sectionLabel, sectionHelper, provider: {…}, number: {…} },
  },
  trust: "…",
} as const;
```

Because all three tag fields share the same copy shape, `TagInput` consumes them uniformly — only the field key changes at the call site.

**Rule:** no hard-coded strings in the Health step's JSX. Copy changes happen in this constant; the rendered UI updates automatically. `WIZARD_STEPS[2].description` and `STEP_CONTENT[2]` also reference this constant, so the step nav chip and step header stay aligned.

### Tone rules (enforced by PD-710 review)

1. **Light, skippable** — no emergency framing (the emergency-pressure subtitle used in early drafts was removed).
2. **Warm, plain-language** — labels are deliberately non-clinical ("Allergies" not "Known Allergies"; "Ongoing conditions" not "Existing Conditions").
3. **Reinforce optionality at every level** — step subtitle, per-field helper text, the trust-message footer, and the nav chip all explicitly endorse skipping.

### Accessibility notes

- Every helper text has an `id` and is linked to its input via `aria-describedby`.
- All three `TagInput` chip strips have per-chip `aria-label`s built from their field-specific `removeAriaLabel` plus the tag value (`"Remove allergy: Penicillin"`, `"Remove condition: Asthma"`, `"Remove medication: Metformin 500 mg"`).
- Keyboard contract is identical across all three tag fields (Enter/comma to commit, Backspace-on-empty to remove last) — one mental model, three consumers.
- Clicking anywhere inside a tag strip focuses the input (no "aim for the text cursor" frustration).
- `<fieldset>` + `<legend>` used for Provider and Insurance sections so assistive tech announces them as grouped.

### Review step integration

Only non-empty values render as `SummaryRow`s. All three tag lists use `.length > 0` gating and `.join(", ")`:

```tsx
{formData.allergies.length   > 0 && <SummaryRow label="Allergies"    value={formData.allergies.join(", ")} />}
{formData.conditions.length  > 0 && <SummaryRow label="Conditions"   value={formData.conditions.join(", ")} />}
{formData.medications.length > 0 && <SummaryRow label="Medications"  value={formData.medications.join(", ")} />}
{(formData.providerName || formData.providerPhone) && (
  <SummaryRow label="Primary Provider" value={[…].filter(Boolean).join(" · ")} />
)}
{(formData.insuranceProvider || formData.insuranceNumber) && (
  <SummaryRow label="Insurance" value={[…].filter(Boolean).join(" · ")} />
)}
```

This keeps the Review step visually clean when the user legitimately skipped everything — PD-706's core acceptance criterion.

### Deliberately out of scope (per PD-706's "not full medical history yet")

- Structured allergy severity / reaction type
- Provider selection from a curated database or autocomplete
- Insurance provider / scheme code validation
- Document uploads (prescriptions, insurance cards) — handled by a separate ticket in the vault
- Emergency contact — different domain, already owned by another surface

---

## "Skip for Now" Footer Button (PD-806, PD-813, PD-816)

> **Full design rationale:** [`docs/architecture/pd-806-skip-for-now-design.md`](../../../docs/architecture/pd-806-skip-for-now-design.md)
> **Supersedes** the PD-706 ADR-5 decision *not* to ship a Skip button (the original "Continue means skip" microcopy-only approach was hard to discover).

The wizard footer renders an explicit **"Skip for now"** button on any step listed in `SKIPPABLE_STEP_INDICES`. Today, that's only **Step 3 (Health)**. Step 4 (Permissions) is *not* in the set — its toggles ship with safe defaults, so pressing Continue with no interaction is an act of acceptance, not a skip (see PD-806 ADR-2).

### Constants

```ts
const SKIPPABLE_STEP_INDICES: ReadonlySet<number> = new Set([2]); // Step 3 = Health

const WIZARD_SKIP_COPY = {
  buttonLabel: "Skip for now",
  buttonAriaLabel: "Skip this step — you can fill it in later",
  stepChipDescription: "Skip anytime", // also drives WIZARD_STEPS[2].description
} as const;
```

`WIZARD_SKIP_COPY` owns the **navigation-chrome** skip strings (footer button + step-nav chip). Step **content** copy that mentions skipping (Health step subtitle, Health step trust message) stays in `HEALTH_STEP_COPY` — different ownership, different review cadence (see PD-806 ADR-6).

### Render condition

```ts
const isSkippableStep =
  !isLastStep && SKIPPABLE_STEP_INDICES.has(currentStep);
```

The Skip button renders if and only if `isSkippableStep` is true. It's *conditionally rendered* (not just `hidden` / `display: none`), so it's absent from the accessibility tree on non-skippable steps.

### Click semantics

```ts
const handleSkip = useCallback(() => {
  setCurrentStep((s) => Math.min(s + 1, WIZARD_STEPS.length - 1));
}, []);
```

Skip:

- **Advances** to the next step.
- Does **not** run `getStepValidationErrors` or `revealStepErrors` — membership in `SKIPPABLE_STEP_INDICES` is the contract that says "this step has no gating concerns."
- Does **not** mutate `formData` — anything the user typed before clicking Skip is preserved if they navigate back.
- Does **not** track "which steps were skipped" anywhere. There is no `skippedSteps` state on the wizard. The Review step naturally shows skipped fields by **omission** (only filled fields render as `SummaryRow`s); the dashboard-side `IncompleteSetupBanner` (PD-624) handles any post-creation nudge. See PD-806 ADR-5 for why we don't add an in-wizard reminder.

### Visual hierarchy

| Footer slot | Variant | Action |
|---|---|---|
| Far left | `secondary` | Cancel (Step 1) / Back (Steps 2+) |
| Center-left | (text only) | "Step N of M" indicator |
| Center-right | `ghost` | **Skip for now** (only if `isSkippableStep`) |
| Far right | `primary` | Continue (or "Create Profile" on Review) |

Continue stays the primary CTA on every step — `ghost` variant on Skip preserves that hierarchy. Skip is grouped with Continue (forward-motion controls) rather than Back (back-motion control), matching natural left-to-right reading order.

### Adding a new skippable step

1. Add the step's index (0-based) to `SKIPPABLE_STEP_INDICES`.
2. Confirm the step has no required-field validation (otherwise the contract breaks).
3. Confirm Skip is the right semantic — if Continue with no interaction is already an act of *acceptance* (e.g. accepting toggle defaults), Skip is misleading there. See PD-806 ADR-2.

That's it — the footer derives the Skip button from the set; no other code changes are needed.

### Microcopy parity (5 surfaces)

| # | Surface | Source | Phrase |
|---|---|---|---|
| 1 | Step-nav chip (active Health step) | `WIZARD_SKIP_COPY.stepChipDescription` | `Skip anytime` |
| 2 | Step subtitle | `HEALTH_STEP_COPY.step.description` | `…You can skip this step entirely and fill it in later.` |
| 3 | Footer button label | `WIZARD_SKIP_COPY.buttonLabel` | `Skip for now` |
| 4 | Footer button `aria-label` | `WIZARD_SKIP_COPY.buttonAriaLabel` | `Skip this step — you can fill it in later` |
| 5 | Trust message footer | `HEALTH_STEP_COPY.fields.trust.message` | `Nothing here is required. Skip any field — or this whole step — and come back whenever it suits you.` |

All surfaces share the verb `skip`. Surfaces 2 & 4 share the canonical short recovery phrase **"fill it in later"**; surface 5 uses the warmer longer **"come back whenever it suits you"** — intentional emotional variation, documented in `WIZARD_SKIP_COPY`'s docblock so it's not "fixed" by accident.

---

## Profile Control Setup (PD-819, PD-821, PD-823)

The Control Setup section at the **top of Step 4** lets users declare *how this profile is managed* — a choice with four arcs-of-control: **you manage everything**, **you share care later**, **they take over one day**, or **hold it ready for release**. It replaces the binary Step-1 *"Will they manage their own health records?"* branch that shipped under PD-671.

**Deeper reading:** [`docs/architecture/pd-819-profile-control-design.md`](../../docs/architecture/pd-819-profile-control-design.md) — six ADRs covering the decision to unify onto Step 4, the rename from `managementPath` to `controlModel`, the default policy, and why the copy is declarative-only (no invite/handover flows shipped in v1).

### Type and state

```typescript
export type ControlModel =
  | "managed"            // You'll manage everything
  | "sharedLater"        // You'll share care later
  | "independentLater"   // They'll take the reins one day
  | "releaseReady";      // Hold it ready for them
```

State field on `CreateProfileData` is `controlModel: ControlModel | null`. It's `null` only before Step 1's relationship pick; every `RelationshipType` maps to a default via `DEFAULT_CONTROL_MODEL`, so once the user reaches Step 4 the selector already has a pre-selection.

### Constants

| Constant | Owns | Location |
|---|---|---|
| `CONTROL_STEP_COPY` | Section title/description, per-option `label` + `helper` + `confirmation` + `reviewLabel` + `iconHint`, and the trust message | Module scope, after `HEALTH_STEP_COPY` |
| `DEFAULT_CONTROL_MODEL` | Per-relationship default pre-fill. `Record<RelationshipType, ControlModel>` — compiler-enforced exhaustive | Module scope, after `CONTROL_STEP_COPY` |
| `CONTROL_MODEL_ICONS` | Lucide component per model (`ShieldCheck` / `Users` / `UserCheck` / `KeyRound`). Decoupled from the copy constant so icons and copy can evolve independently | Module scope, next to `DEFAULT_CONTROL_MODEL` |

### Default pre-fill policy

Only `child` deviates from `managed` — the PD-819 exemplar case (*"a teen on the path to independence"*) earns its own default. Everyone else starts at `managed` — safe-not-predictive (see ADR-3).

```typescript
const DEFAULT_CONTROL_MODEL: Record<RelationshipType, ControlModel> = {
  self:      "managed",
  child:     "independentLater",
  parent:    "managed",
  spouse:    "managed",
  dependent: "managed",
  other:     "managed",
};
```

Applied in the relationship-select handler on Step 1. Re-picking the same relationship preserves the current `controlModel` so a deliberate Step-4 change isn't overwritten.

### Render shape (Step 4 Control Setup section)

- `<section aria-labelledby="control-setup-heading">` with an `<h3>` reading `CONTROL_STEP_COPY.section.title`.
- `<div role="radiogroup" aria-labelledby="control-setup-heading">` containing **four `<button role="radio">`** cards, laid out `grid-cols-1 sm:grid-cols-2`.
- Each card: 36px icon badge (from `CONTROL_MODEL_ICONS`) + bold `label` + small muted `helper`. Selected state is `border-primary bg-primary/5 shadow-sm` with an animated checkmark badge — same visual language as the Step-1 relationship cards.
- Below the cards: `aria-live="polite"` italic confirmation line reading the selected option's `confirmation`, keyed through `AnimatePresence` so switches animate.
- Trust bar rendered via the shared `TrustMessage` component with `CONTROL_STEP_COPY.trust` as the text and the `Shield` icon.

The existing four **Permissions** toggles render in a second `<section aria-labelledby="permissions-heading">` below the Control Setup — one step, two sections, one Continue press if the user accepts both defaults (see ADR-4).

### Review step integration

```tsx
{formData.controlModel && (
  <SummaryRow
    label="Control model"
    value={CONTROL_STEP_COPY.options[formData.controlModel].reviewLabel}
  />
)}
```

`reviewLabel` is intentionally a separate field from `label` — the card label (`"You'll manage everything"`) reads as a choice the user is about to make; the review label (`"You manage this profile"`) reads as a declarative statement of the chosen state.

### Adding a new control model

1. Add the key to the `ControlModel` union type.
2. Add an entry to `CONTROL_STEP_COPY.options` with all five fields (`label`, `helper`, `confirmation`, `reviewLabel`, `iconHint`). The compiler will complain until you do.
3. Add the key to `CONTROL_MODEL_ICONS` with a lucide component.
4. Update `DEFAULT_CONTROL_MODEL` if any relationship should default to the new model.
5. Update the ADR's change log.

### Deliberately out of scope

- **Invite flow** for `sharedLater` — no backend account-linking yet. Copy is declarative (*"we'll keep it ready for you to add a co-caregiver whenever the moment's right"*), not transactional.
- **Handover / release flows** for `independentLater` / `releaseReady` — same reason.
- **Persistence** — no DB integration today; `controlModel` lives only in the open wizard's React state.
- **Cross-field warnings** (e.g. `self` + `independentLater` is semantically odd) — not a real user problem in v1.

See ADR-6 in the design doc for the full "declarative-only v1" rationale.

---

## Release Key Intro (PD-829, PD-831, PD-832, PD-833)

The Release Key intro is a **signature-concept info block** that appears inside Step 4's Control Setup section when, and only when, the user has selected the `releaseReady` control model (*"Hold it ready for them"*). It explains — in plain, reversible, declarative language — what a Release Key is, and what it isn't.

**Deeper reading:**
- [`docs/architecture/pd-829-release-key-intro-design.md`](../../docs/architecture/pd-829-release-key-intro-design.md) — six ADRs covering shape (inline block, not modal), trigger (`releaseReady`-only), point order (1:1 with PD-829 AC bullets), declarative-only v1 (no mechanism wired), icon-copy decoupling, and persistent-while-selected.
- [`docs/usability/pd-833-release-key-intro-copy.md`](../../docs/usability/pd-833-release-key-intro-copy.md) — the microcopy source of truth: every string, tone rules, anti-patterns, and the AC-coverage map that must not drift.

### Constants

| Constant | Owns | Location |
|---|---|---|
| `RELEASE_KEY_COPY` | Badge text, heading, one-sentence description, four reassurance points (`iconHint` + `label` + `body`), and the trust footer | Module scope, directly below `CONTROL_STEP_COPY` |
| `RELEASE_KEY_ICONS` | Lucide component per point (`AlarmClockOff` / `Compass` / `Link` / `Sprout`). Decoupled from the copy constant so icons and copy can evolve independently — same pattern as `CONTROL_MODEL_ICONS` | Module scope, directly below `CONTROL_MODEL_ICONS` |
| `ReleaseKeyIconHint` (derived type) | Union of the four `iconHint` literal strings in `RELEASE_KEY_COPY.points[].iconHint`, so `RELEASE_KEY_ICONS`'s keys stay compiler-checked against the copy constant | Emitted alongside `RELEASE_KEY_COPY` |

### Trigger rule

```tsx
{selectedControl === "releaseReady" && (
  <motion.section /* …the intro block… */ />
)}
```

Direct string equality — no set lookup, no helper. Grep-discoverable. The block is **conditionally rendered**, not `display: none` — when hidden, it's not in the DOM, not in the accessibility tree, not focusable.

### Render shape (inside `renderPermissionsStep`)

Inserted between the Control Setup confirmation line's closing `</AnimatePresence>` and the always-visible `CONTROL_STEP_COPY.trust` `TrustMessage`:

```
┌─ Control Setup section ────────────────────────┐
│   <h3>How will this profile be managed?</h3>   │
│   [description]                                │
│   [4-card radiogroup]                          │
│   [confirmation line]          ← italic, aria-live polite
│   ┌─ Release Key intro block (if releaseReady) ┐
│   │  [Badge: Release Key]                      │
│   │  <h4>What's a Release Key?</h4>            │
│   │  [description]                             │
│   │  [2×2 grid of 4 reassurance points]        │
│   │  [italic trust footer]                     │
│   └────────────────────────────────────────────┘
│   [CONTROL_STEP_COPY.trust bar]                │
└────────────────────────────────────────────────┘
```

Structural contract:

- `<motion.section role="region" aria-labelledby="release-key-intro-heading" aria-live="polite">` with AnimatePresence keyed `release-key-intro` — single motion entity, fade + 4px y-translate, 250ms, reduced-motion guarded.
- `<Badge variant="outline">` renders `RELEASE_KEY_COPY.badge` — `outline` is the variant the root README reserves for *"Release key, neutral status"*.
- `<h4 id="release-key-intro-heading">` carries the heading anchor.
- `<ul class="grid grid-cols-1 gap-sm sm:grid-cols-2">` holds four `<li>` cards, one per point. Each `<li>` has a 32px circular icon badge (`bg-primary/10 text-primary`, `aria-hidden`), a bold label, and a body paragraph.
- Trust footer is a plain `<p>` — italic, small, muted. It is **separate** from the Control Setup's global `TrustMessage` below: the intro's trust footer speaks to the Release Key; the Control Setup trust bar speaks to the whole control decision.

### Zero interactive elements

The block has **no focusable descendants** — no buttons, no links, no disclosure toggles. Tab flow is unchanged: Tab from the last control-model card lands on the first Permissions toggle, regardless of the intro block's visibility. This is a load-bearing decision (ADR-4 — declarative-only v1) and should not be relaxed without reopening PD-829's deferred-flows question.

### Dismissal model

**Implicit only** — there is no close (×) button and no Escape handler. To dismiss the block, the user picks a different control model on Step 4. Visibility is a pure function of `formData.controlModel`; no dismissal state is stored.

Rationale: ADR-6 — adding dismissal state would introduce a new *"have I already seen this?"* question at wizard scope. The block is small and the re-scroll cost is lower than the complexity of dismissal state.

### Review step

The Release Key intro does **not** surface anything on the Review step. The existing `Control model` `SummaryRow` (from PD-819 / PD-821) already shows `CONTROL_STEP_COPY.options.releaseReady.reviewLabel` — *"You manage now, ready to release later"* — which is the declarative statement of what was picked. The intro is for the choice moment; Review is for the choice outcome.

### Adding a new reassurance point

1. Add an entry to `RELEASE_KEY_COPY.points[]` with `iconHint` + `label` + `body` (body ≤ 35 words per the microcopy doc's tone rules).
2. Add the `iconHint` string as a key of `RELEASE_KEY_ICONS`, binding it to a lucide component imported at the top of the file. The derived `ReleaseKeyIconHint` type will force the compiler to fail if the keys don't match.
3. Update [`docs/usability/pd-833-release-key-intro-copy.md`](../../docs/usability/pd-833-release-key-intro-copy.md) §1 (AC-coverage map) and §6 (exact strings table).
4. Update the ADR's change log.

**Do not** add a fifth point without checking whether PD-829's "UI Should Communicate" list has grown. A fifth point breaks the grid (5 items doesn't tile cleanly in 2 columns) and creates orphaned structural drift against the AC.

### Swapping an icon

Replace the lucide import at the top of `CreateProfileWizard.tsx`, update the corresponding binding in `RELEASE_KEY_ICONS`, and update the `iconHint` string in `RELEASE_KEY_COPY` only if the displayed concept changes. Icon review is an explicitly-open deferred decision in the ADR — a visual designer may rebalance these.

### Editing copy

Any string in `RELEASE_KEY_COPY` can be edited inline, but re-read the tone rules in [`docs/usability/pd-833-release-key-intro-copy.md`](../../docs/usability/pd-833-release-key-intro-copy.md) §5 first. In particular:

- Do not hard-code ages ("when your child turns 18" — fails the "covers dependents too" test).
- Do not promise unbuilt flows (*"start your release"*, *"invite now"* — fails ADR-4).
- Do not reorder `points[]` without updating the AC-coverage map.
- Do not introduce a "Learn more" link (fails ADR-1's *"not overcomplicated"* framing).

### Deliberately out of scope

- **Release Key mechanism** — the actual flow that uses a Release Key is a future multi-ticket build (identity transfer, backend account-linking, notification ceremonies). The intro is the intro, not the flow.
- **Extending the trigger to `independentLater`** — deferred until post-ship research. Those users are asking *"when"*, not *"what"* — different copy job.
- **Dashboard-side Release Key reminders** — could extend `IncompleteSetupBanner` (PD-624) or land as a standalone surface when scoped.
- **"Don't show again" preference** — contradicts the implicit-dismiss model (ADR-6).
- **Docs page for deeper Release Key reading** — no product-docs surface exists; would violate *"not overcomplicated"* to create one for a single concept.

See the deferred-decisions table in the design doc for the full list with reasoning.

---

## Release Readiness Placeholder States (PD-835, PD-838, PD-839)

Four named **placeholder states** that label a profile's current release-readiness — `childManaged`, `futureReleaseEligible`, `adultTransferPossible`, `independentAlready`. The states are *derived* from `relationship + controlModel` (no new persisted field). v1 renders a single visible anchor surface on the Review-step profile card, alongside the existing `Protected` pill. The derivation primitive is exported so future surfaces (profile list, dashboard, detail page) can anchor to the same contract without re-opening this module.

**Deeper reading:**
- [`docs/architecture/pd-835-release-readiness-placeholder-design.md`](../../../docs/architecture/pd-835-release-readiness-placeholder-design.md) — six ADRs covering shape (derivation primitive vs stored field), predicate ordering, `null` as first-class result, declarative-only v1 extension, badge-variant reuse, and icon-copy decoupling.
- [`docs/usability/pd-838-release-readiness-placeholder-copy.md`](../../../docs/usability/pd-838-release-readiness-placeholder-copy.md) — the microcopy source of truth: every string, tone rules, anti-patterns, and the 24-cell exhaustiveness table that the future QA plan will mirror.

### Exported API

The four artefacts below are all `export`ed from `CreateProfileWizard.tsx` so future release-workflow tickets can anchor to them without surgery:

```typescript
export type ReleaseReadinessState =
  | "childManaged"
  | "futureReleaseEligible"
  | "adultTransferPossible"
  | "independentAlready";

export const RELEASE_READINESS_COPY;    // badge / summary / description / iconHint / badgeVariant per state + reserved `intro.*`
export const RELEASE_READINESS_ICONS;   // iconHint → lucide component map

export function getReleaseReadinessState(
  profile: Pick<CreateProfileData, "relationship" | "controlModel">,
): ReleaseReadinessState | null;
```

### Constants

| Constant | Owns | Location |
|---|---|---|
| `RELEASE_READINESS_COPY` | Per-state `badge` (short pill label), `summary` (compact `SummaryRow` value), `description` (long-form — reserved for future surfaces), `iconHint`, `badgeVariant`, optional `badgeDot`. Plus a reserved `intro.{label,helper}` block for future surfaces | Module scope, directly below `RELEASE_KEY_ICONS` |
| `RELEASE_READINESS_ICONS` | Lucide component per state (`Sprout` / `KeyRound` / `UserCheck` / `User`). All four were already imported by the module for prior tickets — zero new lucide pulls | Module scope, directly below `RELEASE_READINESS_COPY` |
| `ReleaseReadinessIconHint` (derived type) | Union of the four `iconHint` literal strings, so `RELEASE_READINESS_ICONS` keys stay compiler-checked against the copy constant | Emitted alongside `ReleaseReadinessState` |

### Predicate ordering (load-bearing)

```typescript
if (relationship === "self") return "independentAlready";
if (controlModel === "releaseReady") return "futureReleaseEligible";
if (controlModel === "independentLater" && relationship !== "child") {
  return "adultTransferPossible";
}
if (relationship === "child") return "childManaged";
return null;
```

First-match-wins cascade. Each rule is local; later rules don't run if earlier ones match. The order is deliberate — `self` wins over everything (you can't release your own profile), explicit `releaseReady` beats the child-fallback (so `child + releaseReady` reads as `futureReleaseEligible`, not `childManaged`), and `adultTransferPossible` is scoped to non-child adults so children with `independentLater` stay in `childManaged`.

**Reordering these rules is a drift event** — see [ADR-2 in the design doc](../../../docs/architecture/pd-835-release-readiness-placeholder-design.md). The 24-cell exhaustiveness table in [the microcopy doc §3](../../../docs/usability/pd-838-release-readiness-placeholder-copy.md) is the test-of-record.

### 24-cell render matrix (what the user sees on Review for every combination)

| Relationship \\ ControlModel | `managed` | `sharedLater` | `independentLater` | `releaseReady` |
|---|---|---|---|---|
| `self` | Self-managed | Self-managed | Self-managed | Self-managed |
| `child` | Child managed | Child managed | Child managed | Release Key set |
| `parent` | — | — | Handover planned | Release Key set |
| `spouse` | — | — | Handover planned | Release Key set |
| `dependent` | — | — | Handover planned | Release Key set |
| `other` | — | — | Handover planned | Release Key set |

`—` = `getReleaseReadinessState(…) === null`, so no release-readiness badge renders. The profile card still shows the pre-existing `Protected` pill; the release-readiness slot is just absent. That's **intentional** (ADR-3 — not every profile is in the release workflow).

### Render shape (inside `renderReviewStep`)

The profile-card header (already carrying the `Protected` pill from prior tickets) now hosts a status-pill cluster:

```tsx
<div className="ml-auto flex flex-wrap items-center justify-end gap-xs">
  <Badge variant="trust" className="text-[9px]" dot>Protected</Badge>
  {releaseReadinessCopy && (
    <Badge
      variant={releaseReadinessCopy.badgeVariant}
      className="text-[9px]"
      dot={releaseReadinessDot}
    >
      {releaseReadinessCopy.badge}
    </Badge>
  )}
</div>
```

Both pills share a right-aligned, wrapping flex container — narrow viewports stack them cleanly instead of overflowing. `Protected` renders unconditionally (unchanged behaviour from prior tickets); the release-readiness badge renders only when the helper returns non-null.

### Badge-variant mapping (all reuse existing root README reservations)

| State | `badgeVariant` | `dot` | Root README reservation satisfied |
|---|---|---|---|
| `childManaged` | `info` | — | *"Shared records, general info"* — and the README's own example shows `<Badge variant="info">Child</Badge>`. |
| `futureReleaseEligible` | `outline` | ✅ | *"Release key, neutral status"* — the exact reservation. `dot: true` mirrors the README's `<Badge variant="outline" dot>Key Active</Badge>` example. Visually pairs with the Release Key intro block on Step 4 (PD-829). |
| `adultTransferPossible` | `trust` | — | *"Linked insurance, security"* — broader trust/continuity theme; adult handover is a continuity story. |
| `independentAlready` | `secondary` | — | *"Adult profiles, primary tags"* — README example: `<Badge variant="secondary">Adult</Badge>`. |

**Zero new Badge variants introduced.** Every variant already has a documented reservation; contrast/tokens are inherited.

### Zero interactive elements

The release-readiness Badge is presentational only — no `onClick`, no `href`, no tooltip, no menu. Tab flow is unchanged: Tab through the profile card header lands on the Continue button just like before. This is a **load-bearing decision** (ADR-4 — declarative-only v1 extending PD-819 ADR-6 / PD-829 ADR-4) and should not be relaxed without reopening PD-835's deferred-mechanism question.

### Adding a new placeholder state

1. Add the key to the `ReleaseReadinessState` union type (it's derived from `keyof typeof RELEASE_READINESS_COPY.states`, so adding a state to the constant flows the type automatically).
2. Add an entry to `RELEASE_READINESS_COPY.states` with all five fields (`badge`, `summary`, `description`, `iconHint`, `badgeVariant`) plus optional `badgeDot`. The compiler will complain on the Review-step render and on `RELEASE_READINESS_ICONS` until you do.
3. Add the `iconHint` string as a key of `RELEASE_READINESS_ICONS`, binding it to a lucide component imported at the top of the file.
4. Update `getReleaseReadinessState()` — slot the new rule into the cascade at the right priority tier. **Do not append to the end if the rule should win over an existing state** — the order is load-bearing.
5. Regenerate the 24-cell exhaustiveness table in [`docs/usability/pd-838-release-readiness-placeholder-copy.md`](../../../docs/usability/pd-838-release-readiness-placeholder-copy.md) §3.
6. Update the ADR's change log and the "don't-re-litigate" table in the (forthcoming) PD-837 QA plan.

### Swapping an icon

Replace the lucide import at the top of `CreateProfileWizard.tsx` (if the component isn't already imported), update the binding in `RELEASE_READINESS_ICONS`, and update the `iconHint` string in `RELEASE_READINESS_COPY` only if the displayed concept changes. Icon review is an open deferred decision in the ADR — a visual designer may rebalance these for a future iconic surface.

### Editing copy

Any string in `RELEASE_READINESS_COPY` can be edited inline, but re-read the tone rules in [`docs/usability/pd-838-release-readiness-placeholder-copy.md`](../../../docs/usability/pd-838-release-readiness-placeholder-copy.md) §5 first. In particular:

- Do not hard-code ages (*"when your child turns 18"*) — fails the "covers dependents too" test.
- Do not promise unbuilt flows (*"tap to start release"*, *"handover available soon"*) — fails ADR-4.
- Do not introduce CTA verbs in the badge or summary — these are **status labels**, not instructions.
- Do not add a fifth state without walking through the ADR's deferred-decisions table first.
- Preserve the em-dashes (—) and curly apostrophes ('); the microcopy doc §6.4 character-level sanity-check lists the expected counts.

### Deliberately out of scope

- **Release mechanism** — the actual workflow the placeholders anchor to is a future multi-ticket build (identity transfer, notification ceremonies, backend account-linking). The placeholders are the vocabulary, not the flow.
- **Rendering the badge on `FamilyProfileCard` / `FamilyProfileListRow` / dashboard** — the helper is exported so a follow-up ticket can wire those in isolation. v1 is Review-step-only to keep blast radius small.
- **Rendering the icon inside the Badge in v1** — keeps the pill compact; `RELEASE_READINESS_ICONS` is exported for future surfaces that want a larger iconic treatment.
- **A fifth state for `sharedLater` / co-managed profiles** — currently covered by `null` (no badge). Revisit only if post-ship research shows a distinct label is wanted.
- **Persistence** — contradicts ADR-1. Revisit only if the release mechanism itself forces a persisted artefact.
- **A tooltip or `"Why this label?"` affordance** — contradicts ADR-4. The longer-form `description` copy is reserved for surfaces with room for it.

See the deferred-decisions table in the [design doc](../../../docs/architecture/pd-835-release-readiness-placeholder-design.md) for the full list with reasoning.

---

## Profile Review Screen (PD-841, PD-845, PD-843)

Step 5 of the Create Profile wizard — the *Looking good — let's review* step. Five named sections in AC order map 1:1 to the PD-841 acceptance bullets (relationship · personal details · health basics · management mode · future release mode). v1 ships the formalised section structure, the `REVIEW_STEP_COPY` single source of truth for every Review-step string, the file-local `<ReviewSection>` heading primitive, and a paired *Status* body row that echoes the PD-835 release-readiness Badge in plain language — so the same derived state is announced by both the header pill and the body section.

**Deeper reading:**
- [`docs/architecture/pd-841-profile-review-screen-design.md`](../../../docs/architecture/pd-841-profile-review-screen-design.md) — six ADRs covering audit-not-greenfield framing, five-section AC ordering, empty-state normalisation (`\u2014` and `Not provided` retired in favour of *Not added* / hide-the-row / *None*), sentence-case label rule, two-surface release-readiness echo, and the *Health basics* skipped-section policy.
- [`docs/usability/pd-845-profile-review-screen-copy.md`](../../../docs/usability/pd-845-profile-review-screen-copy.md) — the microcopy source of truth: every string, the AC-coverage map, tone rules, anti-patterns, the §6 exact-strings table, and the §7 polish-findings catalogue (mojibake middle-dot, Title-Case label drift, empty-state inconsistencies — all addressed in the same pass).

### Constants

| Constant | Owns | Location |
|---|---|---|
| `REVIEW_STEP_COPY` | Per-section `heading` (Identity / Personal details / Health basics / Control & access / Release readiness), the *Health basics* `skippedLine`, the *Release readiness* `helper` and `rowLabel`, every row label in `REVIEW_STEP_COPY.rows.*`, the empty-state strings (`notAdded`, `permissionsNone`), and the `providerJoin` / `insuranceJoin` separators (real interpunct U+00B7 — see below) | Module scope, directly below `getReleaseReadinessState` |

`REVIEW_STEP_COPY` is the single source of truth for every user-facing string on the Review step — section headings, row labels, empty-state vocabulary, and join separators all live here. Strings that originate elsewhere (the *Control model* row's value, the *Status* row's value, the release-readiness Badge label) are intentionally **not** mirrored here — they're imported from their owning constants (`CONTROL_STEP_COPY`, `RELEASE_READINESS_COPY`) so a copy edit in one place propagates everywhere.

### File-local primitive: `<ReviewSection>`

```tsx
function ReviewSection({
  heading,
  helper,
  children,
}: {
  heading: string;
  helper?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="flex flex-col gap-2xs">
      <h4 className="text-sm font-semibold text-foreground">{heading}</h4>
      {helper && (
        <p className="text-xs leading-relaxed text-foreground-secondary">
          {helper}
        </p>
      )}
      <div className="mt-2xs flex flex-col gap-xs">{children}</div>
    </section>
  );
}
```

**File-local on purpose** — not promoted to `@/components/ui` until a second consumer (a profile-detail page, an edit-from-detail flow, etc.) appears. See ADR-1 in the design doc for the audit-vs-greenfield framing.

### Render shape

```
┌─ Step 5 — Looking good — let's review ──────────────┐
│  Profile preview card                                │
│   ├─ avatar + name + relationship                    │
│   └─ status-pill cluster (right-aligned, wrapping)   │
│       ├─ <Badge variant="trust" dot>Protected</Badge>│
│       └─ <Badge variant="…" dot?>{readinessBadge}    │ ← only if state !== null
│         (PD-835 / PD-838 release-readiness badge)    │
│                                                      │
│  ── Identity ────────────────────────────────────    │
│  • Relationship              Mother                  │
│                                                      │
│  ── Personal details ────────────────────────────    │
│  • First name                Sophia                  │
│  • Last name                 Williams                │ ← or "Not added" if blank (ADR-3 Rule 2)
│  • Nickname                  Soph                    │ ← row hidden if blank (ADR-3 Rule 1)
│  • Date of birth             1962-04-12              │ ← or "Not added" if blank
│  • Gender                    Female                  │ ← row hidden if blank
│  • ID / Passport             6204120000080           │ ← row hidden if blank
│                                                      │
│  ── Health basics ───────────────────────────────    │
│  • Blood type                O+                      │ ← all rows individually hidden if blank
│  • Allergies                 Penicillin, Latex       │
│  • Conditions                Hypertension            │
│  • Medications               Metformin 500 mg        │
│  • Primary provider          Dr. Khoza · 011 555 …   │ ← real interpunct U+00B7
│  • Insurance                 Discovery · 1234567     │
│  ── OR (when nothing entered): ──────────────────    │
│  Skipped for now — you can add health details from   │ ← REVIEW_STEP_COPY.sections.health.skippedLine
│  the profile any time.                               │
│                                                      │
│  ── Control & access ────────────────────────────    │
│  • Control model             They take the reins …   │ ← from CONTROL_STEP_COPY.options[…].reviewLabel
│  • Permissions               View records, Share…    │ ← or "None" (ADR-3 Rule 3)
│  • Notes                     "Mom's prefer to fly … "│ ← row hidden if blank
│                                                      │
│  ── Release readiness ───────────────────────────    │ ← entire section hidden if state === null
│  What happens next if anything changes.              │ ← REVIEW_STEP_COPY.sections.release.helper
│  • Status                    Release Key set — …     │ ← from RELEASE_READINESS_COPY.states[…].summary
│                                                      │
│  ── TrustMessage footer ─────────────────────────    │
│  Once created, you'll be able to upload records, …   │
└──────────────────────────────────────────────────────┘
```

Structural contract:

- Every section is a real `<section>` with an `<h4>` heading. Drawer's `<h2>` → step's `<h3>` → section's `<h4>` — heading-jump nav works through Review.
- The section order in DOM = the AC order = the announce order. Don't visually reorder via CSS without re-ordering the DOM.
- *Health basics* always renders its heading; when every health field is empty, the rows are replaced by a single explanatory `<p>` (the skipped-state line). The `hasAnyHealth` derivation at the top of `renderReviewStep` gates this branch.
- *Release readiness* is the **only** section that suppresses entirely (heading + helper + row all absent) when its predicate returns `null`. See ADR-6 for the reasoning split.
- The status-pill cluster on the profile-card header is `flex flex-wrap items-center justify-end gap-xs` — narrow viewports stack `Protected` and the release-readiness pill cleanly without overflowing.

### Empty-state vocabulary (three rules only)

| Rule | When | Treatment | Source |
|---|---|---|---|
| **1** — Hide the row entirely | Optional + empty + absence is unremarkable | Row is absent from the DOM | `formData.x && <SummaryRow … />` guard |
| **2** — Show the row with `Not added` | Optional + empty + commonly supplied (Last name, Date of birth) | Value reads `Not added` (sentence case, no terminal period) | `REVIEW_STEP_COPY.emptyStates.notAdded` |
| **3** — Show the row with `None` | *None* is itself the answer (Permissions when no toggles are on) | Value reads `None` | `REVIEW_STEP_COPY.emptyStates.permissionsNone` |

**Banned strings on Review** (anti-drift): `\u2014` standing alone in a value slot, `Not provided`, `Empty`, `(empty)`, `null`, `--`. PD-844 owns the regression sweep that confirms zero occurrences in the rendered output.

### Two surfaces for *Release readiness* (one source of truth)

| Surface | Component | Content slot | Role |
|---|---|---|---|
| Header status-pill cluster | `<Badge variant={badgeVariant} dot={badgeDot}>` | `RELEASE_READINESS_COPY.states[state].badge` | Machine-readable anchor (PD-835 §2 / PD-838 §2). Compact, scannable. |
| Body *Release readiness* section → `Status` row | `<SummaryRow label="Status" value={…}>` | `RELEASE_READINESS_COPY.states[state].summary` | Human-readable echo. Plain-language sentence-fragment in the row value. |

Both render iff `getReleaseReadinessState(formData) !== null`. Both pull from adjacent fields of the same `RELEASE_READINESS_COPY.states[state]` object. They cannot disagree at runtime — see ADR-5.

### Adding a new row to an existing section

1. Add the row's label to `REVIEW_STEP_COPY.rows.*` (sentence case — see ADR-4).
2. Decide its empty-state rule (Rule 1, 2, or 3 — see the table above) and apply the matching JSX guard inside the section's `<ReviewSection>` block.
3. If the new row has a multi-part value (e.g. *Provider name + phone*), introduce a join separator in `REVIEW_STEP_COPY.separators.*` — use the real interpunct U+00B7 (` · `), not `Â·`.
4. Update PD-845's §6 exact-strings table.
5. Confirm the row is captured by PD-844's empty-state regression sweep.

### Adding a new section

1. Add the section's `heading` (and optional `helper` / `skippedLine`) to `REVIEW_STEP_COPY.sections.*` (sentence case unless a typographic exception applies — see ADR-4).
2. Add a new `<ReviewSection heading=… helper=…>…</ReviewSection>` block to `renderReviewStep` at the right AC priority. Sections render in DOM order = announce order.
3. Decide the section's empty-state behaviour (always-render-heading vs. suppress-entirely) per the ADR-6 rubric.
4. Update PD-845's §3 (section grouping) and PD-841's design doc ADR-2 (section list) and the change log.
5. Confirm PD-844's section-presence test covers the new section's expected viewport behaviour.

### Editing copy

Any string in `REVIEW_STEP_COPY` can be edited inline, but re-read the tone rules in [`docs/usability/pd-845-profile-review-screen-copy.md`](../../../docs/usability/pd-845-profile-review-screen-copy.md) §4 first. In particular:

- Use **sentence case** for row labels and section headings; *Control & access* keeps Title Case as a typographic exception because of the `&` (matches `WIZARD_STEPS[3].label`). See ADR-4 for the carve-out.
- Use the real interpunct U+00B7 (` · `) for join separators — never `Â·` (mojibake) and never `,` (reads as a list of two equal values, not a name + secondary identifier).
- Don't introduce CTAs or Edit affordances on Review. Back is the edit path. See ADR-1.
- Don't reuse `RELEASE_READINESS_COPY.intro.helper` for the *Release readiness* section sub-helper — that constant is reserved for future surfaces (per PD-838 §6.2).
- The *Health basics* skipped line is the **only** skip-vocabulary phrase on Review. Don't sprinkle *Skipped* on row values; that vocabulary is reserved for the section-level skip path.

### Deliberately out of scope

- **Per-row Edit affordance** — Back button is the v1 edit path. Adding inline Edit jumps requires revalidating in-progress `formData` on jump; non-trivial scope creep.
- **Save as draft / Continue later** — wizard does not persist mid-flight state; needs backend integration first.
- **Edit-from-detail diff view** — belongs to a future edit-from-profile flow, not the wizard Review.
- **Promoting `<ReviewSection>` to `@/components/ui`** — deferred until a second consumer appears.
- **Reconciling Step 2 form-field labels with Review's sentence case** — re-opens PD-677 / PD-682. Step 2's labels (`First Name`, `Last Name`, `Date of Birth`, `ID / Passport Number`) intentionally stay Title Case under their own ticket's contract; Review's labels (`First name`, `Last name`, `Date of birth`, `ID / Passport`) are the sentence-case set this ADR governs.
- **Avatar upload row on Review** — today's avatar slot is MVP-light (camera button is a no-op); when upload lands, Review will need a paired row.
- **A "what happens after I tap Create Profile?" modal** — the existing trust line already names the three things that happen next; a modal would add friction without clarity.
- **A second visible release-readiness surface beyond Review** (profile-list pill, dashboard card, detail-page banner) — PD-835 deferred these explicitly. The exported `getReleaseReadinessState()` lets a follow-up ticket wire any of them without re-opening this spec.

See the deferred-decisions table in the [design doc](../../../docs/architecture/pd-841-profile-review-screen-design.md) for the full list with reasoning.

---

## Success State (PD-846, PD-849, PD-850, PD-848)

The terminal surface of the Create Profile wizard — the post-submit confirmation that follows Step 5 (Review). It replaces the active step content (Step Progress + step body + footer navigation) with an acknowledgment view that names the just-created subject and offers three explicit next-step CTAs. v1 ships the file-local `<SuccessState>` component, the `SUCCESS_STATE_COPY` single source of truth, the `SubmittedProfileSnapshot` ferry type, the deferred-`resetWizard()` contract, and three CTAs wired to existing routes (no `Coming soon` placeholders).

**Deeper reading:**
- [`docs/architecture/pd-846-success-state-design.md`](../../../docs/architecture/pd-846-success-state-design.md) — six ADRs covering the greenfield framing (contrast with PD-841 ADR-1's audit-pass), the step-replacement surface decision (Option B over A/C/D/E/F), the one-message-three-CTAs contract (additive elements catalogued + rejected), the acknowledgment-not-celebration tone rule, the primary/secondary/tertiary CTA hierarchy, and the deferred-`resetWizard()` + wired-to-existing-routes functional-v1 contract.
- [`docs/usability/pd-849-success-state-copy.md`](../../../docs/usability/pd-849-success-state-copy.md) — the microcopy + surface-shape source of truth: every string, the AC-coverage map, the six surface-shape options table, tone rules, anti-patterns, the §10.1 12-step implementation outline that PD-850 followed verbatim, and the §10.2 six candidate ADRs that ratified into PD-848.

### Constants

| Constant | Owns | Location |
|---|---|---|
| `SUCCESS_STATE_COPY` | `heading(firstName)` (curried — name interpolation), `subline`, `ctas.goToProfile.label(firstName)` (curried), `ctas.uploadFirstRecord.label`, `ctas.createAnother.label`, `trustLine(firstName)` (curried) | Module scope, exported. Sits directly below `REVIEW_STEP_COPY` |

`SUCCESS_STATE_COPY` is the single source of truth for every user-facing string on the Success surface. The three name-interpolation slots (`heading`, `ctas.goToProfile.label`, `trustLine`) are functions of `firstName`, not template strings — this keeps the substitution explicit at the call site and makes locale-specific reordering trivial when i18n lands. The release-readiness Badge label/variant on the profile preview card are sourced from `RELEASE_READINESS_COPY` (not mirrored here) so a copy edit in one place propagates everywhere.

### Type and state

```typescript
type SubmittedProfileSnapshot = {
  profileId: string;          // crypto.randomUUID() until backend lands
  firstName: string;
  lastName: string;
  nickname: string;
  relationship: RelationshipType;
  releaseReadinessState: ReleaseReadinessState | null;
  submittedAt: number;        // Date.now()
};
```

State on the wizard component:

```typescript
const [submittedProfile, setSubmittedProfile] =
  useState<SubmittedProfileSnapshot | null>(null);
const successHeadingRef = useRef<HTMLHeadingElement | null>(null);
```

`submittedProfile` is the **single render gate** — when it's `null`, the wizard renders Step Progress + step body + footer navigation; when it's non-null, the wizard renders `<SuccessState>` instead. `successHeadingRef` is used by the focus-management `useEffect` to programmatically focus the success heading when the surface enters (so screen readers announce the acknowledgment first).

### Handler contract

| Handler | Trigger | What it does |
|---|---|---|
| `handleNext` (last-step branch) | User taps *Create Profile* on Step 5 (Review) | Runs the full-form validation sweep; calls `onComplete?.(formData)`; sets `submittedProfile` to a frozen snapshot. **Does NOT call `resetWizard()` or `onClose()`** — see ADR-6 in the design doc. |
| `handleClose` | Drawer Close (X), Escape, outside-click | Clears `submittedProfile`, calls `resetWizard()`, calls `onClose()`. Re-opening the wizard always starts fresh on Step 1. |
| `handleGoToProfile` | Primary CTA tap | `router.push(`/family-vault/${submittedProfile.profileId}`)`; calls `handleClose()`. |
| `handleUploadFirstRecord` | Secondary CTA tap | `router.push(`/uploads?profile=${submittedProfile.profileId}`)`; calls `handleClose()`. |
| `handleCreateAnother` | Tertiary CTA tap | Clears `submittedProfile` and calls `resetWizard()` (no `onClose()` — Drawer stays open, user lands back on Step 1). |

### Focus management

```typescript
useEffect(() => {
  if (submittedProfile) {
    successHeadingRef.current?.focus();
  }
}, [submittedProfile]);
```

The success heading is rendered with `tabIndex={-1}` so it can receive **programmatic focus** without being a Tab target. On entry, focus moves to the heading so screen readers announce the acknowledgment first; subsequent Tab presses skip the heading and walk through the three CTAs in DOM order. The body wrapping the heading + sub-line is an `aria-live="polite"` + `aria-atomic="true"` region — belt-and-braces fallback in case focus management has a hiccup under HMR or transition animations.

### Render shape

```
┌─ Drawer chrome (preserved) ────────────────────────────┐
│  <h2>Create Profile</h2>           [×]                  │ ← Drawer header stays
│ ┌─ Wizard body ─ submittedProfile === null ──────────┐ │
│ │  [Step Progress strip]            ← hidden if !null │ │
│ │  [Step content (Review when on Step 5)]             │ │
│ │  [Footer: Back · Step N of M · Skip · Continue]     │ │
│ └─────────────────────────────────────────────────────┘ │
│ ┌─ Wizard body ─ submittedProfile !== null ──────────┐ │
│ │                                                     │ │
│ │  ┌─ Profile preview card ──────────────────────┐    │ │
│ │  │  Avatar (initials or relationship icon)     │    │ │
│ │  │  <firstName> <lastName>                     │    │ │
│ │  │  Relationship label                         │    │ │
│ │  │  ┌─ Status-pill cluster (right-aligned) ─┐ │    │ │
│ │  │  │ <Badge variant="trust" dot>Protected   │ │    │ │
│ │  │  │ <Badge variant=…>{readinessBadge}      │ │    │ │ ← only if state !== null
│ │  │  └────────────────────────────────────────┘ │    │ │
│ │  └─────────────────────────────────────────────┘    │ │
│ │                                                     │ │
│ │  <h3 ref tabIndex={-1}>                             │ │ ← programmatically focused on entry
│ │   <firstName>'s profile is ready.                   │ │
│ │  </h3>                                              │ │
│ │  <p>Everything's saved. Here's where to go next.</p>│ │
│ │                                                     │ │
│ │  ┌─ Vertical CTA stack (full-width) ──────────┐    │ │
│ │  │ [Button variant=primary]    Go to <fn>'s …  │    │ │
│ │  │ [Button variant=secondary]  Upload first …  │    │ │
│ │  │ [Button variant=ghost]      Create another …│    │ │
│ │  └─────────────────────────────────────────────┘    │ │
│ │                                                     │ │
│ │  <TrustMessage icon=ShieldCheck color=trust>        │ │
│ │   <fn>'s profile lives in your Family Vault — …    │ │
│ │  </TrustMessage>                                    │ │
│ └─────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────┘
```

Structural contract:

- The conditional render is gated by a single ternary on `submittedProfile === null` at the wizard's main return. No scattered `{… && …}` checks; one well-defined boundary.
- Step Progress + step body + footer navigation are all hidden together when `submittedProfile !== null` (they live inside the same conditional branch). Hidden via DOM omission, not `display: none` — they're absent from the accessibility tree.
- The success body is wrapped in `<motion.div key="success">` so it picks up the existing wizard step-fade animation. Reduced motion is inherited from the existing `useReducedMotion()` hook — no new motion considerations.
- The Drawer chrome (header `<h2>Create Profile</h2>`, Close X) sits **above** the conditional, so it's always visible. Drawer Close (X) is the implicit fourth dismissal path.
- The profile preview card mirrors the same `Card` + avatar + name + relationship + status-pill cluster shape Review's profile-card uses on Step 5. PD-835's release-readiness Badge re-renders here when the predicate returns non-null (preserving PD-835 ADR-1's *single anchor surface* invariant on Success).
- The three CTAs are **full-width vertically stacked** (not side-by-side) for mobile-first responsiveness and 44×44px touch-target compliance. They render in the **body**, not the footer (the footer is empty when `submittedProfile !== null`).
- The closing `<TrustMessage>` matches every other wizard step's bottom-of-screen rhythm — same primitive, same `ShieldCheck` icon, same `trust` colour token.

### CTA hierarchy

| # | CTA | `<Button variant>` | Wired to | Priority rationale |
|---|---|---|---|---|
| **1** Primary | `Go to <firstName>'s profile` | `primary` | `/family-vault/[profileId]` | Natural-curiosity action; lightest commitment of the three; names the subject. |
| **2** Secondary | `Upload first record` | `secondary` | `/uploads?profile=<profileId>` | Product's value loop; bigger commitment than viewing — not primary. |
| **3** Tertiary | `Create another profile` | `ghost` | In-Drawer reset → Step 1 | Common for users with multiple family members; flow-restart, not flow-progression. |

All three render full-width vertically stacked. No icons (the variant hierarchy carries the priority — adding icons would either dilute the hierarchy or require choosing one button to receive an icon). See ADR-5 in the design doc for the full hierarchy rationale.

### Wired-to-existing-routes contract (no `Coming soon`)

All three CTAs lead to real routes that exist today:

- **Primary** → `/family-vault/[profileId]` — the existing per-profile page (`src/app/(protected)/family-vault/[profileId]/page.tsx`).
- **Secondary** → `/uploads?profile=<profileId>` — the existing uploads page (`src/app/(protected)/uploads/page.tsx`); the query param is forward-compatible (the page is not required to consume it in v1).
- **Tertiary** → no route change; in-Drawer `resetWizard()` lands the user back on Step 1.

The synthetic `profileId` is `crypto.randomUUID()` until the create-profile API exists; the destination page may render its empty state for the unknown ID in v1, which is the explicitly-deferred integration point. Backend integration is a one-line swap inside `handleNext`'s last-step branch when the API lands.

### Single-anchor release-readiness on Success (mirrors PD-835 ADR-1)

The profile preview card on Success carries the same status-pill cluster Review uses (PD-835 §2 / PD-838 §2): `<Badge variant="trust" dot>Protected</Badge>` always; `<Badge variant={badgeVariant} dot={badgeDot}>{badge}</Badge>` only when `submittedProfile.releaseReadinessState !== null`. The state was captured at submit-time as part of the `SubmittedProfileSnapshot` ferry, so it survives `formData` reset.

Unlike Review (which renders **two** surfaces — header Badge + body *Status* row per PD-841 ADR-5), Success renders **one** surface — the header Badge only. There is no body *Release readiness* section on Success. PD-841 ADR-5's two-surface echo is a Review-specific pattern; on Success, the AC's three-CTA contract takes precedence and a body row would dilute it. See ADR-3 in the design doc.

### Adding a new field to the snapshot

1. Add the field to the `SubmittedProfileSnapshot` type (e.g. `avatarUrl?: string` when avatar upload lands).
2. Populate it in `handleNext`'s last-step branch when `submittedProfile` is set.
3. Read it inside `<SuccessState>` where you need to render it.
4. The `useEffect` focus-management contract is unaffected — it only depends on the snapshot's presence/absence, not its shape.

### Adding a new CTA (rare; ADR-3 governs)

1. Confirm the new CTA satisfies the AC's three-CTA contract (or proves PD-846 needs an AC amendment). ADR-3 is the rubric.
2. If kept, add a string to `SUCCESS_STATE_COPY.ctas.*`, define a handler in the wizard, and add a `<Button>` to `<SuccessState>`.
3. Decide its variant priority — `primary` / `secondary` / `ghost` — per ADR-5's hierarchy. **Do not add a fourth `primary` button** — the visual hierarchy is the contract.
4. Update PD-849's §3 (CTA list) and ADR-5's hierarchy table.
5. Update the PD-847 cross-device test plan's section-presence sweep.

### Editing copy

Any string in `SUCCESS_STATE_COPY` can be edited inline, but re-read the tone rules in [`docs/usability/pd-849-success-state-copy.md`](../../../docs/usability/pd-849-success-state-copy.md) §5 first. In particular:

- **Acknowledgment, not celebration.** Banned: `Congratulations`, `Welcome`, `You did it`, `Yay`, `Awesome`, `Great job`, any vocabulary of triumph or arrival. See ADR-4 in the design doc.
- **Periods, not exclamation marks.** Every visible string ends with a period or no terminal punctuation. PD-833 §5 rule extends here unchanged.
- **No emojis.** The wizard is emoji-free end-to-end; Success is not the place to introduce them.
- **Possessive pattern.** Use `${firstName}\u2019s` (U+2019 RIGHT SINGLE QUOTATION MARK), not `${firstName}'s` (U+0027 APOSTROPHE). The straight apostrophe is mojibake-prone and reads as a typographic mismatch against the rest of the wizard's curly-quote vocabulary.
- **Em-dash spacing.** Use `\u2014` with surrounding spaces (` — `), not `--` or `-`. Same convention as `RELEASE_READINESS_COPY` and `REVIEW_STEP_COPY`.
- **Don't introduce a `Coming soon` string anywhere.** Banned by the wizard's declarative-only stance (PD-806 §6, PD-829 ADR-4, PD-835 ADR-4, PD-841 ADR-1) and explicitly by ADR-6 in the design doc.

### Deliberately out of scope

- **Real backend integration for the synthetic `profileId`** — deferred until the create-profile API lands. Replace `crypto.randomUUID()` with the API-issued ID in one line.
- **Per-profile destination state on `/uploads?profile=<profileId>`** — the uploads page doesn't have profile-scoping logic today; the query param is forward-compatible.
- **A "Continue setup later" / save-as-draft CTA** — wizard does not persist mid-flight state; PD-624 *Incomplete Profile Setup* empty state owns the resume flow.
- **Telemetry / analytics on CTA selection** — no telemetry infrastructure yet; the page-level `onComplete` callback is the integration point.
- **Celebratory animation** (confetti, pulse, glow) — conflicts with ADR-4's *acknowledgment-not-celebration* tone rule.
- **Countdown auto-dismiss** ("Returning to vault in 5…") — hostile to readers; bypasses the AC's *actionable* CTAs.
- **Sharing / referral CTAs** ("Invite a caregiver") — out of the create-profile epic; lives on the sharing epic.
- **A second visible release-readiness surface on Success** (parallel to Review's two-surface echo) — preserves PD-835 ADR-1's single-anchor invariant; AC's three-CTA contract takes precedence.
- **A printable / shareable receipt** — no print stylesheet for the wizard; no shareable confirmation link until backend lands.
- **Promoting `<SuccessState>` to `@/components/ui`** — deferred until a second consumer appears (e.g. an edit-from-detail flow's success surface).

See the deferred-decisions table in the [design doc](../../../docs/architecture/pd-846-success-state-design.md) for the full list with reasoning.

---

## Form Validation States (PD-686)

Validation is implemented natively in React state (no form library) to match the wizard's existing architecture. All logic lives in `CreateProfileWizard.tsx`.

### Architecture

```
getStepValidationErrors(step, data)     ← Per-step gate (switch on step index)
├── Step 0: relationship presence check (PD-823: managementPath half dropped)
├── Step 1: validateDetailsFields(data)  ← Field-level rules
│   ├── firstName   — required, min 2 chars, name format
│   ├── lastName    — name format (if provided)
│   ├── idNumber    — SA ID / passport format (if provided)
│   └── dateOfBirth — valid date, not future, not >150y ago (if provided)
└── Steps 2–4: {} (no validation — all fields optional or have defaults)
```

### Validation Rules

| Field | Rule | Error Message |
|-------|------|---------------|
| First name (empty) | Required | "A first name is needed to create the profile" |
| First name (short) | Min 2 chars | "First name should be at least 2 characters" |
| First name (format) | Unicode name pattern | "Names can only include letters, spaces, hyphens, or apostrophes" |
| Last name (format) | Same pattern, only if provided | Same message |
| ID (digits, ≠13) | SA ID must be 13 digits | "SA ID numbers are exactly 13 digits — for passports, include letters" |
| ID (13 digits, bad Luhn) | Luhn checksum + date check | "This doesn't look like a valid SA ID — double-check the number" |
| ID (special chars) | Alphanumeric only | "Only letters and numbers are allowed" |
| DOB (invalid) | Must parse to a real date | "Please enter a valid date" |
| DOB (future) | Cannot be after today | "Date of birth can't be in the future" |
| DOB (too old) | Cannot be >150 years ago | "Please check this date — it seems too far in the past" |

**Name pattern:** `/^[\p{Letter}\s'-]+$/u` — Unicode-aware, supports accented names (José, Müller), hyphens (Mary-Jane), and apostrophes (O'Brien).

**SA ID validation:** 13-digit check + YYMMDD date portion validity + Luhn checksum (`isValidSAIdChecksum`). Alphanumeric strings with letters are accepted as passport numbers without Luhn.

### UX Pattern: Touch-Then-Validate

Errors only appear after the user has interacted with a field:

1. **Initial state** — no errors visible, even if fields are empty
2. **On blur** — `markTouched(field)` records the field as interacted; if invalid, error appears
3. **On "Continue" click** — `revealStepErrors(step)` marks all invalid fields as touched, making all errors visible at once
4. **Real-time clearing** — errors are computed reactively from `formData`; fixing input clears the error immediately while typing
5. **On wizard reset** — `touched` state resets to `{}`

State: `touched: Record<string, boolean>` + `visibleErrors: Record<string, string>` (computed, not stored).

### Next-Step Gating

Three layers prevent the user from proceeding with broken input:

| Layer | Mechanism | Scope |
|-------|-----------|-------|
| **Button disable** | `canAdvance` disables Continue on Step 0 | Step 0 only (selection-based, no error messages needed) |
| **Validate-on-advance** | `handleNext` calls `getStepValidationErrors(currentStep)` | Any step — blocks and reveals errors |
| **Final sweep** | `handleNext` on review step loops all steps 0..N-1 | Catches regressions (e.g., user went back and broke a step) |

If the final sweep finds a broken step, it redirects the user to that step with all error fields revealed.

**Step indicator gating:** `handleStepClick` allows backward navigation freely but blocks forward clicks past any step with validation errors.

### Error Display

`FormField` accepts `error?: string` and `onBlur?: () => void`:

- **Visual:** `border-error/60` + `focus:ring-error/20` (red border/ring from design tokens)
- **Message:** `<p role="alert">` below the input, replaces hint text when present
- **ARIA:** `aria-invalid={true}` on the input, `aria-describedby` switches between `{id}-error` and `{id}-hint`

### Design Decisions

| Decision | Rationale |
|----------|-----------|
| Native React state over react-hook-form/zod | Wizard uses `useState` for form data — adding a form library would require a rewrite. Validation is scoped to ~4 fields on one step, not complex enough to justify library overhead. |
| Luhn checksum for SA ID | SA ID numbers have a well-defined format; catching typos at entry time prevents downstream provider-matching failures. |
| Unicode name pattern | South African population includes names with accented characters, hyphens (double-barrelled), and apostrophes. ASCII-only would reject valid names. |
| Touch-then-validate (not validate-on-mount) | Showing errors before the user has even started typing creates anxiety and feels punitive. Blur-based reveal is the industry standard for wizard forms. |
| No validation on Health/Permissions steps | All fields are optional with safe defaults. Gating optional steps would contradict the "skip what you don't know" design philosophy. |
| Final validation sweep on submit | Users can navigate back and break previously valid steps. The sweep catches this edge case without restricting free backward navigation. |

### Future Extension

- Add field-level validation for additional steps if they gain required fields
- Add async validation (e.g., ID number uniqueness check against API)
- Add cross-field validation (e.g., if DOB indicates a minor, auto-suggest "child" relationship)
- Migrate to `react-hook-form` + `zod` when the form grows beyond ~10 validated fields

---

## Profile Creation Trigger System (PD-640)

A shared action architecture that ensures profile creation can be triggered consistently from any surface.

### `useCreateProfileFlow` Hook — `src/hooks/use-create-profile-flow.ts`

```typescript
type CreateProfileSource =
  | "vault-header" | "empty-state" | "dashboard"
  | "vault-quick-action" | "incomplete-banner" | "fab";

interface UseCreateProfileFlowOptions {
  onTrigger?: (event: { source: CreateProfileSource; timestamp: number }) => void;
  onClose?: () => void;
  onComplete?: () => void;
}

const { openCreateProfileFlow, closeFlow, completeFlow, flowState, source, isOpen }
  = useCreateProfileFlow(options);
```

### Wired Entry Points

| Surface | Source | File |
|---------|--------|------|
| Vault header "Add Profile" CTA | `vault-header` | `family-vault/page.tsx` |
| Empty state "Add Your First Profile" CTA | `empty-state` | `family-vault/page.tsx` → `FamilyMemberGrid` → `FamilyVaultEmptyState` |
| Vault quick action card | `vault-quick-action` | `family-vault/page.tsx` → `FamilyVaultQuickActions` |
| Dashboard quick action card | `dashboard` | `dashboard/page.tsx` → `DashboardQuickActions` |
| FAB (future) | `fab` | `FloatingActionButton` shell ready |
| Incomplete banner (future) | `incomplete-banner` | Source type reserved |

### Future Integration

**Modal/Drawer:** The hook manages `flowState` (`idle` → `open` → `completing`). Wire `isOpen` to a modal's visibility prop.

**Route-based:** Replace `setFlowState("open")` with `router.push("/family-vault/new")`. Consumers don't change.

**Analytics:** The `onTrigger` callback receives source + timestamp. Plug in any analytics SDK.

**Permission checks:** Add guard logic inside `openCreateProfileFlow` before setting state.

### FloatingActionButton — `src/components/ui/FloatingActionButton.tsx`

```typescript
interface FloatingActionButtonProps {
  icon: LucideIcon;
  label: string;
  onClick?: () => void;
  position?: "bottom-right" | "bottom-center";
  visible?: boolean;
}
```

Spring-animated entrance/exit, `bottom-right` default position, `visible` prop for scroll-aware show/hide.

---

## Responsive Breakpoints

| Viewport | Width | Grid Behavior |
|----------|-------|---------------|
| XS | < 400px | All sections → 1 column |
| S | ≥ 400px | Summary/Actions → 2 columns |
| sm | ≥ 640px | Summary → 3 cols, Member Grid → 2 cols, Trust → 2 cols |
| lg | ≥ 1024px | Summary → 5 cols, Actions/Grid → 4 cols |

Page max-width: `max-w-7xl` (matches Dashboard).

---

## Accessibility

- Every `<section>` has an `aria-label`
- Profile cards and quick actions use `role="list"` / `role="listitem"`
- View toggle: `role="radiogroup"` with `role="radio"` + `aria-checked`
- All links have descriptive `aria-label` attributes
- Focus states: `focus-visible:outline-2 focus-visible:outline-primary`
- Decorative elements: `aria-hidden="true"`
- Reduced motion: `useReducedMotion` disables Framer Motion hover lifts; `motion-reduce:animate-none` disables CSS `animate-ping`
- Loading skeleton: `role="status"` with `aria-label`
- Locked profiles: `aria-disabled`, `tabIndex={-1}`

---

## Shared Dependencies

| Dependency | Source |
|------------|--------|
| `SummaryCard`, `SummaryMetric` | `@/components/ui/SummaryCard` |
| `ViewToggle`, `ViewOption` | `@/components/ui/ViewToggle` |
| `StepProgress`, `StepDefinition` | `@/components/ui/StepProgress` |
| `Drawer` | `@/components/ui/Drawer` |
| `Card`, `CardContent` | `@/components/ui/Card` |
| `Badge` | `@/components/ui/Badge` |
| `Button` | `@/components/ui/Button` |
| `ROUTES` | `@/config/routes` |
| `fadeInUp`, `stagger` | `@/lib/motion` |
| `Skeleton`, `CardSkeleton` | `@/components/ui/Skeleton`, `Skeletons` |
| `framer-motion` | External — `motion`, `useReducedMotion`, `AnimatePresence`, `LayoutGroup` |
| `lucide-react` | External — icons |

---

## Extension Points

| Future Feature | How to Extend |
|----------------|--------------|
| **Real API data** | Pass `metrics` to `FamilyVaultSummary`, `profiles` to `FamilyMemberGrid`; keep interfaces |
| **Add Member flow** | Wire "Add Family Member" quick action `href` to a create-member route/modal |
| **Grouped view** | Filter/group `FamilyProfile[]` by `group` field; render sub-sections with headers |
| **Search/filter** | Wire `onSearchChange` + `onFilterClick` on `FamilyVaultHeader`; filter profiles in page state |
| **Empty state** | Import `EmptyState` from `@/components/ui/EmptyState` when profile count is 0 |
| **Per-profile alerts** | Set `alerts` field on `FamilyProfile`; badge overlay renders automatically |
| **Avatar images** | Set `avatarUrl` on `FamilyProfile`; card auto-switches from initials to image |
| **Independence tags** | Set `independenceStatus` on `FamilyProfile`; badge renders conditionally |
| **Custom quick actions** | Extend `DEFAULT_ACTIONS` / `LOCKED_ACTIONS` arrays or make them props |
| **Card in other contexts** | Import `FamilyProfileCard` standalone — fully self-contained, no grid dependency |
| **New variant conditions** | Add optional boolean fields to `FamilyProfile`; derive rendering in each zone |
| **Unlock flow** | Handle `onQuickAction("request-access", id)` to trigger unlock modal/API |
| **Profile completion wizard** | Navigate from "Complete Setup" CTA to a setup wizard using the profile ID |
| **Additional view modes** | Add new `ViewMode` union members + `ViewOption` entries + render branch in grid |
| **Saved view preference** | Persist `viewMode` to `localStorage` or user-preferences API; zero component changes |
| **Richer list view** | Enhance `FamilyProfileListRow` with expandable details, inline stats, or sub-rows |
