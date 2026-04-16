# Family Vault — Main Route Screen

> **Route:** `/family-vault`
> **Jira:** PD-574, PD-583, PD-590, PD-596, PD-602, PD-610, PD-617, PD-624, PD-640, PD-647, PD-654, PD-661, PD-666, PD-671, PD-677, PD-682, PD-686 and subtasks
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

**Validation:** "Continue" button disabled until a relationship is selected AND management path is resolved (`formData.relationship !== null && formData.managementPath !== null`). For self/child/dependent, `managementPath` is auto-derived on selection. For parent/spouse/other, the user must answer the branching question (see PD-671 section below).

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

### Record Management Branching Placeholder (PD-671)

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
type ManagementPath = "independent" | "managed" | "auto-managed";
type Gender = "male" | "female" | "other" | "prefer-not-to-say" | "";

interface CreateProfileData {
  relationship: RelationshipType | null;
  managementPath: ManagementPath | null;
  firstName: string;
  lastName: string;
  nickname: string;
  dateOfBirth: string;
  gender: Gender;
  idNumber: string;
  notes: string;
  bloodType: string;
  allergies: string;
  conditions: string;
  medications: string;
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
| 1 | Who is this profile for? | Relationship selection (6 visual cards — see PD-661 section above) | Relationship + management path | Button disabled until both selected | — |
| 2 | A few personal details | First name, last name, nickname, DOB, gender, ID/passport, notes (see PD-677 section) | First name | Name format, SA ID checksum, DOB range (see Validation section) | Encrypted, skip what you don't have |
| 3 | Health basics | Blood type, allergies, conditions, medications | None (all optional) | Pass-through (no required fields) | Skip what you don't know |
| 4 | Permissions & control | 4 toggle switches (view, share, emergency, notify) | None (defaults provided) | Pass-through (toggles have defaults) | Always in control |
| 5 | Looking good — let's review | Profile preview card + all-fields summary | Confirm | Full sweep — validates all steps before submit | Upload & share next steps |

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
- `FormTextarea` — labeled textarea with optional "(optional)" suffix
- `PermissionToggle` — label + description + CSS-only toggle switch with `peer-checked:` + focus styles
- `TrustMessage` — icon + text reassurance bar (trust or primary color variants)
- `SummaryRow` — label/value row for the review step

**Future extension:**
- Wire `onComplete` to API endpoint
- Support editing existing profiles via pre-populated `initialData` prop
- Add conditional steps based on relationship type (e.g., guardian consent for children)

---

## Form Validation States (PD-686)

Validation is implemented natively in React state (no form library) to match the wizard's existing architecture. All logic lives in `CreateProfileWizard.tsx`.

### Architecture

```
getStepValidationErrors(step, data)     ← Per-step gate (switch on step index)
├── Step 0: relationship + managementPath presence check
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
