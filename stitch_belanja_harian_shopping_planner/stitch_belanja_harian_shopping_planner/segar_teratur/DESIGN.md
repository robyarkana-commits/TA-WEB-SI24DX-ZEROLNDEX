---
name: Segar & Teratur
colors:
  surface: '#f8faf5'
  surface-dim: '#d8dbd6'
  surface-bright: '#f8faf5'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f2f4ef'
  surface-container: '#ecefea'
  surface-container-high: '#e7e9e4'
  surface-container-highest: '#e1e3de'
  on-surface: '#191c1a'
  on-surface-variant: '#40493d'
  inverse-surface: '#2e312e'
  inverse-on-surface: '#eff1ec'
  outline: '#707a6c'
  outline-variant: '#bfcaba'
  surface-tint: '#1b6d24'
  primary: '#0d631b'
  on-primary: '#ffffff'
  primary-container: '#2e7d32'
  on-primary-container: '#cbffc2'
  inverse-primary: '#88d982'
  secondary: '#855300'
  on-secondary: '#ffffff'
  secondary-container: '#fea619'
  on-secondary-container: '#684000'
  tertiary: '#006419'
  on-tertiary: '#ffffff'
  tertiary-container: '#1d7f2a'
  on-tertiary-container: '#ceffc5'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#a3f69c'
  primary-fixed-dim: '#88d982'
  on-primary-fixed: '#002204'
  on-primary-fixed-variant: '#005312'
  secondary-fixed: '#ffddb8'
  secondary-fixed-dim: '#ffb95f'
  on-secondary-fixed: '#2a1700'
  on-secondary-fixed-variant: '#653e00'
  tertiary-fixed: '#98f994'
  tertiary-fixed-dim: '#7ddc7a'
  on-tertiary-fixed: '#002204'
  on-tertiary-fixed-variant: '#005313'
  background: '#f8faf5'
  on-background: '#191c1a'
  surface-variant: '#e1e3de'
typography:
  headline-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 30px
    fontWeight: '700'
    lineHeight: 38px
  headline-lg-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 24px
    fontWeight: '700'
    lineHeight: 32px
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
  headline-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 18px
    fontWeight: '600'
    lineHeight: 24px
  title-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 16px
    fontWeight: '600'
    lineHeight: 22px
  title-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
  body-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  body-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 12px
    fontWeight: '400'
    lineHeight: 16px
  label-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
  label-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
  label-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 11px
    fontWeight: '500'
    lineHeight: 14px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  gutter: 1rem
  gutter-sm: 0.75rem
  margin: 1.25rem
  margin-mobile: 1rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.25rem
  space-xl: 1.5rem
---

## Brand & Style

The design system establishes a warm, efficient, and deeply dependable grocery and household planning companion tailored for Indonesian households and students. Grounded in modern Material 3 sensibilities with a regional, community-oriented touch, the aesthetic balances functional utility with domestic warmth.

### Core Attributes
- **Cermat & Terencana (Pragmatic & Mindful):** Eliminates cognitive overhead in busy traditional markets (*pasar tradisional*) and modern supermarkets through hyper-legible list structures, dynamic budgeting, and clear status hierarchies.
- **Segar & Alami (Fresh & Vital):** Uses market-inspired botanical greens to evoke freshness, hygiene, and wholesome living.
- **Hangat & Ramah (Welcoming & Accessible):** Soft geometries, inviting microcopy in colloquial yet clean Indonesian, and forgiving touch dynamics create an atmosphere free of financial anxiety.

### Design Movement
Modern Material 3 infused with high-tactility mobile ergonomics: clean white elevated cards over an organic off-white substrate, soft tonal badges, crisp outlines, and finger-friendly 48px baseline targets engineered for one-handed operation while holding a grocery basket.

## Colors

The palette draws directly from agricultural vitality and clear market bookkeeping. It prioritizes legibility under varying lighting conditions, from fluorescent supermarket aisles to midday outdoor markets.

### Primary Palette & Roles
- **Primary (`#2E7D32`):** Primary interactions, floating action buttons, active navigation states, selected states, and completion progress metrics.
- **Primary Container / Tint (`#E8F5E9`):** Selected row highlights, secondary action button backgrounds, and subtle card backdrops.
- **Tertiary Accent Green (`#43A047`):** Completed checklist states, active checkmark strokes, and micro-affirmations.

### Functional & Warning Accents
- **Warm Amber (`#F59E0B`):** Warnings, incomplete price flags (*"Belum ada harga"*), low budget warnings, and reminder icons.
- **Amber Tint (`#FEF3C7`):** Warning callout banners, alert badge surfaces, and pending transaction containers.

### Neutral Foundation & Surfaces
- **Canvas Base (`#F8FAF5`):** Soft organic off-white background preventing visual fatigue compared to stark hex white.
- **Surface Elevation Card (`#FFFFFF`):** High-clarity list containers, bottom sheets, and floating modals.
- **Text Dominant (`#1F2937`):** Charcoal primary typography ensuring WCAG AAA accessibility.
- **Text Secondary (`#6B7280`):** Metadata, category tags, unit descriptions (*kg, ikat, bungkus*), and timestamps.
- **Borders & Separators (`#E5E7EB`):** Hairline structure for subtle demarcation between clustered items.

### Status System
- **Aktif (Active / Berjalan):** Background `#DCFCE7`, foreground text `#15803D`.
- **Selesai (Completed / Arsip):** Background `#F1F5F9`, foreground text `#475569`.
- **Dibatalkan (Canceled / Dihapus):** Background `#FEE2E2`, foreground text `#B91C1C`.

## Typography

The design system uses **Plus Jakarta Sans** across all roles, providing a contemporary, geometric cadence balanced with friendly humanist terminals.

### Hierarchy & Editorial Rules
- **Headline Scales:** Reserved for screen titles (*"Daftar Belanja"*, *"Ringkasan Mingguan"*), overall budget tallies, and major modal headings.
- **Title Scales:** Used for store locations, category divisions (*"Sayuran & Bumbu"*, *"Kebutuhan Pokok"*), and grocery item titles.
- **Body Scales:** Applied to item notes (*"Pilih yang agak matang"*), quantities, price estimations, and breakdown items.
- **Label Scales:** Used exclusively for interactive buttons, badge states (*Aktif, Selesai*), tab indicators, and input tags.

### Strikethrough & Completed States
When items are marked as purchased (*Selesai*), titles dynamically transition to `body-md` with `text-decoration: line-through`, weight dropping to `400` and color shifting to secondary gray (`#6B7280`).

## Layout & Spacing

The layout is optimized for single-handed mobile navigation (default canvas: 390x844px), observing strict thumb-zone accessibility rules.

### Layout Philosophy & Grid
- **Fluid Single-Column Rhythm:** Content flows inside a fluid vertical track bounded by a fixed mobile outer frame with minimum edge margins of `1rem` (16px) to `1.25rem` (20px).
- **Sticky Zones:** Permanent anchor points exist at the viewport extremes: a streamlined top app bar (56px tall) and a dual-tier lower region comprising a sticky progress/budget tally bar resting above the 2-tab bottom navigation.
- **Touch Ergonomics:** All primary interactive controls, checkboxes, stepper increment buttons, and list row dismissal targets enforce a strict minimum boundary of 48x48px regardless of visible graphic size.
- **Content Padding:** Card components use internal spacing of `1rem` (16px) or `1.25rem` (20px), separating text from checkbox controls with a baseline `space-md` (16px).

## Elevation & Depth

Visual separation relies on delicate tonal layering combined with ambient shadows, ensuring high contrast without visual clutter.

### Elevation Levels
- **Level 0 (Canvas Surface):** Neutral `#F8FAF5`. Ground zero for non-interactive backgrounds and grouping dividers.
- **Level 1 (Card & Group Elements):** Pure `#FFFFFF` surfaces with subtle border-hairlines (`1px solid #E5E7EB`) and diffuse ambient drop shadow: `box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04)`.
- **Level 2 (Sticky Tally & Bottom Navigation):** Raised `#FFFFFF` surfaces anchored with a soft upward blur: `box-shadow: 0 -4px 16px rgba(0, 0, 0, 0.05)`.
- **Level 3 (Floating Action Button & Modals):** Accentuated floating green buttons (`#2E7D32`) casting a tinted presence shadow: `box-shadow: 0 4px 14px rgba(46, 125, 50, 0.30)`.

## Shapes

The geometric personality features soft, approachable curves that convey safety and domestic comfort while maintaining clean structural alignment.

- **Base Corner Radius (0.5rem / 8px):** Input field containers, notification chips, unit badges, and quantity increment steppers.
- **Cards & Sheets (`rounded-lg` / 1rem / 16px):** Standard item cards, summary cards, and popover dialogues.
- **Modals & Bottom Drawers (`rounded-xl` / 1.5rem / 24px):** Top corners of bottom sheets, category selection sheets, and budget input drawers.
- **Full Pill (`rounded-full`):** Floating action buttons (FAB), status tokens (*Aktif, Selesai*), and primary quick-filter pills.

## Components

### 1. Checklist Cards (Daftar Belanja)
- **Container:** Pure `#FFFFFF` background, 16px radius, subtle border (`#E5E7EB`), internal padding `space-md` (16px).
- **Unchecked State:** Left-aligned custom checkbox (24px, 2px border `#6B7280`, rounded-md), bold title (`#1F2937`), clear unit label (`#6B7280`), right-aligned estimated price tag.
- **Checked State:** Checkbox fills with `#43A047` containing a white check icon; title text receives `line-through` and shifts to `#6B7280`; background card tint transitions optionally to `#F8FAF5` at 60% opacity.
- **Swipe Actions:** Swipe left reveals deletion (soft red `#FEE2E2` with icon `#B91C1C`), swipe right flags missing price (amber `#FEF3C7`).

### 2. Buttons & Actions
- **Primary Action (Tambah Belanja):** Pill-shaped or 12px radius, `#2E7D32` background, white label, min height 48px. Tap state lowers scale to 0.98.
- **Secondary / Ghost:** `#E8F5E9` background, `#2E7D32` bold label.
- **Floating Action Button (FAB):** 56x56px circular button floating 16px above the sticky bottom bar, colored `#2E7D32` with centered white plus icon and tinted elevation.

### 3. Status Badges & Chips
- **Geometry:** Full-pill shaped, height 28px, horizontal padding 12px.
- **Variants:**
  - *Aktif:* Background `#DCFCE7`, text `#15803D`, weight 600.
  - *Selesai:* Background `#F1F5F9`, text `#475569`, weight 600.
  - *Dibatalkan:* Background `#FEE2E2`, text `#B91C1C`, weight 600.
  - *Perlu Harga:* Background `#FEF3C7`, text `#B45309`, weight 600.

### 4. Input Fields & Form Controls
- **Text Inputs:** Height 48px, background `#FFFFFF`, border 1.5px solid `#E5E7EB`, radius 8px, text `#1F2937`. Focus shifts border to `#2E7D32` with a 2px outer aura (`#E8F5E9`).
- **Currency & Unit Field:** Prefixed by static non-editable "Rp" label in `#6B7280`, followed by formatted numeric keypad trigger.

### 5. Sticky Bottom Summary (Ringkasan Total)
- **Structure:** Anchored above the bottom navigation. Features a dual layout: left side displays remaining items and total estimated cost (*"Estimasi: Rp 145.000"*), right side provides a high-contrast checkout/complete action button (*"Selesai Belanja"*).
- **Surface:** Level 2 elevation, `#FFFFFF` with top border `#E5E7EB`.

### 6. Navigation Bar (Navigasi Bawah)
- **Tabs:** Two primary views:
  1. *Beranda* (Shopping icon, home list overview, and active shopping lists).
  2. *Riwayat* (Clock/receipt icon, archived lists, historical spending charts).
- **Styling:** Height 64px, pure white surface, active state colored `#2E7D32` with an ambient pill indicator (`#E8F5E9`), inactive state colored `#6B7280`.