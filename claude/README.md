# /claude — SiteMinder page prototypes

Eleven siteminder.com pages rebuilt as standalone HTML with the live SiteMinder UI Kit (https://siteminder-ui-kit-26.vercel.app/), loaded exactly as the kit's starter page does. Gallery: [`index.html`](./index.html). Built 7 December 2026.

| Page | File | Live source |
|---|---|---|
| Investor relations: get in touch | `investors-get-in-touch.html` | /investor-relations/get-in-touch/ |
| Occupancy rate calculator | `occupancy-calculator.html` | /calculate-your-occupancy-rate/ |
| Downloads | `downloads.html` | /downloads/ |
| Events | `events.html` | /events/ |
| Blog | `blog.html` | /r/ |
| Careers: jobs | `careers-jobs.html` | /jobs/ |
| Case studies | `case-studies.html` | /case-studies/ |
| Download detail | `downloads-boutique-distribution-check.html` | /downloads/boutique-distribution-check/ |
| Blog post | `blog-hotel-ai-visibility.html` | /r/hotel-ai-visibility/ |
| Case study | `case-study-minor-hotels-qatar-properties.html` | /case-studies/minor-hotels-qatar-properties/ |
| Event | `event-fitur-2027.html` | /events/fitur-2027/ |

## How they were built

- **Copy provenance.** Every page's copy was read directly from the live page in a real browser (curl gets a Cloudflare 403, so no HTML was fetched any other way). Nothing comes from search results or memory. Each page was then checked by a second, independent pass that compared the built page's text against the live page.
- **Images** are the real uploads, stored under `media/<page>/` and shown at their own aspect ratio, so text baked into banners is not cropped. Anything wider than 1400px was scaled down (resized, not cropped). Five files still load from siteminder.com because Cloudflare blocks them to non-browser downloads: three AVIF case-study thumbnails (Vulcan, Seasons Botanic Gardens, Martini Hotel Groningen) and two blog promo MP4s.
- **Links.** One link resolver per page. The 11 rebuilt pages link to each other locally; everything else goes to www.siteminder.com. Absolute URLs (Log in, App Store, social links) pass through unchanged.
- **Brand:** Corporate on every page.
- **Checks:** the kit's own page check (`?smui-check`) passes with 0 issues at 1440 and 390 on every page. The remaining notes are listed under each page below.

## Departures from the live pages (decisions to confirm)

- **"Try for free" buttons** (occupancy calculator, case study, blog post closing box) clash with kit Rule 1, "never mention free trials". On the occupancy calculator and the case study they are replaced by the kit's Get started button; on the blog post the button is left out. Please confirm, or say if the live label should stay.
- **No closer section** on any page except where live copy supports one. The live pages don't end on a CTA band, and adding one would mean inventing copy, so smui-check notes "last section is not a kit closer" on most pages.
- Investor FAQ answers start collapsed (kit `Faq` is accordion-only); on live they are all open.
- Events uses a 3-up card grid; live uses image-left rows (the kit has no list-row card).
- The careers job list is a snapshot of the live Ashby feed on 7 December 2026, so it will go stale. Each role links to its external Ashby page.
- Share links on the case study and FITUR event pages are text labels, because the kit has no social icons. The blog post and download detail pages use the live share SVGs.
- Live quirks reproduced word for word: the blog post byline really reads "By juhlian.pimping@siteminder.com", and the FITUR banner and body copy give different stand numbers and dates.

## Custom sections (nothing in the kit fitted)

| Page | Section | Why |
|---|---|---|
| Occupancy calculator | `occ-calc` | No calculator / live-result component. |
| Occupancy calculator | `occ-article` | No long-form prose component. |
| Downloads | `dl-list` | No listing card that shows image + title + description + link at the image's own ratio. |
| Careers: jobs | `jobs-board` | No filterable, grouped list of linked rows; `Directory` needs logos and has no href or grouping. |
| Case studies | `cs-list` | No archive list (horizontal card + excerpt + search + pagination). |
| Blog | `blog-posts` | `ArticleCards` has no excerpt, crops images, no linked heading; `MediaCards` has no href. |
| Download detail | `bdc-body` | No article body + sticky lead form layout. |
| Blog post | `post` | No article body + sidebar layout. |
| Case study | `csd-article` | Same. |
| FITUR event | `evt-detail` | Same. |
| Investor contact | `ir-inline-link` (CSS only) | `Faq` answers give inline links no colour. |

## Gaps hit in the kit

**Bugs**
1. **The starter's link resolver breaks absolute URLs.** `SiteNav` and `SiteFooter` pass absolute URLs (authx Log in, App Store, Billing, Preferences, every social link) through `setLinkResolver`. The starter's `'https://www.siteminder.com' + path` turns them into `https://www.siteminder.comhttps://…`. Any page copied from the starter ships 9 broken links. Fix the starter, or have the kit only resolve paths that start with `/`.
2. **`btn()` / `Button` only resolve hrefs for Get started and Watch demo.** Any other button given a site path (`{ href: '/contact/' }`) renders the raw relative href, so it breaks off the live domain.
3. **`INVESTOR_NAV` doesn't match live:** wrong hrefs for Get in touch (`/investor-relations/contact/`), ESG and ASX announcements, plus sentence-case labels and descriptions the live menu doesn't have.
4. **`index.d.ts` is behind the docs:** `MediaFrameProps` is missing `ratio`, `force`, `layers` and `frame`; `SubNav` is missing `title` and `href`; `FormCardField.type` doesn't allow `number`.
5. `/download/src/FormControls.jsx`, linked from FormControls.md, returns 404 (reported by one agent; not re-checked).

**Missing components (each needed by several of these pages)**
- **Article / rich-text body** (h2–h4, paragraphs, lists, inline links, figures, blockquote, callout), plus a **main + sidebar** layout, an **article meta / byline** and a **share row**. The blog post, case study, event, download detail and calculator pages all needed one.
- **Listing / archive card:** image (at its own ratio) + title + excerpt + date/meta + Read more, in a grid or as horizontal rows, with linked category filters and link-based pagination. Downloads, events, blog and case studies all hand-built this.
- **Calculator / interactive tool** block.
- **Full-width linked promo banner** (image or video at its own ratio).
- **Social icons** (Facebook, X, LinkedIn, Instagram, YouTube, email), plus calendar, location-pin and chevron-right icons. `SiteFooter` draws the social icons internally but doesn't expose them.

**Component limits**
- `MediaCards` items take no `href`; `ArticleCards` has no excerpt or meta field, its heading falls back to the invented "Latest news.", and it crops to 424/270 and 16/10 with `object-fit: cover`. Fixed-ratio crops on `MediaCards` / `ArticleCards` / `FeatureCards` cut text baked into banners.
- `Pagination` renders buttons only (no `href`), always shows page ±1 and adds Previous/Next labels.
- `InputField` / `SelectField` are capped at 320px with no full-width option and no visually-hidden label. `SelectField` greys a real `''` "All" option as a placeholder.
- `FormCard` has no default value for selects, no required consent and no docs on the pre-ticked consent box; its default `doneText` is kit copy.
- `Faq` has no expanded/static mode and no inline-link style. `SubNav` has no centred variant and no mobile-only title. `IconCards` actions always sit above the cards. `CtaBand` has no media, navy or checklist variant. `PageHero` centered drops the spacing between multi-paragraph text and has no 2-up cards.
- **No closer for pages without CTA copy.** Rule 6 expects `CtaBand`, but listing, article and event pages on the live site end without one.
- Type sizes aren't CSS variables, so custom sections hard-code px values from the type scale.

**smui-check**
- Doesn't note custom sections that use `sm-` utilities or plain `<section>`s inside `Page`, so custom sections go unreported; only the `<style>` block is noted.
- Notes "first section is not a kit hero" when `SubNav` sits above `PageHero`, which is what the kit's own investors template does.
- One agent saw a false "Get started must come before Watch demo" on the kit's own `SiteNav` at about 737px wide.
- Reports a dropped connection during load as "image broken", the same message as a missing file.
- Undocumented: `section[class*="sm-"]` changes `--container-max-width` (1146 vs 1320), custom h2s get the word reveal automatically, and kit buttons are `<a>`s, so section-level `a { }` rules restyle them.
