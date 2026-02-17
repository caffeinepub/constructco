# Specification

## Summary
**Goal:** Build a responsive construction company marketing website with Home, About, Services, Projects, and Contact pages, using an industrial/safety visual theme inspired by the provided template screenshots.

**Planned changes:**
- Create routes/pages: Home, About, Services, Projects, Contact with client-side navigation (no full page reloads).
- Implement a consistent layout with a header (logo + primary navigation with active state) and footer (basic company info + quick links) across all pages.
- Home page: hero section, short company intro, services highlights, and a clear call-to-action linking to Contact.
- About page: company overview plus values/mission section.
- Services page: responsive grid/list of services using reusable service card components (e.g., Residential, Commercial, Renovation, Consulting).
- Projects page: responsive portfolio/gallery with example projects (title + short description).
- Contact page: contact form (name, email, message) with client-side required-field validation and clear error messages, plus a static contact info block (phone/email/address placeholders).
- Apply a cohesive, consistent theme (charcoal/near-black, safety yellow, off-white, bold typography, clean spacing) across the site based on the screenshots.
- Add and reference generated static image assets (logo and home hero background) under `frontend/public/assets/generated`.

**User-visible outcome:** Visitors can browse a polished, mobile-friendly construction company website across five pages, view services and projects, and use a validated contact form to draft a message.
