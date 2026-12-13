# Project page scripts (latest)
- Scripts inside a work's HTML now run in order like in a normal page: external scripts finish loading first, code waiting for
  DOMContentLoaded / load is called, and one failing script no longer stops the ones after it.
- A script error now says which line failed, for example: "A script in this page's content failed: ... Line 4: items = root.querySelectorAll(...)".

# Visual refresh
Based on 2026 trend research (calm neutral base + one expressive accent, restrained neon micro-accent, soft texture, accessible contrast).
- Palette: Pearl #F5F4FA (60%), Midnight Indigo #16132B (30%), Signal Violet #8F6CFF (10%), Lime pop #C8F25A on dark surfaces only.
  Deep violet #5B3FD9 is used for accent text. Every text pair passes WCAG AA (lowest: ink on violet buttons, 5.0:1).
- All colors live in the :root block at the top of css/style.css (--bg --ink --sec --mint --pop ...). Change those 4-5 values to re-theme the whole site.
- Typeface: Plus Jakarta Sans (variable, one 27 KB file) hosted in assets/fonts/. It replaces Poppins from Google Fonts,
  so there are no third-party requests, no font flash, and the security policy no longer needs Google.
- Soft grain texture on the background (a 400-byte inline SVG), lime call-to-action on the dark contact band, new favicon.
- Login, setup and admin screens use the same palette. Cache version is now ?v=4 so visitors get the new CSS immediately.

# Previous round (design and layout unchanged)

## Storage
- Work -> data/projects.js holds the card and the paths (hf, cf). Saving a new work creates data/case/p-<id>.html and css/case_study/<id>.css;
  editing rewrites those same files; deleting the work deletes them. Page files are written before projects.js, so a link never points to a missing file.
- Blog -> data/posts.js, article HTML/CSS stored inside each post.
- data/data.js and data/meta.js are gone.
- Data files are read as JSON, never executed (no eval / new Function), so a strict security policy can be used.

## Admin speed (latest round)
- Starting the admin reads the 8 data files at the same time and no longer reads every work's HTML/CSS. A work's two files are read only when you open it, so startup does not grow with the number of works.
- Saving writes only the files that really changed (adding a work: 3 files; editing the card text of a work: 1 file). Before, extra files were rewritten, and every GitHub write cost an extra lookup (now cached, and new files are created directly).
- Page files are written together on a local folder; a "Saving 2 of 3..." counter shows on the Save button.
- A large pasted image is rejected instantly (the check used to scan it character by character).
- The admin, login and setup pages no longer download Google Fonts (5 files) and use the system font, so nothing shifts when they load.
- Saves are resumable: if the page reloads halfway (Live Server does this), the next start finishes the save. .vscode/settings.json stops Live Server from reloading on data/ and uploads/ changes.

## Data safety (found while testing)
- The admin used to treat an unreadable data file as an empty list; the next Save then wrote an empty list over your content.
  Now it refuses to save over a file it could not read or understand, and says why.
- Deleting a project used to delete its files before saving; now it saves first and restores the list if the save fails.

## Errors (all shown in the site's design)
- js/core.js (was toast.js) loads first on every page and reports: missing/broken data files (with file and line), missing images
  and videos, blocked content, failed scripts, unhandled errors.
- In-page cards: data file missing, no projects/posts yet, project/article not found (it used to silently show the first one),
  empty category, page body failed to load (with Try again). Broken card images fall back to the coloured art.
- Admin: field-level messages for bad links, media paths, email, phone, stats lines, huge pasted images; friendly messages for
  lost folder permission, disk full, expired GitHub token, rate limit, offline, file too large / wrong type.

## Security
- Content-Security-Policy + referrer policy on every page, _headers for hosts that support it.
- Links from data (project link, image, video, document, LinkedIn) accept only http(s)/mailto/tel/relative paths.
- Stronger sanitising of heading/intro HTML; 30-minute idle sign-out; login lock after 5 failures; 10+ character passwords,
  310k-round hashing, 64-bit recovery codes (old accounts keep working).
- Upload limits and type checks.

## Speed
- Removed the empty data/data.js request and the unused meta.js write; scripts keep `defer`; `?v=3` busts old caches.
- Blog summary showed "&amp;" literally (double escaping): fixed in data.

## Found in the zip you sent
- data/projects.js was empty and uploads/ was empty. The six earlier project cards are in ../backup/projects-2026-11-04.js
  (their page files and videos were not in the zip).
- A stray nested portfolio/portfolio/ folder, an orphan test case file and .vscode were removed.
