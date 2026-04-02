# Guide: From Figma Export to Component Package

This guide walks through how this component package was created from a Figma export using Claude Code. Use it to reproduce the process for your own design system.

## What the Designer Provides

The designer exports their component designs from Figma as HTML + CSS. This can be done using a Figma-to-HTML plugin (e.g., Locofy, Anima, or any export tool that produces static HTML).

### Export Requirements

The export should include:

- **An HTML file** showing all component variants and states (default, hover, active, disabled)
- **A CSS file** with all the design tokens (colors, fonts, spacing, border radius)
- **Image assets** (SVG icons used in the components)

### Example: What Was Provided

This repo's `figma-export/` folder contains the exact export used:

```
figma-export/
  frame-14774.html    # All button variants in a grid layout
  styles.css          # CSS with all design tokens (colors, sizing, fonts)
  images/             # SVG plus-icons for icon button variants
    vector-12.svg
    vector-20.svg
    ...
```

The HTML shows a matrix of buttons:
- **8 variants** across columns: Default, Primary, Small Primary, Special, Outline, Danger, Danger Outline, Basic
- **4 states** across rows: Default, Hover, Clicked, Disabled
- Some variants shown with and without icons

The CSS contains all the raw values: `rgba(0, 124, 224, 1)` for primary blue, `120px` border radius for pill shape, `8px 16px` padding, Roboto font family, etc.

### Tips for Designers

- **Label everything** — variant names and state names should be visible text in the export
- **Show all states** — default, hover, active/clicked, disabled for each variant
- **Include icon variants** — if buttons have icon support, show them with icons
- **Use consistent naming** — "Primary", "Danger", "Outline" etc. become the variant prop values
- **Export as a flat frame** — one frame containing all component variations works best

## Claude Code Prompts

Here are the prompts used to build this package, in order.

### Step 1: Initialize the Conversation

Start Claude Code in the directory containing your Figma export:

```
cd component-package    # directory with figma-export/ folder
claude
```

Then type:

```
init
```

Claude explores the Figma export and identifies what's there — the component variants, states, colors, spacing, and typography.

### Step 2: Describe Your Intent

```
intention is to create this into a package where we can install in the project
and reuse by the developers and provide standardisation across the project.
let's brainstorm and discuss on this, I'm not too sure on how to build this
```

Claude starts a brainstorming session and asks clarifying questions one at a time:

1. **Framework?** — Vue / React / Vanilla (we chose **Vue**)
2. **TypeScript?** — Yes / No (we chose **Yes**)
3. **Distribution?** — npm / private registry / Git / monorepo (we chose **Git repository**)
4. **Scope?** — Just buttons / many components (we chose **many more components** — this shapes the architecture)
5. **CSS approach?** — Tailwind / Scoped CSS / CSS Modules (we chose **Tailwind CSS**)

### Step 3: Choose an Approach

Claude proposes 2-3 approaches. For a Vue + Tailwind project, the options were:

- **A) Tailwind Plugin + Vue Components** (recommended) — Design tokens become a Tailwind preset, components use Tailwind classes
- **B) Headless Components + CSS Variables** — Framework-agnostic but more work
- **C) Pre-built with Scoped Styles** — Zero-config but hard to customize

We chose **A** because it fits the existing Tailwind stack.

### Step 4: Approve the Design

Claude presents the design in sections:

1. **Package structure** — file organization, consumer install flow
2. **Design tokens** — color palette, spacing, typography extracted from the Figma CSS
3. **Component API** — props (variant, size, disabled), slots (default, icon)
4. **Build setup** — Vite library mode, ESM output, peer dependencies

Each section gets approved before moving on.

### Step 5: Execute

After the design is approved, Claude writes an implementation plan and executes it using subagent-driven development:

```
work on it
```

Claude dispatches specialized subagents for each task:
1. Project scaffolding (package.json, tsconfig)
2. Vite + Tailwind config
3. Design tokens (Tailwind preset)
4. Type definitions
5. Button component (with TDD — tests first)
6. Package entry point
7. Dev playground
8. Build verification

Each task goes through implementation, spec review, and code quality review.

## Configuration Choices

These are the key architectural decisions and why they were made:

### Tailwind Preset (not plugin, not CSS variables)

The design tokens are delivered as a **Tailwind preset** (`src/tailwind.preset.ts`). Consumers add it to their `tailwind.config.ts` with `presets: [preset]`.

**Why:** The consuming projects already use Tailwind. A preset means the design tokens (colors like `bg-primary`, spacing like `px-btn-x`) are available everywhere in the project — not just in the component library's components. This ensures consistency.

### Vite Library Mode (ESM only)

The package builds with Vite's library mode, outputting only ESM (`dist/index.js`).

**Why:** Modern Vue 3 projects use ESM. No need for CommonJS or UMD bundles. Vue is externalized as a peer dependency so it's not bundled twice.

### Peer Dependencies (Vue + Tailwind)

```json
"peerDependencies": {
  "vue": "^3.3.0",
  "tailwindcss": "^3.4.0"
}
```

**Why:** The consuming project provides its own Vue and Tailwind. This avoids version conflicts and duplicate bundles.

### Icon Slot (not icon prop)

Buttons accept icons via a `#icon` slot instead of an `icon` prop.

**Why:** No icon library coupling. Developers pass any SVG or icon component they want. Works with Heroicons, Lucide, custom SVGs, or anything else.

### Size as Separate Prop

The Figma export had "Small Primary" as a distinct variant. We generalized this to `size="sm"` that works with any variant.

**Why:** More flexible. `<Button variant="danger" size="sm">` is better than having a "Small Danger" variant.

### Git Distribution (not npm registry)

Installed via `npm install git+https://github.com/EdmundHee/figma-component-packages.git`.

**Why:** Simple setup, no registry to manage. Suitable for internal packages. Can be upgraded to a private npm registry later if needed.

## What You Get

After running through these steps, you get:

| Output | Description |
|--------|-------------|
| `dist/index.js` | ESM bundle (~4 KB) with all components |
| `dist/index.d.ts` | Full TypeScript type declarations |
| `src/tailwind.preset.ts` | Design tokens as Tailwind preset |
| 14 unit tests | All passing, covering variants/sizes/states/slots |
| Dev playground | `npm run dev` to preview all components |
| Clean git history | One commit per feature, easy to trace |

## Reproducing for Other Components

When the designer provides new Figma exports (inputs, modals, cards, etc.):

1. Add the Figma export to the `figma-export/` folder
2. Tell Claude Code: "Here's a new component export, add it to the package"
3. Claude extracts the design tokens, creates the component with tests, and updates the preset
4. New tokens are added to `src/tailwind.preset.ts`
5. New component is exported from `src/index.ts`

No build config changes needed. The package structure is designed to grow.
