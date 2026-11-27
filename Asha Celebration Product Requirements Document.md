# Asha Celebration: Product Requirements Document

Version 1.0 | Showcase landing page | Next.js frontend, Supabase Edge Functions, no payments, no custom backend

## 1. Overview

### 1.1 Product summary

Asha Celebration is a venue business with three offerings: a Marriage Lawn, a Party Lawn and a Hotel. This product is a single, high-end, animated landing page that presents the business, builds trust and converts visitors into enquiries (a form submission, a call or a WhatsApp message). It is a showcase, not a booking system.

### 1.2 What changed from the earlier architecture

| Area | Earlier plan | This PRD |
| --- | --- | --- |
| Backend | NestJS or Next server with Prisma | None. Only Supabase Edge Functions |
| Payments | Razorpay, installments, GST billing | Removed completely |
| Booking engine | Live calendar, holds, double-booking locks | Removed. Replaced by an enquiry form |
| Admin panel | Full ERP-style panel | Removed from v1. Owner reads enquiries in the Supabase dashboard and by email |
| Hotel | Room inventory and checkout | Room showcase only, with a call or enquiry action |
| Site | Multi-page application | One landing page with anchored sections |
| Focus | Operations | Visual quality, motion, speed and lead capture |

### 1.3 Goals

1. Present the three venues with a premium, modern, calm visual identity.
2. Make every section feel alive through scroll-triggered motion, without hurting speed or accessibility.
3. Convert visitors into enquiries with the fewest possible steps.
4. Work flawlessly on phones, since most Indian wedding research happens on mobile.
5. Keep running cost near zero and maintenance close to nothing.

### 1.4 Non-goals

Online booking or availability, payments, user accounts, an admin dashboard, a blog or CMS, channel managers, and any multi-page deep content in v1.

### 1.5 Success metrics

| Metric | Target |
| --- | --- |
| Enquiry conversion (visitors to submitted form, call tap or WhatsApp tap) | 3 percent or higher |
| Lighthouse mobile: Performance, Accessibility, Best Practices, SEO | 90, 100, 100, 100 |
| Largest Contentful Paint (4G mobile) | under 2.5 s |
| Cumulative Layout Shift | under 0.05 |
| Interaction to Next Paint | under 200 ms |
| Median scroll frame rate on a mid-range Android phone | 55 fps or higher |
| Form submission success rate | above 99 percent |

## 2. Users and use cases

| Persona | Who they are | What they need | Primary action |
| --- | --- | --- | --- |
| Wedding family | Couple or parents planning a wedding | Photos of the lawn, capacity, feel, proof of quality | Send enquiry or call |
| Party host | Birthday, anniversary or kitty organiser | A smaller, friendlier space, quick answer | WhatsApp |
| Visiting guest | Relative from another city needing rooms | Room photos, amenities, location | Call or enquiry |
| Corporate planner | Books offsites and events | Professionalism, capacity, contact | Enquiry |
| Owner | Runs the business | Leads arriving reliably and instantly | Reads email or dashboard |

Key journey: land on hero, feel the brand in 5 seconds, scroll through the venues, look at the gallery, read the FAQ, send an enquiry in under 30 seconds.

## 3. Scope

**In scope:** one responsive landing page, English and Hindi, animated bento sections, gallery with lightbox, enquiry form via Edge Function, email notification to the owner, WhatsApp and call shortcuts, SEO, analytics, accessibility.

**Out of scope for v1:** payments, availability calendar, login, admin UI, blog. Candidates for v2: a small owner dashboard, a Supabase-backed gallery manager, a testimonial form.

## 4. Page structure

| # | Section | Purpose | Layout | Scroll behaviour |
| --- | --- | --- | --- | --- |
| 1 | Navigation | Orientation and quick action | Floating bar | Shrinks and gains a border on scroll, hides on scroll down, returns on scroll up |
| 2 | Hero | Emotion and first impression | Full viewport, media plus type | Media scales slowly, headline reveals line by line |
| 3 | Statement | Set the brand voice | One large paragraph | Words fade from muted to ink as you scroll |
| 4 | Venues | Show the three offerings | Bento grid | Tiles stagger in, image parallax inside tiles |
| 5 | Experience | Tell the story of a celebration | Pinned storytelling | Pinned panel, images and captions change with progress |
| 6 | Why Asha | Build trust through facts | Bento grid | Counters count up once |
| 7 | Gallery | Visual proof | Horizontal scroll rail plus lightbox | Vertical scroll drives horizontal movement on desktop |
| 8 | Stay | Present the hotel rooms | Bento of room tiles | Hover and tap reveal amenities |
| 9 | Occasions | Show the event types handled | Interactive tabs or accordion | Image crossfade on change |
| 10 | Process | Reduce enquiry anxiety | Four-step vertical timeline | Line draws as you scroll |
| 11 | Testimonials | Social proof | Large quote slider | Auto advance paused on hover |
| 12 | FAQ | Remove doubts, help SEO | Accordion | Smooth height animation |
| 13 | Contact | Convert | Split: form and details with map | Form fields reveal in sequence |
| 14 | Footer | Close and navigate | Four columns | Large wordmark reveal |

Sections 6 and 11 render only when real data exists. See the content policy in section 11.

## 5. Detailed section specifications

### 5.1 Navigation

- Left: wordmark in the display serif. Centre: anchor links (Venues, Experience, Gallery, Stay, Contact). Right: language switch (EN / हिंदी) and a primary button 'Plan your event'.
- Floating, inset 12 px from the edges, rounded 999 px, translucent ivory with backdrop blur and a 1 px hairline border. No shadow.
- Active link follows the section in view (IntersectionObserver), shown as a small underline that slides between links.
- Mobile: a compact bar with wordmark and a menu button. The menu opens a full-screen sheet with large type, staggered link entrance, the language switch and call and WhatsApp buttons at the bottom.
- Focus is trapped in the open menu, Escape closes it.

### 5.2 Hero

- Full height (100 svh). Background is a short, silent, looping video of the venue (WebM and MP4, under 3 MB, poster image shown first). If the video is not ready, the poster is used. If the user prefers reduced motion or has data saver, the poster only.
- Left-aligned headline in the display serif, very large, with one italic accent word. Sub-line of one sentence. Two buttons: 'Plan your event' (filled) and 'Explore venues' (outlined).
- A thin strip at the bottom with three quiet facts only if real data exists (for example guest capacity, years of service).
- Motion: headline lines slide up from a mask on load, video scales from 1.08 to 1.0 over the first scroll viewport, a small scroll cue fades out after the first scroll.
- Overlay is a flat tonal wash for legibility, not a heavy gradient.

### 5.3 Statement

A 40 to 60 word brand statement set in large type. Each word starts at 20 percent opacity and moves to full ink as the section crosses the viewport (scrubbed). Content is supplied by the client. If missing, the section is hidden.

### 5.4 Venues bento

Three primary tiles plus two supporting tiles on a 12-column grid.

```
Desktop (12 columns, row height 160 px, gap 16 px)
+---------------------------+--------------+----------+
|                           |  Party Lawn  |  Hotel   |
|      Marriage Lawn        |  (6 x 3)     | (3 x 2)  |
|        (6 x 5)            |              +----------+
|                           |              | Capacity |
|                           +--------------+ stat     |
|                           | Short copy   | (3 x 1)  |
+---------------------------+--------------+----------+
```

- Each tile: full-bleed image, a flat tonal overlay, venue name, one line of copy, a circular arrow button that scrolls to the matching detail section or opens the enquiry form pre-filled with that venue.
- Hover (desktop): image scales to 1.04 over 700 ms, arrow button rotates 45 degrees and fills with the accent. Tap (mobile): the same state change on press.
- Radius 28 px. Borders 1 px hairline. No shadows.
- Tablet: two columns, Marriage Lawn spans both. Mobile: single column, tiles at 4:5 ratio.

### 5.5 Experience (pinned story)

- A pinned viewport with a large image on one side and text on the other. Scroll progress advances through five moments: Arrival, Mandap, Dining, Celebration, Stay.
- A thin progress rail with five ticks shows the position. The image crossfades with a slight vertical clip reveal, the caption slides up.
- Mobile: pinning is disabled and moments appear as stacked cards with their own reveal, to avoid scroll-jacking on touch devices.

### 5.6 Why Asha bento

- Tiles of mixed size holding one number, one phrase, one icon tile and one image tile. Examples of allowed content: capacity, years, events hosted, parking, power backup. Every figure must be supplied and approved by the client.
- Counters animate from 0 once when 40 percent visible, 1.4 s, ease-out. Tiles use tonal surfaces (ivory, champagne, sage) and a hairline border. One tile uses the dark accent to create rhythm.

### 5.7 Gallery

- Desktop: a horizontal rail pinned while the user scrolls vertically. Images have varied aspect ratios and slight vertical offsets for an editorial feel.
- Mobile and tablet: native horizontal swipe with scroll snap, no pinning.
- Filter chips: All, Decor, Stage, Dining, Stay. Filtering uses a layout animation.
- Lightbox: native dialog element, keyboard arrows, swipe, Escape, focus return. Images load progressively with a blur placeholder.

### 5.8 Stay (hotel)

- A bento of room tiles (for example a large feature room, two medium rooms, an amenities tile and a tile with check-in and check-out times).
- Each room tile shows photo, name, bed type and three amenity chips. On hover or tap an overlay slides up with more detail and an 'Enquire' button that pre-fills the form with the room name.
- Prices are not shown unless the client chooses to publish them. There is no booking or availability.

### 5.9 Occasions

- A vertical list of occasions (Wedding, Engagement, Reception, Birthday, Anniversary, Corporate, Kitty). Selecting one swaps the large image and a short description. On mobile it becomes an accordion.
- Each occasion has a text link that opens the enquiry form with that event type selected.

### 5.10 Process

Four steps: Enquire, Visit, Plan, Celebrate. A vertical line draws as the section scrolls (SVG stroke offset). Each step fades up when reached. Copy must be factual about how the business really works.

### 5.11 Testimonials

Large pull-quote with the name and event type. Dots or arrows to navigate, swipe on touch, autoplay at 7 s paused on hover or focus. Only genuine, permitted testimonials. Hidden if none.

### 5.12 FAQ

Accessible accordion built from details elements or the disclosure pattern. Height animates smoothly. Questions are written by the client (timings, capacity, outside catering, parking, decoration policy). FAQ content also outputs FAQ structured data.

### 5.13 Contact and enquiry form

Two columns on desktop (details left, form right), stacked on mobile.

**Left:** address, phone, WhatsApp, email, opening hours, an embedded map placeholder (static map image with an 'Open in Maps' link to avoid heavy third-party scripts), and a social links row.

**Form fields:**

| Field | Type | Rules |
| --- | --- | --- |
| Name | Text | Required, 2 to 80 characters |
| Mobile | Tel | Required, Indian mobile, 10 digits starting 6 to 9 |
| Interested in | Segmented choice | Marriage Lawn, Party Lawn, Hotel, Not sure |
| Event type | Select | Optional, changes with the choice above |
| Event date | Date | Optional, not in the past |
| Guests | Number | Optional, 1 to 10000 |
| Message | Textarea | Optional, up to 1000 characters |
| Hidden honeypot | Text | Must stay empty |
| Bot check | Cloudflare Turnstile | Invisible mode |

**States:** idle, validating inline (on blur), submitting (button shows a progress indicator and is disabled), success (form collapses into a thank-you panel with a prefilled WhatsApp button and the reference number), error (clear message and retry, entered data preserved), rate limited (friendly wait message).

The form also appears as a slide-over panel opened from any 'Plan your event' button, so the user never has to scroll to convert.

### 5.14 Footer

Maroon-dark or ink surface, large wordmark that reveals on scroll, four columns (brand note, quick links, contact, social), legal line and a link to the privacy note.

### 5.15 Persistent actions

- Mobile sticky bottom bar with three buttons: Call, WhatsApp, Enquire. It hides while the keyboard is open and while the contact form is in view. Includes safe-area padding.
- Desktop shows a compact floating 'Enquire' pill after the hero.

## 6. Design system

### 6.1 Principles

Calm, editorial, spacious. Content first, photography first. One accent colour. Depth is created with colour, borders and spacing, never with shadows. No emojis anywhere, including copy, buttons and alt text. Icons are consistent 1.5 px line icons.




Contrast: ink on ivory and white on garnet both exceed 7:1. Stone on ivory is at least 4.5:1 for body text. Tokens are defined once as CSS variables so the palette can be changed in one file.

### 6.3 Typography

- Display: a refined serif such as Fraunces or Cormorant Garamond, weights 400 to 600, with italic for accent words.
- Body and UI: a clean humanist sans such as Manrope or DM Sans.
- Hindi: Noto Serif Devanagari for headings, Noto Sans Devanagari for body, with line height 1.7.
- Fluid scale using clamp: display 44 to 120 px, h2 32 to 64 px, h3 22 to 32 px, body 16 to 18 px, small 13 to 14 px, eyebrow 12 px uppercase with 0.2 em tracking.
- Maximum two families per language. Fonts loaded with next/font, swap display, subsetted.

### 6.4 Layout, spacing and shape

- Container max width 1280 px, side padding 20 px mobile, 32 px tablet, 48 px desktop.
- Spacing scale on a 4 px base: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128. Section padding 80 px mobile, 144 px desktop.
- Radius: 12 px (inputs), 20 px (small cards), 28 px (bento tiles), 999 px (buttons and chips).
- Borders: 1 px hairline. Bento gap: 12 px mobile, 16 px desktop.

### 6.4.1 Depth without shadows

No box shadows, no drop shadows, no black glows. Hierarchy comes from: surface colour steps (ivory, paper, sage, champagne, ink), 1 px borders, scale and position changes on hover, and a subtle border colour shift to garnet on focus. If a floating element needs separation (the navigation bar), use a translucent fill plus a hairline border.

### 6.5 Components

- **Button:** pill, 48 px minimum height. Primary garnet on white text, secondary hairline outline, ghost text with arrow. Hover: fill slides in from the left over 300 ms. Focus: 2 px garnet outline with 2 px offset.
- **Bento tile:** radius 28 px, overflow hidden, optional image with a flat overlay, eyebrow, title, short text, optional arrow control.
- **Chip:** pill, hairline border, selected state filled with ink.
- **Input:** 52 px height, paper fill, hairline border, label above, error text below in garnet with an icon and text (never colour alone).
- **Accordion, dialog, tabs:** built with accessible primitives (Radix UI or native elements).
- **Image:** always next/image with explicit aspect ratio, blur placeholder and descriptive alt text.

## 7. Motion and scroll triggers

### 7.1 Principles

Motion explains structure and adds delight, never blocks reading. One primary easing curve cubic-bezier(0.22, 1, 0.36, 1). Standard durations: micro 200 ms, reveal 700 ms, scene 1000 ms. Only transform and opacity are animated. No animation loops that distract from reading.

### 7.2 Tooling

| Need | Tool |
| --- | --- |
| Smooth, momentum scrolling | Lenis (disabled for reduced motion and on touch if it hurts native feel) |
| Scrubbed, pinned, horizontal scenes | GSAP with ScrollTrigger |
| Component enter, hover, layout and presence animation | Motion (Framer Motion) |
| In-view detection for simple reveals | IntersectionObserver through Motion's whileInView |

### 7.3 Animation catalogue

| Element | Trigger | Effect | Detail |
| --- | --- | --- | --- |
| Hero headline | Page load | Masked line reveal | 0.9 s, 80 ms stagger |
| Hero media | Scroll 0 to 100 percent of hero | Scale 1.08 to 1.0 and slight upward drift | Scrubbed |
| Statement words | Section scroll | Opacity 0.2 to 1 per word | Scrubbed |
| Bento tiles | Enter viewport at 15 percent | Fade up 24 px | Stagger 80 ms, once |
| Tile images | Scroll | Parallax 6 percent | Scrubbed, transform only |
| Experience scene | Pinned, 5 steps | Crossfade and clip reveal | Pin length 400 vh |
| Counters | 40 percent visible | Count to value | 1.4 s, once |
| Gallery rail | Pinned vertical scroll | Horizontal translate | Desktop only |
| Process line | Section scroll | SVG stroke draw | Scrubbed |
| Buttons | Hover | Fill slide and arrow nudge | 300 ms |
| Navigation | Scroll direction | Hide and show | 250 ms |
| Accordion | Toggle | Height and chevron rotate | 300 ms |
| Footer wordmark | Enter viewport | Rise from mask | 1 s |

### 7.4 Accessibility and performance of motion

- prefers-reduced-motion: no parallax, no pinning, no smooth scroll, reveals become simple fades or instant.
- Pinned and horizontal scenes are desktop only (width 1024 px and above, fine pointer). Touch devices get native scrolling.
- Use will-change sparingly, kill ScrollTriggers on unmount, refresh after fonts and images load, avoid layout thrash.
- Animation code is dynamically imported below the fold so the first paint is not blocked.
- Content must be fully readable if JavaScript animation fails.

## 8. Responsiveness

| Breakpoint | Width | Behaviour |
| --- | --- | --- |
| xs | 360 to 479 px | Single column, 4:5 tiles, sticky bottom action bar |
| sm | 480 to 767 px | Single column, larger type |
| md | 768 to 1023 px | Two-column bento, swipe gallery, no pinning |
| lg | 1024 to 1439 px | Full bento, pinned scenes enabled |
| xl | 1440 px and up | Wider margins, max container 1280 px, larger display type |

Rules: design mobile first, use fluid type and spacing, use container-friendly units, support portrait and landscape, minimum tap target 44 by 44 px, no horizontal page scroll at any width from 320 px, test on iOS Safari (including the dynamic toolbar, use svh and dvh units), Chrome Android and desktop Chrome, Safari, Firefox and Edge.

## 9. Technical architecture

### 9.1 Overview

```
Visitor browser
   |
   |  static HTML, CSS, JS, images (CDN)
   v
Next.js site (App Router, static generation) on Vercel or Cloudflare Pages
   |
   |  POST /functions/v1/submit-enquiry (HTTPS, JSON)
   v
Supabase Edge Function: submit-enquiry (Deno)
   |-- validate with Zod
   |-- verify Turnstile token
   |-- check honeypot and rate limit
   |-- insert row into Postgres (service role)
   v
Supabase Postgres: enquiries (RLS on, no public policies)
   |
   |  Database webhook on insert
   v
Supabase Edge Function: notify-enquiry
   |-- send email to owner (Resend)
   v
Owner inbox, plus Supabase dashboard table view
```

There is no server of our own. The Next.js project is entirely static at runtime.

### 9.2 Stack

| Layer | Choice | Reason |
| --- | --- | --- |
| Framework | Next.js (App Router), TypeScript strict | Static generation, image optimisation, strong ecosystem |
| Styling | Tailwind CSS with CSS variable tokens | Fast, consistent, small output |
| Animation | Motion, GSAP and ScrollTrigger, Lenis | See section 7 |
| UI primitives | Radix UI | Accessible dialog, accordion, tabs |
| Forms | React Hook Form and Zod | Shared validation schema with the Edge Function |
| i18n | next-intl, English and Hindi | Locale routes and translated content |
| Icons | Lucide, line style | Consistent, tree-shakable |
| Database | Supabase Postgres | Enquiry storage |
| Server logic | Supabase Edge Functions (Deno, TypeScript) | Only server-side code in the product |
| Email | Resend | Free tier is enough |
| Bot protection | Cloudflare Turnstile | Free, privacy friendly |
| Hosting | Vercel or Cloudflare Pages | Global CDN |
| Analytics | Plausible or GA4 | Conversion tracking |
| Monitoring | Sentry (frontend) and Supabase function logs | Error visibility |

### 9.3 Project structure

```
src/
  app/[locale]/page.tsx        landing page composition
  app/[locale]/layout.tsx      fonts, metadata, providers
  components/sections/         Hero, Venues, Experience, Gallery ...
  components/ui/               Button, BentoTile, Chip, Input, Dialog
  components/motion/           Reveal, Parallax, Counter, ScrollScene
  content/site.ts              all business content, English and Hindi
  lib/enquiry-schema.ts        shared Zod schema
  lib/analytics.ts             event helpers
  styles/tokens.css            design tokens
supabase/
  functions/submit-enquiry/
  functions/notify-enquiry/
  migrations/
```

### 9.4 Content model

All text, links and media references live in one typed file, content/site.ts, with English and Hindi fields. No business data is hard-coded inside components. Any value that is not yet supplied is marked TODO and the section that depends on it is hidden automatically. A build-time check fails if a visible string still contains a TODO marker when the production flag is on.

### 9.5 Database

```sql
create table public.enquiries (
  id          uuid primary key default gen_random_uuid(),
  ref         text unique not null,
  name        text not null,
  phone       text not null,
  interest    text,
  event_type  text,
  event_date  date,
  guests      int,
  message     text,
  locale      text default 'en',
  source      text,
  ip_hash     text,
  status      text not null default 'new',
  created_at  timestamptz not null default now()
);

create table public.rate_limits (
  key         text primary key,
  hits        int not null default 1,
  window_start timestamptz not null default now()
);

alter table public.enquiries   enable row level security;
alter table public.rate_limits enable row level security;
-- No policies are created. The anon key can neither read nor write.
-- Only Edge Functions using the service role key can access these tables.
```

The owner changes the status field (new, called, visited, confirmed, lost) directly in the Supabase table editor. IP addresses are stored only as a salted hash.

### 9.6 Edge Function: submit-enquiry

| Item | Specification |
| --- | --- |
| Method and path | POST /functions/v1/submit-enquiry |
| CORS | Allows only the production and preview site origins |
| Auth | Public function. Abuse is controlled by Turnstile, honeypot and rate limit |
| Request body | name, phone, interest, eventType, eventDate, guests, message, locale, turnstileToken, website (honeypot) |
| Validation | Zod schema identical to the frontend. Phone matches ^\[6-9\]\[0-9\]{9}$. Date not in the past. Text trimmed and length limited |
| Bot checks | Reject if honeypot is filled. Verify Turnstile token with Cloudflare |
| Rate limit | Maximum 5 requests per IP hash per 10 minutes, stored in rate\_limits |
| Action | Generate a reference such as AC-7K2QXM, insert into enquiries using the service role, return the reference |
| Success response | 200 with ok true and ref |
| Error responses | 422 with field errors, 429 too many requests, 400 bot check failed, 500 generic |
| Logging | Log status and error type only, never names or phone numbers |

### 9.7 Edge Function: notify-enquiry

Triggered by a Supabase database webhook on insert into enquiries. Sends a formatted email to the owner through Resend with name, phone (as a tap-to-call link), interest, date, guests and message, plus a tap-to-WhatsApp link prefilled with a reply. If the email fails, the function retries up to three times with backoff and records the failure in the logs. An optional second recipient (manager) is configured by environment variable.

### 9.8 Environment variables

| Variable | Where | Visibility |
| --- | --- | --- |
| NEXT\_PUBLIC\_SUPABASE\_URL | Frontend | Public |
| NEXT\_PUBLIC\_SUPABASE\_ANON\_KEY | Frontend (only to call the function) | Public |
| NEXT\_PUBLIC\_TURNSTILE\_SITE\_KEY | Frontend | Public |
| SUPABASE\_SERVICE\_ROLE\_KEY | Edge Functions secrets | Secret |
| TURNSTILE\_SECRET\_KEY | Edge Functions secrets | Secret |
| RESEND\_API\_KEY | Edge Functions secrets | Secret |
| OWNER\_EMAIL | Edge Functions secrets | Secret |
| IP\_HASH\_SALT | Edge Functions secrets | Secret |

The service role key never appears in frontend code, repository or logs.

### 9.9 SEO

Server-rendered metadata per locale, canonical and hreflang tags, Open Graph and Twitter images, sitemap and robots, JSON-LD for LocalBusiness, EventVenue and Hotel (placeholder fields omitted), FAQPage structured data from the FAQ section, descriptive alt text, semantic headings (one h1), fast loading, and a Google Business Profile that links to the site.

### 9.10 Analytics events

enquiry\_open, enquiry\_submit, enquiry\_success, enquiry\_error, call\_click, whatsapp\_click, gallery\_open, language\_switch, section\_view (for each main section). No personal data is sent to analytics.

## 10. Non-functional requirements

**Performance:** initial JavaScript under 170 KB gzipped on first load, animation libraries lazy loaded, images in AVIF and WebP with responsive sizes, hero video under 3 MB with a poster, fonts subsetted, no layout shift from media or fonts, static generation with CDN caching.

**Accessibility (WCAG 2.2 AA):** semantic landmarks, keyboard access to everything, visible focus, skip link, labels on every field, error messages tied to inputs, focus management in dialogs and menus, alt text, reduced motion support, no colour-only meaning, minimum contrast 4.5:1, screen reader tested on VoiceOver and TalkBack.

**Security:** HTTPS only, strict security headers (CSP, X-Content-Type-Options, Referrer-Policy, Permissions-Policy), row level security on all tables, no secrets in the browser, server-side validation of every input, rate limiting and bot protection on the only write endpoint.

**Privacy:** a short privacy note stating what the form collects and why, data used only to respond to the enquiry, retention period agreed with the client (suggested 12 months), a way to request deletion by email, no third-party marketing trackers without consent.

**Reliability:** form failure never loses user input, a visible fallback (call and WhatsApp) is shown on any error, uptime follows the hosting providers.

**Browser support:** the last two versions of Chrome, Safari, Firefox and Edge, iOS 15 and above, Android 9 and above.

## 11. Content requirements

The site must never contain invented facts. The client supplies the following, and every missing item is shown as a placeholder or hides its section.

| Item | Needed from client |
| --- | --- |
| Brand | Final name spelling, logo files, tagline |
| Contact | Phone, WhatsApp, email, address, map link, opening hours, social links |
| Venues | Capacity, area, rules, parking, facilities, for each venue |
| Hotel | Room types, bed types, amenities, check-in and check-out times |
| Photography | 25 to 40 professional photos (decor, mandap, dining, rooms, exterior at dusk), plus a 10 to 15 second hero video and a short drone clip if available |
| Proof | Real testimonials with permission, genuine statistics, awards if any |
| FAQ | 8 to 12 real questions and answers |
| Copy | Brand statement and one line per venue, in English and Hindi |
| Legal | Privacy note text, any terms the client wants displayed |

Tone of copy: warm, specific and human. Avoid generic superlatives. No emojis.

## 12. Quality assurance and acceptance criteria

**Functional**

1. All sections render with real content and hide cleanly when data is missing.
2. Submitting a valid form stores one row and sends one email to the owner within 30 seconds.
3. Invalid input shows inline errors in the active language.
4. Honeypot submissions and failed Turnstile checks are rejected and not stored.
5. The sixth submission from one IP within 10 minutes is rejected with a friendly message.
6. Call and WhatsApp buttons open the correct number on mobile.
7. Language switch preserves the scroll position and form data.

**Visual and motion**

1. No shadows, no emojis, one accent colour, tokens used everywhere.
2. Bento grids match the specified layouts at every breakpoint.
3. Every scroll trigger in section 7.3 behaves as described and is disabled under reduced motion.
4. No horizontal scroll from 320 px to 1920 px.

**Quality gates**

1. Lighthouse mobile scores meet section 1.5.
2. Automated accessibility checks (axe) report zero serious issues.
3. Cross-browser pass on the supported list.
4. Real-device test on at least one low-end Android phone and one iPhone.
5. Security review confirms RLS is on, no secrets in the bundle and CORS is restricted.

## 13. Delivery plan

| Phase | Duration | Output |
| --- | --- | --- |
| 0. Discovery | 3 to 4 days | Content collection, photo shoot plan, moodboard approval |
| 1. Design | 1 to 1.5 weeks | Design tokens, bento layouts, key screens on mobile and desktop, motion storyboard |
| 2. Frontend build | 2 weeks | All sections, responsive behaviour, animations, bilingual content wiring |
| 3. Supabase | 3 to 4 days | Database, RLS, both Edge Functions, email, Turnstile |
| 4. Polish and QA | 1 week | Performance tuning, accessibility pass, device testing, bug fixing |
| 5. Launch | 2 to 3 days | Domain, SSL, analytics, Search Console, Google Business link |

Total: about 5 to 6 weeks for one designer-developer, faster with a small team.

## 14. Running cost (estimate)

| Service | Plan | Cost |
| --- | --- | --- |
| Hosting | Vercel or Cloudflare free tier | 0 |
| Supabase | Free tier (upgrade to Pro before launch to avoid project pausing) | 0 to about 25 USD per month |
| Resend | Free tier | 0 |
| Turnstile | Free | 0 |
| Domain | Yearly | Client dependent |

## 15. Risks and mitigations

| Risk | Impact | Mitigation |
| --- | --- | --- |
| Weak or missing photography | Site looks generic regardless of design | Professional shoot is a launch dependency |
| Heavy animation slows low-end phones | Poor experience, lower conversion | Desktop-only pinning, transform-only animation, performance budget, device testing |
| Spam through the form | Noise in leads, cost | Turnstile, honeypot, rate limit, RLS |
| Free Supabase project pauses | Form stops working | Use Pro plan at launch, or a weekly keep-alive and uptime monitor |
| Content delays from client | Schedule slips | Placeholder-driven build, content checklist with deadlines |
| Invented or unverified claims | Trust and legal risk | Content policy in section 11, client sign-off |

## 16. Open questions for the client

1. Final colour direction: warm garnet and ivory (proposed) or a different palette?
2. Should prices or starting rates be shown, or only on enquiry?
3. Which email and WhatsApp number receive enquiries, and should there be a second recipient?
4. Is Hindi required at launch, and is any other language needed?
5. Who will update content after launch, and is a simple owner dashboard wanted in v2?
6. Retention period for enquiry data and the wording of the privacy note.
7. Domain name and existing Google Business Profile and social accounts.
