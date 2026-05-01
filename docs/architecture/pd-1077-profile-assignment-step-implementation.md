# PD-1077 — Profile Assignment Step Implementation

## Scope

PD-1076 upgrades Step 1 of the guided upload flow so users can clearly assign a document to a Family Vault profile before selecting files, category, metadata, and review details.

The goal is to make profile assignment visible, reversible, and hard to miss.

## Files

- `src/components/uploads/steps/UploadProfileStep.tsx`
  - Renders the Family Vault profile quick-select cards.
  - Owns profile selector accessibility behavior.
  - Exports the upload profile options used by the drawer.
- `src/components/uploads/UploadRecordDrawer.tsx`
  - Owns selected profile state for the drawer session.
  - Initializes selection from the existing upload URL/profile context.
  - Passes selected profile context into Step 1 and review.
- `src/components/uploads/steps/UploadReviewStep.tsx`
  - Highlights the final upload destination during review.
- `src/lib/api/_mocks/family-profile-fixtures.ts`
  - Provides the current seeded Family Vault profile list.
- `src/lib/mappers/family-profile.ts`
  - Converts seeded DTOs into the UI profile model.

## Data Source

The profile assignment step currently uses the seeded Family Vault profile list:

- `SEEDED_FAMILY_PROFILES_DTO`
- `toFamilyProfile`

Locked profiles are filtered out of the quick-select list so users do not assign records to unavailable vault entries.

This keeps the upload drawer aligned with the Family Vault demo data until the upload flow receives a profile-list API boundary of its own.

## UI Design

Step 1 now renders selectable profile cards instead of only showing a passive context card.

Each card includes:

- avatar image
- profile name
- relationship
- guardian context when available
- record count
- selected-state checkmark

The selected destination is repeated in a prominent confirmation panel below the cards.

## General Intake

General intake remains available when no profile is selected.

Users can also switch an already selected profile back to general intake with the `Use general intake` action. This keeps the flow reversible while making profile assignment the preferred path.

## Drawer State

`UploadRecordDrawer` owns `selectedProfileId` for each upload session.

When the drawer opens, it initializes selected profile state from:

- `profileId`
- `profileName`
- otherwise `null` for general intake

The selected profile is passed into:

- `UploadProfileStep`
- `UploadReviewStep`

The review step displays the selected destination as a highlighted upload destination panel.

## Accessibility

The selector uses radio semantics:

- parent: `role="radiogroup"`
- cards: `role="radio"`
- selected state: `aria-checked`
- option descriptions: `aria-describedby`

Keyboard behavior:

- only the selected profile card, or the first card when none is selected, is tabbable
- arrow keys move and select the previous/next profile
- `Home` selects the first profile
- `End` selects the last profile

The group includes visible helper text explaining keyboard usage.

## Responsive Behavior

The quick-select grid is responsive:

- mobile: single column
- `sm`: two columns
- `lg`: three columns

The selected destination panel stacks on small screens and aligns summary/actions horizontally on wider screens.

## Verification

Checks performed:

- `npm run typecheck`
- targeted Prettier checks
- Cursor lints for touched upload files
- live dev-server request to `/uploads` returned HTTP 200

Manual QA still recommended:

- click profile selection across all cards
- switch selected profile back to general intake
- keyboard navigation with Tab, arrow keys, Home, and End
- mobile/narrow drawer layout
- screen reader check for radiogroup/radio labels and descriptions
