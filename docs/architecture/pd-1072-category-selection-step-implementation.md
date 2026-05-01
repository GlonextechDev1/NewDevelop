# PD-1072 — Category Selection Step Implementation

## Scope

PD-1070 upgrades Step 3 of the guided upload flow from a plain category dropdown to a medical-specific visual category selector.

The goal is to help users classify uploaded documents intuitively before entering provider/date metadata.

## Files

- `src/components/uploads/uploads-copy.ts`
  - Owns the `UploadCategory` union.
  - Owns `CATEGORY_OPTIONS`, including labels, descriptions, icons, and visual tones.
- `src/components/uploads/steps/UploadCategorizeStep.tsx`
  - Renders the visual category card grid.
  - Owns category selection interaction and keyboard behavior.
- `src/components/uploads/UploadRecordDrawer.tsx`
  - Mounts the category step as Step 3.
  - Carries selected category into metadata, review, and completion.
- `src/components/uploads/UploadsWorkspace.tsx`
  - Receives selected category from upload completion and displays it in document details.
- `src/components/uploads/overview/UploadsSidebar.tsx`
  - Builds category summaries from `CATEGORY_OPTIONS`.

## Category Model

The category model now covers the PD-1070 medical categories:

- Consultation Notes
- Prescription
- Lab Results
- Imaging / Radiology
- Admission / Discharge
- Procedure / Surgery
- Immunization
- Referral Letter
- Insurance / Claim Document
- Invoice / Billing
- Medical Aid Authorization
- General Medical Record

Each category option includes:

- `value`
- `label`
- `description`
- `icon`
- `tone`

This keeps display, tone, and behavior close to the category definition.

## UI Design

`UploadCategorizeStep` renders cards instead of a dropdown-only control.

Each card includes:

- icon tile
- medical-specific label
- short description
- selected-state checkmark
- selected border/background treatment

The selected card is also summarized below the grid so selection is not color-only.

## Flow Integration

The drawer owns `category` state and passes it into Step 3.

The selected category flows to:

- metadata step context
- review step summary
- `onComplete(files, details)`
- Uploads page document details panel

Default category behavior:

- general/default upload: `consultation-notes`
- provider response: `consultation-notes`
- family member context: `clinical-note` (displayed as General Medical Record)
- suggested immunization action: `immunization`

## Accessibility

The selector uses radio semantics:

- parent: `role="radiogroup"`
- cards: `role="radio"`
- selected state: `aria-checked`
- card descriptions: `aria-describedby`

Keyboard behavior:

- only the selected card is tabbable
- arrow keys move and select the previous/next category
- `Home` selects the first category
- `End` selects the last category

Icons are decorative and hidden from assistive technology.

## Responsive Behavior

The grid is responsive:

- mobile: single column
- `sm`: two columns
- `lg`: three columns

The category grid is height-bounded inside the upload drawer with internal scroll to prevent the long category list from pushing drawer controls off-screen.

## Verification

Checks performed:

- `npm run typecheck`
- targeted Prettier checks for changed upload files
- Cursor lints for changed upload files
- code check confirming expanded category labels exist

Manual QA still recommended:

- click selection across all cards
- arrow-key selection in the drawer
- mobile/narrow drawer layout
- screen reader check for radiogroup/radio labels and descriptions
