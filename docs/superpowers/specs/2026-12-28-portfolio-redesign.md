# Portfolio redesign

## Intent

Reshape Suvajit Bera's one-page data portfolio to follow the supplied clean, light reference so visitors can quickly understand his focus, browse project work, and contact him.

## Goals and constraints

- Use a slim top navigation, profile-led hero with clear project/contact actions, compact skill badges, image-first project cards, and a three-column closing area.
- Enlarge the hero portrait and show the user-requested “Open for opportunities” status with a small, reduced-motion-aware green pulse.
- Add a one-time, subtle fade-and-rise entrance for the hero heading and supporting copy/actions, staggered in reading order; keep the text readable immediately and disable the entrance for reduced-motion preferences.
- Preserve all six projects, their images and external links, the existing LinkedIn/GitHub/CV links, and the working FormSubmit contact form.
- Use existing portfolio facts only. The lower columns will be About, Expertise, and Contact rather than fabricated employment history.
- Keep the site static HTML/CSS/JS with no build system or new runtime dependencies.
- Keep the layout responsive and accessible, including keyboard focus and meaningful image alternatives.

## Visual direction

- Palette: paper `#F3F4F1`, surface `#FFFFFF`, ink `#171A18`, muted text `#626762`, rule `#D9DEDA`, and a restrained analytics blue `#376B80`.
- Type: use the existing Lato family for headings and body, with clear weight and size contrast rather than adding font dependencies.
- Layout: keep the page left-aligned in a centered narrow canvas; center the navigation between the brand and GitHub link, keep the header sticky, and place the profile-led hero above a wrapped skills strip and two rows of three image-first cards.

```text
Name                 Home  Projects  About  Contact          GitHub
I turn complex data into clear decisions.       [portrait]
[View projects] [Contact]
[SQL] [Power BI] [Python] [Fabric] [Databricks] ...
Featured projects
[project]        [project]        [project]
[project]        [project]        [project]
[About]          [Expertise]      [Contact CTA]
Contact form
```

Use project screenshots as the strongest visual elements, with restrained borders and no decorative status claims. The design stays close to the supplied neutral reference while the subtle blue accent and data-project imagery make it specific to this analytics portfolio. Avoid warm cream/serif styling, which is not present in the reference and would weaken that match.

## Approaches

- **Rebuild the page around the reference (recommended):** gives the closest visual match while preserving the current content and behaviors.
- **Restyle the existing section order:** lower risk to markup, but keeps the current long-form layout and matches the reference less closely.

Proceed with the reference-based layout: retain six project cards in a three-column desktop grid, adapt the existing skills as badges, use the profile photo in the hero, and keep the contact form accessible from the lower Contact callout.

## Non-goals

- Do not remove projects or rewrite project descriptions/links.
- Do not invent employment history or other personal facts; include only the user-requested opportunity status.
- Do not add frameworks, continuous or animation-heavy effects, or a build pipeline.
