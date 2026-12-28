# Hero Text Motion Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a subtle, one-time fade-and-rise animation to the hero text and actions.

**Architecture:** Use a 600ms CSS fade-and-rise on existing hero elements, starting at 95% opacity and a 10px rise, with delays of 0ms, 80ms, 160ms, and 240ms in reading order. This keeps delayed text visible and readable. Disable those animations when reduced motion is preferred; do not animate the portrait or add JavaScript.

**Tech Stack:** Static HTML, CSS, Node.js assertion tests.

**Spec:** `docs/superpowers/specs/2026-12-28-portfolio-redesign.md`

## Global Constraints

- Keep the site static HTML/CSS/JS with no build system or new runtime dependencies.
- Keep the layout responsive and accessible, including keyboard focus and meaningful image alternatives.
- Add a one-time, subtle fade-and-rise entrance for the hero heading and supporting copy/actions, staggered in reading order; keep the text readable immediately and disable the entrance for reduced-motion preferences.
- Do not add frameworks, continuous or animation-heavy effects, or a build pipeline.

## Review Focus

- Reduced-motion preference: the hero must not animate; pin this with a test for an animation reset inside the existing reduced-motion media query.
- Initial readability and animation scope: only the hero heading, supporting paragraph, actions, and profile links animate; pin this with selector assertions in the CSS regression test.
- Mobile layout: the animation must not alter layout geometry; pin this by preserving the existing responsive-layout assertions.

---

### Task 1: Add accessible hero text entrance motion

**Files:**
- Modify: `assets/css/style.css`
- Test: `tests/responsive-layout.test.js`

**Interfaces:**
- Consumes: Existing hero selectors `.hero h1`, `.hero-copy > p`, `.hero-actions`, and `.profile-links`.
- Produces: A shared `hero-reveal` keyframe and staggered animations for those selectors, disabled under `prefers-reduced-motion: reduce`.

- [ ] **Step 1: Write the failing regression assertions**

Assert that each of the four hero text/action selectors uses the same 600ms ease-out entrance animation with delays of 0ms, 80ms, 160ms, and 240ms in reading order, that the keyframes begin at 95% opacity and 10px below their final position, and that reduced-motion disables each animation.

- [ ] **Step 2: Run the targeted test and verify it fails**

Run: `node tests/responsive-layout.test.js`
Expected: FAIL because the hero entrance animation is not defined.

- [ ] **Step 3: Implement the CSS animation**

Add `hero-reveal` with a 10px translateY and a fade from 95% to 100% opacity over 600ms ease-out; stagger the four existing selectors by 80ms each, and set `animation: none` for them in the existing reduced-motion media query.

- [ ] **Step 4: Run the focused and structure tests**

Run: `node tests/responsive-layout.test.js; node tests/portfolio-structure.test.js`
Expected: Both tests pass; existing responsive and portfolio structure assertions remain intact.
