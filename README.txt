AMIT KUMAR PORTFOLIO - 100% static (no PHP, no Apache, no Node, no database, no build step)
============================================================================================
Plain HTML / CSS / JS files. Host the folder anywhere that serves static files (GitHub Pages, Netlify, Cloudflare Pages).

WHERE YOUR DATA LIVES
  Admin > Work  ->  data/projects.js   (the card, plus the paths of the work's two page files)
                    data/case/p-<id>.html      the work's page HTML   (created when you save a new work)
                    css/case_study/<id>.css    the work's page CSS    (created together with the HTML)
                    Editing a work rewrites the same two files; deleting a work deletes them.
  Admin > Blog  ->  data/posts.js      (card + the article HTML and CSS, stored inside each post)
  Admin > Work categories -> data/categories.js      Admin > Site content -> about.js, contact.js, stats.js
  Admin > Pages & CSS -> extras.js, styles.js         Admin > Users -> users.js (hashed passwords)
  Uploads -> uploads/images (5 MB max), uploads/videos (50 MB max), uploads/documents (20 MB max)

HOW TO USE
  1. setup.html (first time): create your admin account, keep the recovery code.
  2. login.html -> admin.html. The first time, choose where to save:
       Folder on this computer (Chrome/Edge)  or  GitHub (token with "Contents: Read and write").
  3. Save in the admin writes the files above. Refresh the site to see changes (GitHub Pages: about 1 minute).

ERRORS
  Every problem is shown in the site's own design: toast messages (top right) and in-page cards
  (project / article not found, data file missing, empty list). Admin forms mark the exact field.
  If a data file is broken, the admin refuses to overwrite it, so a typo can never wipe your content.

COLORS AND FONT
  Edit the :root block at the top of css/style.css (--bg, --ink, --sec, --mint, --pop). Font files are in assets/fonts/.

KEEPING IT FAST
  - Upload images/videos in Media; never paste base64 image data into HTML (the admin blocks > 150 KB and warns when
    projects.js or posts.js passes 250 KB). Use WebP images and short, compressed videos.
  - Do not minify by hand; your host already gzips the files.

SECURITY - WHAT IS AND IS NOT PROTECTED
  - Every page has a Content-Security-Policy (meta tag) and a referrer policy. _headers adds real headers on Netlify / Cloudflare.
  - The admin login is a convenience gate. A static site cannot hide data/users.js, so anyone can download the password hashes.
    What actually protects your site is that SAVING needs your GitHub token or your local folder permission, which exist only in
    your browser. So: use a fine-grained token limited to this one repository, set it to expire, never use the admin on a shared
    computer, and click Storage > forget when done.
  - Strongest option: do not publish admin.html, login.html, setup.html, js/admin.js, js/auth.js, js/backend.js,
    js/login.js, js/setup.js, css/admin.css, css/auth.css, css/connect.css and data/users.js. Keep them on your computer and run the admin
    from there (Folder mode, or GitHub mode); publish only the public pages.
  - New passwords: 10+ characters, PBKDF2 310,000 rounds. 5 wrong logins lock the form for 60 s. The admin signs out after 30 min idle.

BEFORE YOU PUBLISH
  - Replace https://amit.github.io with your real address in the 5 public pages, sitemap.xml and robots.txt.
  - assets/og-default.jpg (1200x630) does not exist yet; add it for social-media previews.
  - sitemap.xml is static: add a line for each new project / post you want search engines to find.
  - 404.html uses root paths (/css/...). It is correct for a custom domain or username.github.io; on a project site
    (user.github.io/repo/) change those to /repo/...


Access Token :- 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
