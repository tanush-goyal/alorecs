# Alore CS Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Build the one-page Alore CS site in the Main Street look, leading small business owners to an enquiry form.

**Architecture:** A Next.js static export with one route. All copy lives in `lib/content.ts`; form checks and sending live in `lib/enquiry.ts`; each page section is one component. The street is drawn by one parameterised SVG component.

**Tech Stack:** Next.js 16, React 19, TypeScript, Tailwind CSS 4, shadcn/ui, Magic UI, `@untitledui/icons`, Vitest, Playwright, axe.

**Spec:** `docs/superpowers/specs/2026-12-27-alorecs-website-design.md`

## Global Constraints

- Every word on the page comes from spec section 6, verbatim, through `lib/content.ts`.
- Only spec section 3 colors. Red text never sits on sky. No gradients, shadows or dark mode.
- Gabarito only, self-hosted. Breakpoints 640px and 1000px. Controls at least 44px tall.
- Nothing invented: no testimonials, credentials, reply times or statistics.
- All words and figures are in the exported HTML. Reduced motion shows the finished state.
- The form never reports success unless the endpoint accepted the enquiry.

## Review Focus

- Double press on Send: one request only (Task 4).
- Whitespace-only fields: treated as empty (Task 1).
- Endpoint unset: says nothing was sent (Tasks 1, 4).
- Failed send: typed text stays (Task 4).
- Preview served under `/alorecs`: assets and links still work (Task 5).

### Task 1: Project, tokens, content and enquiry logic

**Files:** `package.json`, `next.config.ts`, `app/{layout,page}.tsx`, `app/globals.css`, `lib/content.ts`, `lib/enquiry.ts`, `tests/enquiry.test.ts`

**Produces:**
- `type Enquiry = { name; email; business; phone; message: string }`
- `validateEnquiry(e: Enquiry): Partial<Record<keyof Enquiry, string>>`
- `sendEnquiry(e: Enquiry, trap: string, endpoint?: string): Promise<'sent' | 'failed' | 'not-connected'>`

- [ ] Tests: each required field gives the spec's message; whitespace counts as empty; phone is optional; message over 2,000 characters is refused; unset endpoint gives `not-connected` with no request; 200 gives `sent`; 500 and network errors give `failed`; a filled trap sends nothing.
- [ ] Run `npm test`, see it fail, implement, see it pass, commit.

### Task 2: The street

**Files:** `components/street/shop.tsx`, `components/street/street.tsx`

**Produces:** `<Shop name wall awning height display x width delay? openSign? />` (an SVG group on a 360-high baseline) and `<Street />` (four shops; two under 640px).

- [ ] Port drawings from `assets/main-street-street.svg`; awnings unroll 0.5s each, 0.12s apart, finished by default. Commit.

### Task 3: Sections

**Files:** `components/sections/{header,hero,report,services,steps,questions,contact,footer}.tsx`, `components/ui/*`

- [ ] Add button, sheet, accordion, field, input, textarea from shadcn/ui; number-ticker and animated-beam from Magic UI. Restyle through tokens.
- [ ] Build sections in spec order. The $4,200 is present in the exported HTML. Commit.

### Task 4: Enquiry form

**Files:** `components/sections/enquiry-form.tsx`, `tests/e2e/site.spec.ts`

**Consumes:** Task 1's `validateEnquiry` and `sendEnquiry`.

- [ ] Browser tests: errors appear and the first bad field has focus; sent, failed and not-connected states; text kept after failure; one request on double press.
- [ ] Implement, pass, commit.

### Task 5: Search, sharing, preview and checks

**Files:** `app/{icon.svg,opengraph-image.png,robots.ts}`, `README.md`, `tests/e2e/site.spec.ts`

- [ ] Metadata from spec section 9; `noindex` unless `NEXT_PUBLIC_LIVE=true`; base path from `NEXT_PUBLIC_BASE_PATH`.
- [ ] Tests: no sideways scroll at 360, 390, 768, 1000, 1440; axe finds nothing; phone menu and questions work by keyboard; reduced motion; no console errors; works under `/alorecs`.
- [ ] Run Lighthouse on a phone profile: at least 95 in each category. Compare with the mockup at 1280px. Commit and push.

Publishing the preview is a separate step that needs the owner's yes.
