---
name: Overland Elite
colors:
  surface: '#131313'
  surface-dim: '#131313'
  surface-bright: '#393939'
  surface-container-lowest: '#0e0e0e'
  surface-container-low: '#1b1b1b'
  surface-container: '#1f1f1f'
  surface-container-high: '#2a2a2a'
  surface-container-highest: '#353535'
  on-surface: '#e2e2e2'
  on-surface-variant: '#e9bcb6'
  inverse-surface: '#e2e2e2'
  inverse-on-surface: '#303030'
  outline: '#af8782'
  outline-variant: '#5e3f3b'
  surface-tint: '#ffb4aa'
  primary: '#ffb4aa'
  on-primary: '#690003'
  primary-container: '#e30613'
  on-primary-container: '#fff5f3'
  inverse-primary: '#c0000c'
  secondary: '#c6c6c7'
  on-secondary: '#2f3131'
  secondary-container: '#454747'
  on-secondary-container: '#b4b5b5'
  tertiary: '#c8c6c5'
  on-tertiary: '#313030'
  tertiary-container: '#727171'
  on-tertiary-container: '#faf6f6'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#ffdad5'
  primary-fixed-dim: '#ffb4aa'
  on-primary-fixed: '#410001'
  on-primary-fixed-variant: '#930007'
  secondary-fixed: '#e2e2e2'
  secondary-fixed-dim: '#c6c6c7'
  on-secondary-fixed: '#1a1c1c'
  on-secondary-fixed-variant: '#454747'
  tertiary-fixed: '#e5e2e1'
  tertiary-fixed-dim: '#c8c6c5'
  on-tertiary-fixed: '#1c1b1b'
  on-tertiary-fixed-variant: '#474746'
  background: '#131313'
  on-background: '#e2e2e2'
  surface-variant: '#353535'
typography:
  display-lg:
    fontFamily: Montserrat
    fontSize: 80px
    fontWeight: '800'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-xl:
    fontFamily: Montserrat
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-xl-mobile:
    fontFamily: Montserrat
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Montserrat
    fontSize: 24px
    fontWeight: '700'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Hanken Grotesk
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Hanken Grotesk
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-caps:
    fontFamily: Hanken Grotesk
    fontSize: 12px
    fontWeight: '700'
    lineHeight: '1'
    letterSpacing: 0.1em
  button-text:
    fontFamily: Montserrat
    fontSize: 14px
    fontWeight: '700'
    lineHeight: '1'
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 8px
  gutter: 24px
  margin-mobile: 20px
  margin-desktop: 64px
  section-gap: 120px
---

## Brand & Style

The design system is engineered to embody **Functional Luxury**—a blend of utilitarian ruggedness and premium sophistication. It targets high-net-worth individuals who value mechanical integrity, endurance, and uncompromising capability. 

The aesthetic is heavily influenced by **Modern Industrialism** and **High-Contrast Minimalism**. It utilizes raw, architectural structural elements paired with precise, high-end finishing. The interface should feel as robust as the vehicle itself, evoking an emotional response of reliability, power, and adventurous intent. Every element must serve a purpose, avoiding superfluous decoration in favor of clarity and strength.

## Colors

The palette is anchored in **Deep Black (#000000)** to provide a canvas of high-end technicality. **Grenadier Red (#E30613)** is reserved strictly for primary calls to action, critical status indicators, and directional accents, ensuring maximum visual "cut-through" against dark backgrounds. 

**Stark White (#FFFFFF)** provides crisp legibility for typography and high-contrast borders. A secondary dark gray scale (Tonal Tiers) is used to distinguish between surface containers and interactive fields, maintaining a sophisticated depth without relying on traditional shadows.

## Typography

The typography system follows a strict hierarchy of "Strength vs. Clarity." **Montserrat** is used for all headlines and display text, utilizing heavy weights and uppercase styling to mimic the bold, stamped branding of automotive parts. 

**Hanken Grotesk** provides a clean, contemporary contrast for body copy and technical specifications, offering high legibility in dense informational blocks. The scale is aggressive for desktop displays to emphasize the "overbuilt" nature of the brand, while mobile typography scales down significantly to ensure functional readability on the move.

## Layout & Spacing

This design system utilizes a **12-column Fixed Grid** for desktop (max-width 1440px) and a **4-column Fluid Grid** for mobile. The layout philosophy is "Spacious & Structured," using generous vertical whitespace (section gaps) to allow high-quality vehicle imagery to breathe.

Spacing follows a strict 8px base unit. Content should be grouped in modular blocks with consistent internal padding. Alignment is primarily flush-left to reinforce the systematic, engineered feel of the interface.

## Elevation & Depth

In line with the rugged aesthetic, the system avoids soft shadows. Depth is achieved through **Tonal Layers** and **Bold Outlines**:
- **Level 0 (Floor):** Pure Black (#000000).
- **Level 1 (Cards/Inputs):** Deep Charcoal (#121212) with a 1px solid white or gray border (0.1 opacity).
- **Level 2 (Modals/Overlays):** Dark Gray (#1A1A1A).

Interactive states use brightness shifts rather than shadow casting. Background images should use a 40-60% black overlay to ensure white typography maintains accessible contrast ratios.

## Shapes

The shape language is defined by **Precision-Cut Geometry**. While the system uses a minimal radius (Rounded Level 2) for subtle refinement, the overall visual impression should remain "square." 

- Buttons and input fields use a consistent 0.5rem (8px) radius to prevent the UI from feeling dangerously sharp while maintaining a professional, mechanical appearance. 
- Image containers and structural cards should strictly follow the same corner radius to maintain modular harmony across the grid.

## Components

### Buttons
- **Primary:** Solid Grenadier Red with white uppercase Montserrat text. 0.5rem radius. No shadow.
- **Secondary:** Transparent background with a 2px solid White border. White text.
- **Tertiary/Ghost:** White text with a small red arrow glyph (→) indicating direction.

### Input Fields
- Dark backgrounds (#121212) with 1px border (#333333). On focus, the border shifts to Solid White or Red. Labels are small, uppercase, and placed above the field in Hanken Grotesk.

### Cards
- Modular units with no shadows. Definition is provided by 1px borders or subtle tonal shifts. Information is strictly categorized, often utilizing small "spec" icons to denote vehicle capabilities.

### Chips & Badges
- Used for vehicle status (e.g., "In Stock" or "4x4"). Rectangular with minimal rounding. High contrast background-to-text ratios.

### Progress Indicators
- Linear, thin red lines. Avoid circular loaders; use horizontal bars to reflect the horizon and the linear nature of travel.