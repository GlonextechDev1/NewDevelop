---
name: Nexus Clinical Identity
colors:
  surface: '#f5fafc'
  surface-dim: '#d6dbdd'
  surface-bright: '#f5fafc'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#eff4f6'
  surface-container: '#eaeff1'
  surface-container-high: '#e4e9eb'
  surface-container-highest: '#dee3e5'
  on-surface: '#171c1e'
  on-surface-variant: '#3f4948'
  inverse-surface: '#2c3133'
  inverse-on-surface: '#ecf2f4'
  outline: '#6f7979'
  outline-variant: '#bec9c8'
  surface-tint: '#0b6969'
  primary: '#004b4b'
  on-primary: '#ffffff'
  primary-container: '#006565'
  on-primary-container: '#92dfdf'
  inverse-primary: '#87d4d3'
  secondary: '#006972'
  on-secondary: '#ffffff'
  secondary-container: '#9eecf6'
  on-secondary-container: '#0c6d76'
  tertiary: '#3f4446'
  on-tertiary: '#ffffff'
  tertiary-container: '#565b5e'
  on-tertiary-container: '#ced3d6'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#a3f0ef'
  primary-fixed-dim: '#87d4d3'
  on-primary-fixed: '#002020'
  on-primary-fixed-variant: '#004f4f'
  secondary-fixed: '#a1eff9'
  secondary-fixed-dim: '#85d3dd'
  on-secondary-fixed: '#001f23'
  on-secondary-fixed-variant: '#004f56'
  tertiary-fixed: '#dfe3e6'
  tertiary-fixed-dim: '#c3c7ca'
  on-tertiary-fixed: '#171c1f'
  on-tertiary-fixed-variant: '#42474a'
  background: '#f5fafc'
  on-background: '#171c1e'
  surface-variant: '#dee3e5'
typography:
  display-xl:
    fontFamily: Manrope
    fontSize: 3rem
    fontWeight: '800'
    lineHeight: '1.1'
    letterSpacing: -0.025em
  headline-md:
    fontFamily: Manrope
    fontSize: 1.125rem
    fontWeight: '700'
    lineHeight: '1.5'
  body-md:
    fontFamily: Manrope
    fontSize: 0.875rem
    fontWeight: '400'
    lineHeight: '1.5'
  label-caps:
    fontFamily: Inter
    fontSize: 10px
    fontWeight: '700'
    lineHeight: '1'
    letterSpacing: 0.1em
  tag-status:
    fontFamily: Inter
    fontSize: 11px
    fontWeight: '700'
    lineHeight: '1'
    letterSpacing: 0.05em
rounded:
  sm: 0.5rem
  DEFAULT: 1rem
  md: 1.5rem
  lg: 2rem
  xl: 3rem
  full: 9999px
spacing:
  container-max: 1536px
  gutter: 1.5rem
  margin-page: 1.5rem
  section-gap: 3rem
  element-gap: 1rem
---

## Brand & Style
The Nexus brand represents a fusion of high-stakes healthcare security and personal digital identity. The visual style is **Corporate Modern** with strong **Glassmorphism** influences, creating an aesthetic of "Clinical Futurism." 

The design evokes a sense of sterile precision, absolute privacy, and elite status. It uses a light-mode foundation with translucent layers and "ghost" borders to suggest weightlessness and digital sophistication. The target audience is high-tier medical users who demand both aesthetic refinement and structural clarity. Key emotional responses should be trust, security, and effortless control over complex biometric data.

## Colors
The palette is rooted in "Medical Teal" and "Slate Blue" tones. The primary color is a deep teal (#006565) used for core actions and brand identity. A secondary, slightly brighter teal (#006972) is used for supplementary biometric indicators.

The system relies heavily on neutral surfaces (#f5fafc) to maintain a clean, clinical feel. Semantic coloring is used sparingly: deep reds for critical health data (like Blood Group) and vibrant teal for "verified" status indicators. High-contrast text (#171c1e) ensures readability against the soft, translucent backgrounds.

## Typography
The system uses **Manrope** as the primary typeface for its modern, geometric yet approachable character, perfect for high-tech health platforms. **Inter** is utilized for functional labels and tags to maximize legibility at very small scales.

Hierarchies are established through extreme weight variations (ExtraBold for names vs. Medium for body) and wide-tracked uppercase labels for secondary metadata. The "ID" system uses a monospaced font for technical identifiers to imply data accuracy.

## Layout & Spacing
The layout follows a **Fixed Grid** model with a 12-column Bento-style structure for content organization. It prioritizes information density without crowding through the use of significant white space between sections (48px/3rem). 

The grid is responsive, collapsing from a complex multi-column arrangement on desktop to a single-stack layout on mobile. Internal padding for cards is generous (32px) to reinforce the premium, "unhurried" feel of the interface.

## Elevation & Depth
Depth is communicated through **Glassmorphism** and **Tonal Layering** rather than traditional heavy shadows.

1.  **Base Layer:** The solid `#f5fafc` background.
2.  **Glass Panels:** Semi-transparent white (`rgba(255, 255, 255, 0.7)`) with a high backdrop-blur (24px).
3.  **Ghost Borders:** 0.5px subtle outlines (`rgba(189, 201, 200, 0.2)`) define element boundaries without visual clutter.
4.  **Soft Shadows:** Used exclusively for high-priority interactive elements (like the primary CTA button or the bottom navigation) to lift them slightly off the glass plane.

## Shapes
The shape language is defined by **High Roundedness**. Standard containers use 1rem (16px) corners, while prominent sections like the Bento grid panels utilize 1.5rem (24px). Buttons and high-status tags (like the "Guardian Tier") are pill-shaped or use 1rem corners to appear inviting and soft. The user profile image and status icons are strictly circular to contrast against the rectangular grid.

## Components
-   **Buttons:** Primary buttons use a gradient fill (Primary to Primary-Container) with a 1.02x scale hover effect. Secondary buttons are text-only with an underline hover.
-   **Cards (Glass Panels):** Must include `backdrop-blur-24px`, a 0.5px ghost border, and 32px internal padding.
-   **Status Chips:** Tiny, uppercase Inter font, 4px roundedness, and a light background tint based on the color role (Teal for success, Slate for info).
-   **Input/Info Rows:** Use a "Hover-to-Reveal" pattern where an edit icon and a bottom border appear on hover, keeping the default state extremely clean.
-   **Biometric Indicators:** Circular progress SVGs with thick stroke widths and rounded caps to visualize integrity scores.
-   **Bottom Navigation:** Highly rounded (32px top corners), using backdrop blur and a floating active state indicator for mobile users.