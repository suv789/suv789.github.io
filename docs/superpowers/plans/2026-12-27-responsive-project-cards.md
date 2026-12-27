# Responsive Project Cards Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make the portfolio project cards and surrounding layout remain readable and non-overlapping on desktop, tablet, and mobile devices.

**Architecture:** Replace the fixed project-card assumptions with CSS Grid and fluid breakpoints. Keep markup unchanged, normalize card/image/button behavior, and add small-screen navigation and container rules.

**Tech Stack:** HTML5, CSS3, vanilla JavaScript

**Spec:** Approved responsive layout design from the current conversation.

## Global Constraints

- Desktop displays 3 equal-width project cards per row.
- Tablet displays 2 equal-width project cards per row.
- Mobile displays 1 project card per row.
- Card content and action buttons remain contained at 320px width.
- Equal-height cards, consistent image ratios, and keyboard-visible controls are required.
- Hover lift and opacity changes apply only on devices that support hover.

## Review Focus

- Short phone width (320px): every card and both buttons must fit without horizontal overflow.
- Tablet width (768px): the projects grid must switch cleanly to one or two columns and remain aligned.
- Desktop width (1200px+): the grid must retain three cards without oversized content or dead space.
- Long project descriptions: card actions must stay at the bottom across unequal text lengths.
- Keyboard/touch users: no hover-only behavior and visible focus states must remain usable.

---

### Task 1: Make the project grid responsive

**Files:**
- Modify: `assets/css/style.css`
- Test: browser viewport inspection at 320px, 768px, 992px, and 1200px

**Interfaces:**
- Consumes: existing `.projects-grid`, `.project-card`, `.project-card-content`, `.project-buttons`, and `.btn` selectors.
- Produces: a 3/2/1-column project layout with equal card heights and contained controls.

- [ ] **Step 1: Replace the project grid rule with explicit responsive columns.**

Set `.projects-grid` to `display: grid`, `grid-template-columns: repeat(3, minmax(0, 1fr))`, `gap: 30px`, `width: 100%`, and `align-items: stretch`.

- [ ] **Step 2: Add a 992px breakpoint for two columns.**

Set `.projects-grid` to `repeat(2, minmax(0, 1fr))` and reduce the grid gap to `24px`.

- [ ] **Step 3: Add a 640px breakpoint for one column and stacked action buttons.**

Set `.projects-grid` to `1fr`, set the project-card image to `aspect-ratio: 16 / 10`, set `height: auto`, and set `.project-buttons` to `flex-direction: column`.

- [ ] **Step 4: Preserve equal card height and push actions to the bottom.**

Keep `.project-card` as a flex column and `.project-card-content` flex column with `min-width: 0`; retain `margin-top: auto` on `.project-buttons`.

- [ ] **Step 5: Verify all desktop, tablet, and phone widths in a browser.**

Open the site locally and confirm no horizontal overflow or card overlap at 320px, 768px, 992px, and 1200px.
