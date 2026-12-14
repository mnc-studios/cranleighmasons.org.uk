# Cranleigh Lodge website — redesign notes

Branch: `redesign` · intended for review and merge into `main` once you've looked it over. The old `main` is untouched.

## What changed, by page

### Site-wide

- Shared chrome in every page's HTML: a light header with a wordmark + arch-mark + 6 links + a gold "Contact us" button, and a dark footer with "We meet at", page links, enquiry email and a muted copyright row. Duplicated on purpose so pages work without JS.
- Mobile header shows a burger that opens a full-screen navy overlay with focus trap, Esc to close, and body scroll lock. `aria-current="page"` on the active nav item.
- Header compacts after 60px of scroll (box-shadow, slightly shorter).
- Shared `assets/css/site.css` with a tiny design system: `--navy`, `--gold`, `--gold-dark` (AA-safe for small text on white), `--ink-tile`, `--serif` (Fraunces), `--sans` (Inter). The site has no build step, no framework and no external JS beyond the vendor-free `site.js`.
- Chequer band — a thin tessellated-pavement row in black and white — separates the hero from the body on every page. On the home hero only, a chequer wave flips each tile in from the left on view.
- Signature moments live only on pages where they belong: the arch reveal, pillars and principles, quote-reads-itself, odometer facts and journey teaser on `/`; the horizontal pinned timeline on `/lodge/`; the journey rail on `/joining/`.
- Prefers-reduced-motion disables every scroll-driven, IntersectionObserver-driven, and `requestAnimationFrame`-driven effect. Each one falls back to its final, visible state.
- Organization JSON-LD on every page (logo, URL, same-as UGLE and Province of Surrey). `address` is a TODO pending the postcode.
- Canonical URL on every page. `sitemap.xml`, `robots.txt`, `CNAME` with `cranleighmasons.org.uk`, `.nojekyll`.

### `/` (Home)

- New navy hero with an **arch reveal** — a Hogarthian masonic arch opens from the centre as the page scrolls (46 % width → 100 %). Still works without scroll (static start-state is already readable). Reduced-motion skips the reveal.
- Word-by-word h1 reveal ("Welcome to Cranleigh Lodge"), with the Lodge motto *Festina Lente* — "Make haste slowly" — as a separate italic line beneath. Two CTA buttons: "Thinking of joining?" (gold, primary) and "What is Freemasonry?" (outlined, secondary).
- Chequer band + chequer wave.
- **Odometer facts** — "1,910 / 3,445 / 48 / 2,010" counting up when scrolled into view, each with a short label.
- A "Working under" row with UGLE and Province of Surrey marks.
- An "An insight into Freemasonry" intro with the painted stone 'G' and a one-sentence "A moral code. A study in the art of life. A way of life." headline (the italic "A way of life." is kept from the original brand voice).
- **Three principles** — Brotherly Love, Relief, Truth — each in a card with a hand-drawn pillar SVG whose stroke draws on view.
- A **quote-reads-itself** navy band — each 5-word chunk lights up as you scroll past it.
- A joining-journey teaser: one sentence linking out to `/joining/`.
- A final soft CTA band linking to `/contact/`.

### `/freemasonry/`

- The UGLE "Approach to Life" booklet, kept verbatim in its original wording but split across eight `<section>`s with proper h2s.
- Sticky "On this page" TOC on the left (rebuilt by JS from the section headings), with active-section highlighting as you scroll. Hidden on mobile; reader falls back to natural flow.
- Closing quote band — "The brethren are given certain tasks…" — matches the house voice.

### `/lodge/`

- Hero: "Cranleigh Lodge / No. 3445 · Province of Surrey".
- "Who we are" row with the painted crest at native scale on a card.
- **Horizontal pinned timeline** on desktop: 6 eras (1910, 1950s, 1980s, 1997–2008, 2010, Today) scroll horizontally as the page scrolls vertically, held in-view like a window. On mobile (≤960 px) the same 6 eras fall back to a vertical stack, with the same photos, captions and body text.
- "When and where we meet" grid with venue, meeting dates, parking & access (TODOs) and a map link.
- "Local causes we support" — three cards for local charities, Masonic charities, and emergency & medical giving.
- "Life as a member" closer and a quote band.

### `/joining/` (new)

- Hero: "From a first enquiry to initiation, in five unhurried steps".
- **Joining journey** — 5 numbered steps (Enquiry → Informal coffee → Meet the Lodge → Interview and proposal → Initiation), each with a gold dot and a copy line. On desktop, a gold rail runs under the dots and fills progressively as each step enters view. On mobile the rail is hidden and each step stacks.
- "Who can join" requirements: male over 21, a belief in God, of good character.
- "Time and cost" with two blocks: Your time (meeting cadence, Festive Board, visiting) and Your money (joining fee + subscription, pay-as-you-go at meetings) — with a reassuring "Nothing is due at the enquiry stage".
- CTA band to `/contact/`.

### `/faqs/`

- 9 FAQ accordions covering requirements, being invited, cost (TODO for current figures), the secret-society question, passwords and handshakes, well-off/business-deals myths, how to find out more, and the next step.
- Sticky "Thinking of joining? Contact us" aside on the left, hidden on mobile.
- Quote band at the bottom.

### `/festive-board/`

- Public explainer. What it is, what to expect (meal, dress code, guests), why the Festive Board matters.
- CTA to `/festive-board/seating/` — the old members-only seating-plan tool, moved there unchanged and still `noindex`.
- The old `/festiveBoard/` URL redirects (meta-refresh + JS) to `/festive-board/seating/`.

### `/contact/`

- Two-column split: a dark "Enquire about joining" explainer on the left, with `info@cranleighmasons.org.uk` and the UGLE + Province of Surrey marks; a light contact form on the right.
- Form fields: Name, Email, Phone (optional), "I'm interested in…" select (Joining / Festive Board / General), Message, and a required consent checkbox that links to `/privacy/`.
- Honeypot (`_gotcha`) input, blur validation, and a status region.
- `ENDPOINT = null` in `assets/js/site.js` by design — set it to your Formspree or Web3Forms URL when you're ready. Until then it falls back to a `mailto:` link.
- `<noscript>` block shows the email address, so the page still works with JS off.

### `/privacy/`

- Plain-prose privacy note that the consent checkbox links to.
- Covers what the form collects, why, how long it is kept, who it is shared with (no third parties), the person's rights, and how to contact the Lodge Secretary (TODO).

### `/404.html`

- Styled to match: a gold "404", "Page not found", a short line, and a Home button.

### Hash-URL redirects

- Old-style `index.html#/freemasonry`, `#/lodge`, `#/festiveBoard`, `#/contact` are caught by `assets/js/site.js` and redirected to the real pretty URLs, so old bookmarks keep working.

## TODO(lodge) — what to fill in, grouped by page

Every item here is marked in the HTML as an `<!-- TODO(lodge): … -->` comment, so you can search for `TODO(lodge)` and find them again.

### `/` (Home)

- Full postal address of the Cranleigh Masonic Hall — street name + postcode — for the footer "We meet at" line and for the Organization JSON-LD.
- Name the local and Masonic charities the Lodge is supporting this year.

### `/lodge/`

- Full postcode for Village Way, Cranleigh.
- Regular meeting dates (e.g. "Third Thursday of each month, September–May, 6.30pm").
- A short line on parking, step-free access, and nearest station/bus route.
- 1–3 local charities the lodge currently supports, with a short line on each.
- A 2024/2025 charitable-giving total or a recent cheque figure.
- Optional: a Centenary photograph for the "Today" card.
- Optional: 2–3 sentences on what the Lodge is currently doing — current charitable focus, a recent Festive Board or event.

### `/joining/`

- Confirmed meeting cadence ("meets X times a year, from X to X, usually on a Y evening").
- Current joining fee and annual subscription figures, with a note that fees vary by Lodge.

### `/faqs/`

- Current Cranleigh Lodge joining fee and annual subscription (the generic answer stays as a fallback).

### `/festive-board/`

- A line or two on a typical menu (e.g. "soup, a roast, a pudding") and whether vegetarian options are offered by default.
- Current dress code: are there any black tie or white tie evenings in the year?
- Which evenings are open to guests, and whether partners' evenings have a separate programme.

### `/contact/`

- The Formspree / Web3Forms endpoint. Until you give one, the form falls back to a `mailto:info@cranleighmasons.org.uk`.

### `/privacy/`

- If the Lodge wants to be formal: name the Lodge Secretary as the data controller, give a postal address for data requests, and list any provincial or UGLE-level handling requirements.

## Photos we'd love to have

(Not needed for the site to work — natural slots for them already exist.)

1. **The Lodge Banner** — a sharp, straight-on photograph against a dark backdrop. (We're using the one from the old site; a cleaner shot would land beautifully in the 1980s timeline card and as a candidate for the OG image.)
2. **The old Village Hall, 1910** — any archival postcard or clipping, even lower-resolution.
3. **The new Masonic Hall** — a nice exterior and, if comfortable, an interior of the Lodge room with regalia away (nothing identifiable).
4. **The Centenary (2010)** — any group photograph that the brethren are comfortable using publicly. We won't show identifiable members without consent; a wide hall shot or a cake-and-banner shot works equally well.
5. **The Festive Board** — a long-table shot with place settings, before the brethren are seated. No faces required.
6. **A Cranleigh village shot** — the high street or something recognisably local — for the "Who we are" block or as a quiet section divider.
7. **The painted crest** — a flat, un-cropped high-resolution file. We currently use a PNG rendered from the original painted GIF; a vector or at least a 2000px flat PNG would let us tighten the favicon and the social-share image.

None of these are blockers. The site ships without them.

## DNS and HTTPS — turning cranleighmasons.org.uk on

The repository already contains `CNAME` with `cranleighmasons.org.uk`, so once you merge this branch to `main`, GitHub Pages will detect the custom domain on its own. You then need two things at your domain registrar and one thing in the GitHub repo settings.

### 1. At the registrar (where `cranleighmasons.org.uk` was bought)

Add these records to the domain's DNS zone. The exact labels vary by registrar, but the values do not.

For an apex domain (`cranleighmasons.org.uk`), create **four A records** pointing the root to GitHub Pages:

```
Type   Host   Value             TTL
A      @      185.199.108.153   3600
A      @      185.199.109.153   3600
A      @      185.199.110.153   3600
A      @      185.199.111.153   3600
```

And one **AAAA set** for IPv6 (optional but recommended):

```
AAAA   @      2606:50c0:8000::153   3600
AAAA   @      2606:50c0:8001::153   3600
AAAA   @      2606:50c0:8002::153   3600
AAAA   @      2606:50c0:8003::153   3600
```

And one **CNAME record** for `www`, so `www.cranleighmasons.org.uk` also works:

```
Type    Host   Value                            TTL
CNAME   www    mrpetu-claw.github.io.           3600
```

(Note the trailing dot — some registrars add it for you; some don't allow it; both forms are usually accepted.)

Delete any old A, AAAA or CNAME records that point `@` or `www` somewhere else (for example an old parking page). Save. Changes usually take 15 minutes to a few hours.

### 2. In the GitHub repo settings

- Open the repo on GitHub → **Settings** → **Pages**.
- Under **Build and deployment**: Source = "Deploy from a branch", Branch = `main` (or whichever is live), folder = `/ (root)`.
- Under **Custom domain**: enter `cranleighmasons.org.uk` and save. GitHub will then run a DNS check; the green tick usually appears within a few minutes of the DNS records propagating.
- Once the DNS check passes, tick **Enforce HTTPS**. GitHub provisions a Let's Encrypt certificate automatically — allow up to 24 hours on first setup, though it is usually minutes.

### 3. Test

- Open `https://cranleighmasons.org.uk/` and `https://www.cranleighmasons.org.uk/` and confirm both load and that the padlock is green.
- Open `http://cranleighmasons.org.uk/` and confirm it redirects to HTTPS.
- Open one or two of the deep links (`/joining/`, `/lodge/`, `/freemasonry/`) directly in the URL bar to confirm pretty URLs work.

If HTTPS stays greyed out in the GitHub settings after a few hours, the usual cause is a stray AAAA record on `@` that points elsewhere. Delete it and reload the page.

## How to preview the branch locally

```
cd cranleighmasons.org.uk
git fetch origin redesign
git checkout redesign
python3 -m http.server 8077
# open http://127.0.0.1:8077/
```

## How it was built

- Plain HTML files, one per page. The shared chrome is literally duplicated — every page is a standalone document that loads `/assets/css/site.css` and `/assets/js/site.js`.
- No Jekyll (the `.nojekyll` file disables Pages' Jekyll pass). No build step. No npm.
- The six signature moments are all pure CSS + vanilla JS. No GSAP, no ScrollTrigger, no animation library.
- Images are PNGs rendered server-side from a one-off Playwright script; they live in `/images/` and `/assets/img/` and are tiny.
- Reduced motion is respected everywhere: the scroll driver, the odometer, the quote reader, the chequer wave, the pillar draw and the timeline all short-circuit to their final state when the user's OS asks for less animation.
