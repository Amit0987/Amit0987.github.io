# What changed (design, layout and file structure are the same as before)

## Speed
- `data/site-data.js` 223 KB -> 11 KB. Long case-study HTML moved to `data/case/*.html`, loaded only on that case-study page. The data script is now `defer` (no longer blocks rendering).
- Home page transfer 6.3 MB -> ~130 KB; other pages ~250 KB -> ~50 KB.
- Videos 6.6 MB x2 (plus duplicates) -> 0.1 MB and 0.7 MB, `preload="none"`, touch devices play a video only while it is on screen.
- Images -> WebP (same size/proportions). Duplicates and unused files deleted (about 2.7 MB).
- Poppins weight 300 (unused) removed; the font loads without blocking rendering.
- Scroll and cursor effects are batched with requestAnimationFrame; page transition 460 ms -> 260 ms and skipped for "reduce motion".

## UX fixes
- Sideways scrolling on phones removed (decorative orbs overflowed the screen).
- Touch targets are at least 44 px on touch screens (desktop unchanged).
- Case-study scripts now run (interactive demos and diagrams were silently dead because content was inserted with innerHTML).
- Admin works on a phone (the header was wider than the screen, so the page zoomed out and was cut off).
- Skip link, rel="noopener" on external links, one h1 per page, favicon (fixes a 404), no-JavaScript message, page never stays covered if scripts fail.
- Status messages are toasts (success/error/info/warn, auto-dismiss, progress bar, close, pause on hover, de-duplicated, max 4, offline/online). Admin `alert()` popups and inline status text were replaced.

## SEO
- Per-page title/description, canonical, Open Graph, Twitter cards, 1200x630 share image, Person + WebSite JSON-LD on home, `sitemap.xml`, `robots.txt`, `404.html`; admin/login/setup are `noindex`.
- `project.html` and `post.html` update their title/description from the data after load.

## Security
- A GitHub token and recovery code were in comments in `data/users.js`. They are removed, BUT they are still in your git history. Revoke that token at github.com/settings/tokens.

## Before you publish
- Replace `https://amit.github.io` with your real domain in the 5 public pages, `sitemap.xml` and `robots.txt`.
- PlantAI case study: it looks for `assets/screenshots/app-screenshot.png` (never uploaded), so the browser logs one 404 until you add it.
- Admin: the first save after loading writes only changed files. Hosting on GitHub Pages takes about a minute to update.

## Edit the whole work-detail page (Admin > Projects > pick a project)
- **Page heading** and **Page intro**: change the big title and the line under it (empty = use Title / Summary).
- **Default heading block**: hide the tags/heading/intro and write your own in the Page HTML.
- **Page background**: a colour or gradient (colour picker or paste `linear-gradient(...)`), plus an optional background image (fill, fixed, or repeat) and **light/dark text**.
- **Page CSS**: your own CSS for that page only, with quick-insert buttons. Use `body{...}` for the page and `#projbox ...` for the content.
- **Page HTML**: the full content of the page, with insert buttons for headings, columns, quotes, images and embeds.
- **Preview whole page** shows exactly what visitors will see (same code as the real page), in a sandboxed frame.
- Large CSS/HTML (over 3000 characters) is saved to its own file in `data/case/`, so other pages stay fast.

## New colour system (60-30-10) and parallax
Chosen from 2026 web-design colour trends: a calm neutral base, one expressive accent, tactile texture, gradients instead of flat colour.

| Share | Colour | Hex | Used for |
|---|---|---|---|
| 60% | Cloud Ivory | `#F5F2EA` (cards `#FBF9F4`, lines `#E2DDCE`) | page, hero, cards, work grid |
| 30% | Deep Teal | `#0E2A2F` (mid tint `#2C6B72`) | text, nav pill, story panel, ribbon, "Two hats" band, CTA, footer |
| 10% | Signal Coral | `#FF6A3D` | primary buttons, highlight marker, progress bar, cursor, heading bars, small accents |

All text pairs pass WCAG AA (lowest 5.3:1). Change the whole look by editing the variables at the top of `css/style.css` (`--bg`, `--ink`/`--pri`, `--sec`).
Measured area split of the home page: about 62-71% ivory, 23-28% teal, coral 1-3% of pixels (coral reads as ~10% by visual weight because it is used only for small accents).
The six case studies and the admin were converted to the same palette family (greens became teal/ivory; amber, blue and red status colours were kept).

- **Parallax:** hero layers, floating tags, section orbs and project-card art move at different depths on scroll (and the hero still follows the pointer); the story panel's rings and glow follow scroll progress. One shared requestAnimationFrame loop, only for layers on screen, softer on phones, completely off for "reduce motion".
- **Creative touches:** grain texture, gradient mesh background, tilted teal marquee ribbon, deep-teal story stage, magnetic buttons, coral section bars.
- **Faster, too:** the constantly animating background and the blurred story panel were removed (parallax replaces them), so scrolling does less work.

## Admin page: every input is a real HTML tag
`admin.html` now contains ALL the admin's controls as plain HTML you can read and edit: 37 `<input>`, 15 `<textarea>`, 7 `<select>`, 10 `<form>` and 14 `<fieldset>` tags (59 controls). Each one has an `id`, a `name`, and a `<label for="...">`; no duplicate ids.
- Sections: Work and Blog forms (`#f-projects`, `#f-posts`), Site content (`#f-site`), Pages & CSS (`#f-pages`), Media (`#m_file`), Users (`#f-pw`, `#f-newuser`), and the storage-setup screen (`#f-connect`).
- The browser popups `prompt()`, `confirm()` and `alert()` are replaced by `<dialog>` elements with real inputs (`#dlg-prompt`, `#dlg-confirm`, `#dlg-msg`, incl. the recovery-code field).
- `js/admin.js` no longer builds forms from strings. It matches fields by `name`: `<input name="title">` edits `item.title`. To add a field: add the tag to `admin.html` with a `name`, and it is saved automatically.
- Colour pickers, upload buttons with progress bars, previews and quick-insert buttons are also plain tags.
- Quick-insert CSS/HTML snippets and their colours follow the new palette.

## One data file per admin section (replaces the single data/site-data.js)
| Admin section | File in `data/` |
|---|---|
| Work: projects | `projects.js` (+ each project's page HTML/CSS in `case/p-<id>.html` / `.css`) |
| Work: categories | `categories.js` |
| Blog: posts | `posts.js` (+ `case/b-<id>.html`) |
| Site content: About page | `about.js` |
| Site content: Contact details + footer | `contact.js` |
| Site content: Work page numbers | `stats.js` |
| Pages & CSS: Extra sections | `extras.js` |
| Pages & CSS: Custom CSS | `styles.js` |
| Users | `users.js` |
| (bookkeeping: last save time) | `meta.js` |
- Saving writes ONLY the files that changed (a save with no changes writes nothing and says so).
- Each public page loads only the files it needs (about page: about, contact, extras, styles; blog: posts, contact, extras, styles; ...).
- Every file adds its part to `window.SITE_DATA`, so nothing else in the site changed. Page HTML and CSS of a project or post are always their own files.

## Work detail page: HTML allowed in heading and summary
- **Page heading** and **Page summary / intro** accept HTML: `<mark>`, `<em>`, `<br>`, `<span class="hl">`, `<a>`, `<strong>`, `<ul><li>`, and so on. `<script>`, `<iframe>` and `on...=` handlers are removed. Preview and live page use the same code.
- The browser tab title and search description stay plain text. Title and Short summary stay plain text because the cards use them.

## Admin "glitch" fixes (reproduced first, then fixed)
- Typing used to reload the preview video and image on every keystroke (57 reloads for 57 characters). Previews now update only when a path is committed, and only appear once the file has loaded (no flashing broken image, no page jump).
- Saving used to redraw the whole form (scroll position and cursor were lost). The form is no longer redrawn on save.
- Unsaved typing is now kept as a draft in this browser (per item), restored when you come back, cleared on save. "Discard unsaved changes" button on every form; the browser warns before you close with unsaved changes.
- Save buttons lock while saving (a double tap cannot write twice); a failed save rolls the list back; the open item is remembered per tab.
