# COMERN TWENTYSIX CODETECH AND NET SOLUTIONS — Website

A modern, fully static website (HTML + CSS + JavaScript) built for **GitHub Pages**.

## Folder structure

```
├── index.html            # Main page
├── admin.html            # Content editor (prepares site-data.js for you)
├── 404.html
├── .nojekyll
├── css/style.css         # Styles
├── js/
│   ├── main.js           # Behaviour
│   └── site-data.js      # ← YOUR CONTENT: contact info, portfolio, testimonials
├── assets/
│   ├── images/           # Logo, favicon, backgrounds
│   └── portfolio/        # ← PUT YOUR PROJECT IMAGES HERE
└── .github/workflows/pages.yml   # Automatic deployment
```

## Updating your portfolio and information

A static GitHub Pages site has no server, so images can't be uploaded from the website itself. Instead:

**Easy way (recommended)**
1. Open `admin.html` (on your live site: `https://YOUR-USERNAME.github.io/REPO/admin.html`).
2. Edit your details, add projects, tap *Choose image* for each.
3. Tap **Download site-data.js**.
4. In your GitHub repo: upload the images to `assets/portfolio/`, and upload `site-data.js` to the `js/` folder (replace the old one).
5. Wait about a minute — the live site updates.

**Manual way:** copy your images into `assets/portfolio/` and edit `js/site-data.js` in any text editor.

Notes
- Leave a contact value empty (`""`) and it disappears from the site.
- Testimonials stay hidden until you add real ones.
- Remove the `"sample": true` tag on projects once they're real.

## Contact form

Uses [Formspree](https://formspree.io) (free; the form ID is public, not a secret). Create a form, then put its link in `data-endpoint` in `index.html`. Until then, the form opens the visitor's email app using the email in `site-data.js`.

## Go live on GitHub Pages

1. Create a **public** repository and upload all files (including `.github`).
2. **Settings → Pages → Source: GitHub Actions** (or *Deploy from a branch → main / root*).
3. Your site goes live at `https://YOUR-USERNAME.github.io/REPO/`.

## GitHub Pages checklist

- [x] `index.html` at the root; CSS/JS/images in organised folders
- [x] Relative paths only; no local server, PHP or database needed
- [x] No passwords, API keys or private credentials in the code
