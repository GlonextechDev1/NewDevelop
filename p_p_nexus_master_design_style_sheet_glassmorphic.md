# P-P NEXUS: Design System & Style Sheet
## Futuristic Glassmorphic Clinical Warmth

This document defines the master visual language, component logic, and design tokens for the P-P NEXUS ecosystem. It is designed to ensure consistency across all digital surfaces while maintaining a premium, high-trust, and medically credible aesthetic.

---

## 1. Core Visual Philosophy
**The "Nexus Ethereal" Aesthetic**
P-P NEXUS is a fusion of medical precision and futuristic transparency. It avoids "hospital cold" in favor of "clinical warmth."

- **Emotional Goal:** Trust, Clarity, Control, Progress, Utility.
- **Visual Goal:** "The Apple of personal health records."
- **Key Principles:** Glass slices, deep background blur, glowing edge shadows, and breathable "alien flow" layouts.

---

## 2. Color Palette

### 2.1 Primary Brand Tones
Used for navigation, primary actions, and brand emphasis.
- **Clinical Cyan:** `#00B4D8` (Action, Highlights)
- **Deep Nexus Teal:** `#006565` (Trust, Structure)
- **Frost White:** `#F5FAFC` (Workspace Surfaces)
- **Warm Slate:** `#334155` (Secondary Text, Depth)

### 2.2 Functional Accents
Used to communicate status and category with clinical precision.
- **Success Mint:** `#10B981` (Approved, Active, Covered)
- **Warning Amber:** `#F59E0B` (Pending, Expiring, Review Needed)
- **Alert Coral:** `#EF4444` (Denied, Urgent, Security Alert)
- **AI Lavender:** `#8B5CF6` (Smart Insights, Analytics)

---

## 3. Typography
**Primary Font Family:** `Manrope` (Display/Headings) / `Inter` (Body/UI)
**Fallback:** System Sans-Serif

### Hierarchy
- **Display XL:** 42px / 1.2 Line Height (Major Onboarding, Hero Stats)
- **Heading 1:** 28px / 1.3 Line Height (Screen Titles)
- **Heading 2:** 24px / 1.4 Line Height (Section Headers)
- **Body L:** 16px / 1.6 Line Height (Primary Content)
- **Caption:** 12px / 1.5 Line Height (Metadata, Timestamps)

---

## 4. Glassmorphic Surface Rules
Glassmorphism is used for **Information Architecture**, not just decoration.

### 4.1 The "Nexus Glass" Token
- **Background:** `rgba(255, 255, 255, 0.12)` or `rgba(0, 101, 101, 0.05)`
- **Backdrop Blur:** `24px` to `40px`
- **Border:** `1px solid rgba(255, 255, 255, 0.18)` (Frosted Edge)
- **Shadow:** `0 20px 50px rgba(0, 0, 0, 0.1)` with a soft teal ambient tint.
- **Corner Radius:**
    - **Large Panels:** `28px` to `32px`
    - **Standard Cards:** `24px`
    - **Interactive Elements:** `16px`

---

## 5. Component Specifications

### 5.1 Primary Buttons
- **Style:** Teal-to-Cyan Gradient
- **Shape:** Full Pill or 18px rounded
- **Interaction:** Soft glow on hover, 0.98x scale on click.

### 5.2 Input Fields
- **Style:** Ghost glass with subtle 1px border.
- **Focus State:** 2px Teal outer glow.
- **Microcopy:** Labels always sentence case, muted slate.

### 5.3 Data Tables (Clinical Ledgers)
- **Density:** Slim-liner (32px-40px row height).
- **Style:** Semi-solid background for legibility with glass header.
- **Controls:** Integrated search, multi-select, and 'Maximize to Fullscreen' icon.

### 5.4 The "Health Spine" (Timeline)
- **Style:** Vertical fine-line with glowing nodes.
- **Nodes:** Color-coded by event category (Visit, Lab, Medication).

---

## 6. Layout & Spacing
- **Rule:** Default to depth over density.
- **Desktop Grid:** 12-column, 48px margin, 20px gutter.
- **Mobile Grid:** 4-column, 20px margin, 12px gutter.
- **Whitespace:** High use of negative space to reduce patient anxiety.

---

## 7. Iconography
- **Style:** Thin-line, rounded, elegant.
- **Stroke Weight:** 1.5pt to 2pt.
- **Context:** Icons must be clinical but friendly (e.g., a "rounded" stethoscope, a "clean" shield).

---
*Document Version: 2.1 (Production Ready)*
*Governed by: P-P NEXUS Design Core*