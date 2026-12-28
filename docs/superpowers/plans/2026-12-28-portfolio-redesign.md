# Portfolio Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Redesign the portfolio to match the supplied light, compact reference while preserving its project work and contact behavior.

**Architecture:** Keep the existing static HTML/CSS/JS site and restructure `index.html` into a compact hero, skills strip, project grid, overview columns, and contact form. Restyle `style.css` for the reference's neutral, minimal visual language and responsive layout; retain existing smooth-scroll behavior.

**Tech Stack:** HTML5, CSS3, vanilla JavaScript, Node.js built-in test utilities

**Spec:** `docs\superpowers\specs\2026-12-28-portfolio-redesign.md`

## Global Constraints

- Preserve all six projects, their images and external links, the existing LinkedIn/GitHub/CV links, and the working FormSubmit contact form.
- Use existing portfolio facts only; do not invent employment history or other personal facts beyond the user-requested “Open for opportunities” status.
- Keep the site static HTML/CSS/JS with no build system or new runtime dependencies.
- Keep the layout responsive and accessible, including keyboard focus and meaningful image alternatives.
- Show three project columns on desktop, two on tablet, and one on mobile.
- Keep the header sticky while scrolling and center the navigation between the brand and GitHub link.

## Review Focus

- At 320px width, navigation, project cards, and action links must not cause horizontal overflow; verify with the responsive test and local browser inspection.
- At tablet widths, the project grid must collapse to two aligned columns; verify with the responsive test and local browser inspection.
- All six project cards must retain their images and external destinations; pin count, image alternatives, and project links in the structure test.
- The contact form must continue submitting to the existing FormSubmit endpoint with required fields; pin endpoint, method, and fields in the structure test.
- Keyboard users must have working in-page navigation and visible focus; pin valid navigation targets and focus-visible styles in the structure/responsive tests.
- The header must stay at the viewport top during scrolling and the nav must remain centered; pin sticky positioning and nav centering in the responsive test and inspect the local page after scroll.
- The profile image must be larger and include the user-requested green opportunity indicator; pin the portrait size, status content, and reduced-motion behavior in the structure/responsive tests.

---

### Task 1: Reshape and restyle the portfolio page

**Files:**
- Modify: `index.html`
- Modify: `assets\css\style.css`
- Modify: `tests\responsive-layout.test.js`
- Create: `tests\portfolio-structure.test.js`

**Interfaces:**
- Consumes: Existing project cards and destinations, profile image, skills, social/CV links, contact form, and `assets/js/main.js` anchor scrolling.
- Produces: A top navigation to Home/Projects/About/Contact; profile-led hero; compact skills badges; six project cards; About/Expertise/Contact overview; preserved contact form.

- [ ] **Step 1: Add structural tests for the approved page shape and preserved content.**

Assert that the page has the required navigation targets and hero, six project cards with descriptive image alternatives and external links, and a contact form with the existing FormSubmit action, POST method, and required name/email/subject/message fields. Extend the responsive test to assert visible keyboard focus styles.

- [ ] **Step 2: Run the new structure test and updated responsive test to confirm they fail against the old page.**

Run: `node tests/portfolio-structure.test.js; node tests/responsive-layout.test.js`
Expected: The new page-shape checks fail before implementation; failures identify missing reference-layout elements.

- [ ] **Step 3: Restructure `index.html` without changing project destinations or form behavior.**

Add the home hero and nav, turn the current skill groups into compact badges, retain all six project cards and their links, add the About/Expertise/Contact overview, and keep the full FormSubmit form reachable from Contact. Use the existing profile image with increased size, a labeled “Open for opportunities” status, and meaningful alt text.

- [ ] **Step 4: Replace the visual rules in `assets\css\style.css` with the reference-inspired responsive design.**

Use a cool neutral background, dark sans-serif typography, restrained borders, compact chips, image-first cards, clear black primary actions, visible focus states, a sticky header with centered navigation, and desktop/tablet/mobile project breakpoints. Keep the green status pulse subtle and disable it for reduced-motion preferences; keep the existing content readable at 320px.

- [ ] **Step 5: Run both Node tests and confirm the assertions pass.**

Run: `node tests/portfolio-structure.test.js; node tests/responsive-layout.test.js`
Expected: Both tests pass.

- [ ] **Step 6: Serve the site locally and inspect it at desktop, tablet, and 320px phone widths.**

Confirm images and local links load, six projects remain visible, the form is intact, the larger portrait and status are visible, no horizontal overflow occurs, the navigation is centered, the header stays visible after scrolling, and the page follows the supplied reference. Leave the local server running for the user's review.
