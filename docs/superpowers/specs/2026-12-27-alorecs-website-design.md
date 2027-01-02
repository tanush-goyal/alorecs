# Alore Consulting Services website plan

Everything needed to build the site: what it's for, how it looks, what it says and how it works. Status: waiting for approval.

## 1. The short version

| | |
|---|---|
| **What** | A one-page website for Alore Consulting Services, a bookkeeping and accounting firm |
| **For** | Small business owners |
| **Its one job** | Get the visitor to send the enquiry form |
| **Look** | Main Street: an illustrated row of small shops in cheerful colors |
| **Feel** | Friendly at first glance, careful and professional up close |
| **Built with** | Next.js, Tailwind CSS, shadcn/ui, Magic UI and Untitled UI icons |

**It's a success if** an owner can tell within a few seconds what Alore Consulting Services does, trusts it, and finds the form without hunting.

**It fails if** it looks childish, looks like a template, or claims something that isn't true.

**Not included:** online booking, client login, document upload, payments, a blog and extra pages. The layout leaves room to add pages later.

### How it stays professional

The shops are cheerful, so everything around them is calm: one typeface, generous space, straight alignment and plain wording. The illustration appears only at the top, in "Who we are" and at the form. There are no cartoon people, emoji, sparkles or bouncing effects.

## 2. Confirm before launch

None of these stops the build. Each has a safe default until it's answered.

| Question | Used until then |
|---|---|
| Do clients get a report **every month**? | Yes. The owner's service list includes monthly financial statements and monthly reviews. |
| Which email address should receive enquiries? | The form says it isn't connected yet, and never pretends to send. |
| How soon will someone reply? | "We'll reply by email", with no time promised. |
| What web address will the site use? | A preview address. |
| Is there a logo? | Yes, supplied by the owner after the first build. Plum `#55144A` and red `#D81F40`, with white in place of plum on dark backgrounds. The "A" mark on white is the browser icon. |
| Any more real facts, such as the CPA's name and license number? | Left out. Nothing is invented. |

## 3. Colors

### Main colors

| Name | Code | Where it's used |
|---|---|---|
| Plum | #3a1637 | All main text, the dark section, footer, menu button |
| Sky | #bfe6f0 | Background of the top section and the form section |
| Cream | #fff1dc | Background of "What we do" |
| White | #ffffff | Background of "Common questions", report, form card |
| Blossom | #f6b9c6 | Background of "How it works" |
| Red | #c9342a | The main button, and the thin line above each service |
| Yellow | #ffd35c | The "Left over" highlight, keyboard focus on plum |

### Supporting colors

| Name | Code | Where it's used |
|---|---|---|
| Dark red | #a82a22 | Main button on hover, form error messages |
| Soft plum | #7a5a76 | Helper text and field borders, on white or cream only |
| Pale plum | #ecdce6 | Thin lines inside the report and questions |

### Illustration only

| Name | Code | Name | Code |
|---|---|---|---|
| Awning red | #e9503f | Peach wall | #f7a58c |
| Awning teal | #1f7a72 | Window | #9fdcd6 |
| Awning mauve | #8d4a6b | Window shine | #c9eeea |

### Rules

- Red means "press this". The only other place it appears is the thin line above each service. Never use it for headings.
- **Never put red text on sky.** Its contrast is 3.9 to 1, below the 4.5 needed for easy reading.
- No gradients, and no dark version. The site looks the same whatever the visitor's device setting.

### Measured contrast (4.5 is the minimum)

| Text on background | Contrast |
|---|---|
| Plum on white | 15.6 |
| Plum on cream | 14.0 |
| Plum on sky | 11.7 |
| Plum on yellow | 10.9 |
| Plum on blossom | 9.4 |
| White on plum | 15.6 |
| White on red button | 5.2 |
| White on dark red | 7.0 |
| Soft plum on white | 5.9 |

## 4. Typeface

**Gabarito**, for everything. It's rounded enough to be warm and sturdy enough to look serious. It's free for business use and is served from the site itself, so no visitor data goes to a font company. Fallback: Trebuchet MS, then any sans-serif.

| Use | Phone | Desktop | Weight | Line height |
|---|---|---|---|---|
| Main headline | 40px | 74px | 700 | 1.02 |
| Section heading | 32px | 42px | 700 | 1.08 |
| Item heading | 26px | 32px | 700 | 1.15 |
| Intro text | 18px | 20px | 400 | 1.45 |
| Body text | 17px | 17px | 400 | 1.55 |
| Buttons | 17px | 18px | 600 | 1.2 |
| Menu, form labels | 16px | 16px | 600 for labels, 400 for menu | 1.4 |
| Small notes | 14px | 14px | 400 | 1.45 |

- Sizes scale smoothly between phone and desktop.
- Sentence case everywhere. No all-capitals labels.
- Text lines stay under about 65 characters.
- Money uses equal-width digits so columns line up.

## 5. Layout

### The whole page

```
+--------------------------------------------------+
| Alore CS     What we do  How it works  Questions |  SKY
|                                   [Get in touch] |
|                                                  |
|              Know where your                     |
|              business stands                     |
|                [Get in touch]                    |
|  [Bakery] [Bike repair] [Florist] [Cafe]         |
+--------------------------------------------------+
|  You run the shop.          +----------------+   |  PLUM
|  We keep the books.         | Sample report  |   |
+--------------------------------------------------+
|  Bookkeeping                Accounting           |  CREAM
+--------------------------------------------------+
|  How it works                                    |  BLOSSOM
|  1 Tell us -------- 2 We set up ----- 3 See it   |
+--------------------------------------------------+
|  Common questions           Question 1        +  |  WHITE
|                             Question 2        +  |
+--------------------------------------------------+
|  Tell us about your         +----------------+   |  SKY
|  business                   | Enquiry form   |   |
|  [Alore CS shop]            +----------------+   |
+--------------------------------------------------+
|  Alore CS                   Links                |  PLUM
+--------------------------------------------------+
```

### Measurements

| Item | Phone | Desktop |
|---|---|---|
| Space at the page sides | 20px | 5% of the width, at least 32px |
| Widest content | full width | 1240px, centered |
| Space above and below a section | 56px | 96px |
| Gap between columns | 40px, stacked | 72px |
| Report and form cards | full width | up to 460px and 560px |

- Color bands always run edge to edge.
- Layout changes at **640px** (phone to tablet) and **1000px** (tablet to desktop).
- Spacing uses steps of 4px.

### Corners, lines and shadows

| Item | Value |
|---|---|
| Buttons | fully rounded |
| Report and form cards | 20px corners |
| Form fields | 12px corners, 1.5px soft plum border |
| "Left over" highlight | 10px corners |
| Line above each service | 2px red |
| Shadows | none; color bands do the separating |

## 6. Each section, with its wording


### 6.1 Menu

- **Left:** the logo, 54px tall on desktop and 40px on phones. Returns to the top.
- **Right:** What we do, Who we are, How it works, Questions, and a plum **Get in touch** button.
- Stays at the top while scrolling, on a solid sky background.
- **Under 1000px:** the name, the Get in touch button and a menu icon that opens a side panel with the four links. The panel closes when a link is chosen.
- The first item reached by keyboard is a hidden "Skip to content" link.

### 6.2 Top section (sky)

- **Headline:** Know where your business stands
- **Text:** Alore Consulting Services handles bookkeeping and accounting for small business owners, so your numbers are clear and up to date.
- **Button:** Get in touch (red, goes to the form)
- Centered text, with the street of shops across the full width below it.
- **On phones:** show only the Bakery and the Cafe, so they're large enough to enjoy.

### 6.3 What you get (plum)

- **Heading:** You run the shop. We keep the books.
- **Text:** Each month you get a plain report showing what came in, what went out and what was left over.
- **Right side:** the sample report.

| Your month, in one page | |
|---|---|
| Sales | $24,800 |
| Stock and supplies | −$9,300 |
| Wages | −$8,200 |
| Rent and other costs | −$3,100 |
| **Left over** (yellow highlight) | **$4,200** |

- **Always shown under it:** Sample report with made-up figures

### 6.4 What we do (cream)

Uses the owner's own wording, word for word, from `lib/content.ts`. It replaced two one-line descriptions.

- **Introduction:** heading and lead on the left, two paragraphs on the right; stacked on phones.
- **Our Services:** four groups in two columns, one column on phones. Each has a red line above it, a heading and a list with red tick marks.

Tax filing, payroll and other services aren't mentioned, because the firm hasn't said it offers them.

### 6.4a Who we are (plum)

Added at the owner's request after the first build. It sits between "What we do" and "How it works", and has its own menu link.

- **Heading:** Who we are
- **Lead, in item heading size:** Behind Alore Consulting Services is a CPA from California with over 25 years of experience.
- **Text:** CPA stands for certified public accountant. It's a license a state gives to accountants who pass a national exam and meet its education and experience requirements.
- **Picture:** an accountant's desk by a window with California hills and palm trees, in the same style and colors as the shops. On the right on desktop, below the text on phones.

### 6.5 How it works (blossom)

- **Heading:** How it works

| Step | Title | Text |
|---|---|---|
| 1 | Tell us about your business | Send the form with what you do and what you need help with. |
| 2 | We get your books in order | We agree what's needed, then collect and organize your records. |
| 3 | See where you stand | You get a clear report each month, in plain words. |

Each step has a white 72px circle with a plum line icon: a message, a folder and a chart. On desktop a plum line joins the circles; on phones the steps stack and the line runs down the left.

### 6.6 Common questions (white)

Heading on the left, questions on the right; stacked on phones. Each opens on a press, one at a time.

- **Heading:** Common questions

1. **What's the difference between bookkeeping and accounting?** Bookkeeping is recording what your business earns and spends. Accounting is using those records to show how the business is doing. You can ask us about either or both.
2. **What if my books are behind?** Tell us roughly how far behind they are. The first step is working out what's there and what's missing.
3. **What do I need to get started?** Only the form. Please don't send any documents yet. We'll tell you what's needed and how to share it.
4. **How much does it cost?** It depends on the size of your business and the state of your records. Tell us a little about both and we can talk about price before you commit to anything.

### 6.6a Closing (yellow)

The owner's wording, between the questions and the form, with a red "Get in touch" button.

### 6.7 Enquiry form (sky)

- **Heading:** Tell us about your business
- **Text:** Send us a few details and we'll reply by email.
- **Left side:** an "Alore Consulting Services" shop drawn in the same style as the others: white wall, red and white awning, and an "Open" sign on the door. It ends the page where it began, with the firm now on the same street as its clients. This is a new idea that wasn't in the mockup.
- **Right side:** the form, on a white card. **On phones** the form comes right after the text, and the shop goes below it.

| Field | Required | Error message |
|---|---|---|
| Your name | Yes | Enter your name |
| Email | Yes | Enter an email address, like name@example.com |
| Business name | Yes | Enter your business name |
| Phone (optional) | No | none |
| What do you need help with? (large box, up to 2,000 characters) | Yes | Tell us what you need help with |

- **Note above the button:** Please don't include tax IDs, bank details or documents.
- **Button:** Send enquiry

| What happens | What the visitor sees |
|---|---|
| Sending | Button reads "Sending…" and can't be pressed twice |
| Sent | The form is replaced by: **Thanks, we've got your enquiry.** We'll reply to the email address you gave. |
| Something is missing | Messages appear under the fields, and the first one is selected |
| It couldn't be sent | "Your enquiry wasn't sent. Check your connection and try again." Everything typed stays in place. |
| Not connected yet | "This form isn't connected yet, so nothing was sent." |

### 6.8 Footer (plum)

- **Left:** the white logo, 240px wide. Bookkeeping and accounting for small business owners.
- **Right:** the four menu links and Get in touch.
- **Bottom:** © and the current year, Alore Consulting Services.
- The firm's email, phone and address go here once supplied.

## 7. Movement

| Where | What moves | Length |
|---|---|---|
| Top section, once on load | The four awnings roll down, left to right | 0.5 seconds each, starting 0.12 seconds apart |
| Report, once when first seen | The $4,200 counts up | 1 second |
| How it works, once when first seen | The line draws from step 1 to step 3 | 1.2 seconds |
| Buttons, links, questions, side menu | Quick response to the visitor | 0.2 seconds |

- Nothing loops, and nothing else fades or slides in.
- Visitors who ask their device for less motion see everything in its finished state.
- All words and figures are in the page from the start, so they show even if scripts fail.

## 8. Component sources

| Part | Source | What changes |
|---|---|---|
| Buttons | shadcn/ui Button | Fully rounded, site colors |
| Phone menu | shadcn/ui Sheet | Sky background, plum text |
| Questions | shadcn/ui Accordion | Larger text, pale plum lines, plus and minus icons |
| Form | shadcn/ui Field, Label, Input, Textarea | Rounded fields, site error color |
| $4,200 count-up | Magic UI Number Ticker | Adjusted so $4,200 is in the page before it runs |
| Line between steps | Magic UI Animated Beam | Solid plum, runs once |
| Icons | Untitled UI icons | Plum, 2px lines |
| Shops, report, layout | Made for Alore Consulting Services | From the approved mockup |

All three sources use the MIT license, which allows business use. Everything takes its color, type and corners from sections 3 to 5, so the page reads as one design.

## 9. Building it

| Choice | Decision |
|---|---|
| Framework | Next.js 16, exported as plain files (no server to run) |
| Language | TypeScript, React 19 |
| Styling | Tailwind CSS 4, with the colors and sizes above as named tokens |
| Font | `@fontsource-variable/gabarito` |
| Form delivery | Formspree, which forwards each enquiry to the firm's inbox. Its address is set in `NEXT_PUBLIC_FORM_ENDPOINT`. |
| Spam | A hidden field that only bots fill in, plus Formspree's filter |
| Preview hosting | GitHub Pages, at `/alorecs`, hidden from search engines |
| Launch hosting | Cloudflare Pages recommended. GitHub says Pages isn't meant for running a business site. The same files work on either. |
| Analytics and cookies | None, so no cookie banner is needed |

### Files

```
app/layout.tsx         page title, description, font
app/page.tsx           puts the sections in order
app/globals.css        all color, type and spacing tokens
components/sections/   header, hero, report, services, steps,
                       questions, contact, footer
components/street/     shop.tsx and street.tsx (the drawings)
components/ui/         components from the libraries
lib/content.ts         every word on the page, in one place
lib/enquiry.ts         form checks and sending
```

Each shop is drawn by one `shop.tsx` that takes a name, colors, height and window display. The Alore Consulting Services shop reuses it.

### Search and sharing

- **Page title:** Alore Consulting Services | Bookkeeping and accounting for small businesses
- **Description:** Alore Consulting Services handles bookkeeping and accounting for small business owners, so your numbers are clear and up to date.
- **Sharing image:** the headline above the street, 1200 by 630.
- **Tab icon:** a red and white awning on plum.

## 10. Ready when

- [ ] It matches the mockup at 1280px, and works at 360, 390, 768 and 1440px with no sideways scrolling.
- [ ] All wording matches section 6.
- [ ] Every link, question, menu and form result in section 6 works by mouse, touch and keyboard.
- [ ] A clear focus ring shows on every control: plum on light backgrounds, yellow on plum.
- [ ] Buttons, menu links and fields are at least 44px tall.
- [ ] Automated accessibility checks (axe) find no problems.
- [ ] Lighthouse scores at least 95 for performance, accessibility, best practices and search on a phone.
- [ ] It's checked in current Chrome, Safari and Firefox engines.
- [ ] Before launch: a real enquiry arrives in the firm's inbox, and section 2 is answered.

## 11. Approaches considered

| Decision | Chosen | Not chosen, and why |
|---|---|---|
| Structure | **One page** | Several pages: Services and About would be thin with what we know now. A website builder: can't make proper use of the component libraries. |
| Look | **Main Street** | Sorted (blue, receipts becoming a report) and Private office (green and pink): both more formal, but they don't show the clients themselves. |
| Main action | **Enquiry form** | Booking a call: needs someone to keep a calendar up to date. |

**Alore Consulting Services chose:** the audience, the one-page structure, the Main Street look, the enquiry form and the use of component libraries.

**Proposed here, open to change:** everything else, including the wording, the exact measurements, the movement, the Alore Consulting Services shop beside the form, and the technical choices.

## 12. Reference files

- `assets/main-street-mockup.png`: the approved mockup. Where it differs from this plan, this plan wins.
- `assets/main-street-street.svg`: the shop drawings, to split into `shop.tsx`.
