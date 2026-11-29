---
name: "OASIC Editorial Studio"
description: "Swiss-inspired minimalist editorial design system for OASIC Creative Agency with high-contrast monochrome surfaces and selective orange-red accents."
---

## Overview

OASIC Editorial Studio embodies a Swiss-inspired, minimalist editorial aesthetic built for a high-end digital design agency. The system relies on stark contrast between crisp white (`#FFFFFF`) and deep obsidian black (`#050505`) sections, generous negative space, oversized lightweight uppercase typography, and selective vibrant orange-red (`#FF321C`) interactive accents. It rejects generic SaaS card clutter, gradients, glassmorphism, and decorative noise in favor of disciplined grid alignment and photographic storytelling.

## Colors

The palette is anchored in a strict monochrome foundation (`#FFFFFF`, `#F5F5F5`, `#050505`, `#111111`) punctuated selectively by `#FF321C` and `#F15A24` for interactive triggers, directional arrows, and section eyebrows.

```yaml
colors:
  primary: "#050505"
  on-primary: "#FFFFFF"
  accent: "#FF321C"
  accent-text: "#D11F0D"
  accent-secondary: "#F15A24"
  surface: "#FFFFFF"
  on-surface: "#111111"
  surface-container: "#F5F5F5"
  on-surface-container: "#111111"
  surface-dark: "#050505"
  on-surface-dark: "#FFFFFF"
  text-secondary: "#6E6E6E"
  text-muted-dark: "#A3A3A3"
  border-subtle: "#E7E7E7"
  border-dark: "#262626"
```

## Typography

A neo-grotesque geometric sans-serif hierarchy using **Inter** for monumental lightweight uppercase headlines and **Manrope** for clean editorial body copy and navigation labels. Headline tracking is tightened for editorial authority, while body copy maintains generous line height.

```yaml
typography:
  display-xl:
    fontFamily: "Inter"
    fontSize: 136px
    fontWeight: 700
    lineHeight: 136px
    letterSpacing: -4px
  display-xl-mobile:
    fontFamily: "Inter"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: -1px
  display-lg:
    fontFamily: "Inter"
    fontSize: 68px
    fontWeight: 300
    lineHeight: 74px
    letterSpacing: -2px
  display-lg-mobile:
    fontFamily: "Inter"
    fontSize: 32px
    fontWeight: 300
    lineHeight: 38px
    letterSpacing: -0.75px
  headline-xl:
    fontFamily: "Inter"
    fontSize: 44px
    fontWeight: 300
    lineHeight: 52px
    letterSpacing: -1px
  headline-xl-mobile:
    fontFamily: "Inter"
    fontSize: 26px
    fontWeight: 300
    lineHeight: 32px
    letterSpacing: -0.5px
  headline-lg:
    fontFamily: "Inter"
    fontSize: 36px
    fontWeight: 400
    lineHeight: 44px
    letterSpacing: -0.75px
  headline-lg-mobile:
    fontFamily: "Inter"
    fontSize: 24px
    fontWeight: 400
    lineHeight: 30px
    letterSpacing: -0.5px
  headline-md:
    fontFamily: "Inter"
    fontSize: 28px
    fontWeight: 400
    lineHeight: 36px
    letterSpacing: -0.5px
  title-lg:
    fontFamily: "Inter"
    fontSize: 20px
    fontWeight: 500
    lineHeight: 28px
    letterSpacing: -0.25px
  body-lg:
    fontFamily: "Manrope"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 26px
    letterSpacing: 0px
  body-md:
    fontFamily: "Manrope"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Manrope"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0.25px
  label-sm:
    fontFamily: "Manrope"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.5px
```

## Layout & Spacing

Desktop-first Swiss editorial grid (`max-w-[1360px]` centered container) with generous outer horizontal padding (`48px` on desktop, `20px` on mobile) and rhythmic vertical section spacing (`96px` to `120px`). Elements align strictly to a 4px/8px spatial scale.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  gutter-2xl: 48px
  section-md: 72px
  section-lg: 96px
  section-xl: 120px
```

## Elevation & Depth

Flat editorial layering. Hierarchy is established through stark surface polarity (`#FFFFFF` vs `#050505` vs `#F5F5F5`), generous negative space, and crisp `1px` hairline dividers (`#E7E7E7` on light, `#262626` on dark) rather than drop shadows or blur effects.

## Shapes

Restrained architectural geometry: sharp-edged or subtly rounded rectangular media containers (`12px`–`16px`) paired with full-circle (`9999px`) directional arrow triggers and compact pill action buttons.

```yaml
rounded:
  none: 0px
  sm: 4px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  full: 9999px
```

## Motion & Micro-interaction

Crisp, mechanical transitions on interactive arrow buttons, service rows, and navigation links. Hover states shift color or translate directional arrows subtly without bouncy or decorative looping animations.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 250ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

Confident, visionary, and concise. Headlines are set in uppercase with minimal punctuation. Section eyebrows use the `// SECTION` editorial prefix. Body copy avoids buzzword padding and speaks directly about craft, brand vision, and creative execution.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
