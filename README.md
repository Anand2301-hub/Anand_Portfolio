# Anand R | Developer Portfolio

A responsive personal portfolio built with plain HTML, CSS and JavaScript, plus Bootstrap 5 for the grid and navbar. No build step and no frameworks.

## Folder structure

```
anand-portfolio/
├── index.html                 Page structure and content
├── css/
│   └── style.css              All custom styles (dark + light themes)
├── js/
│   └── script.js              Theme toggle, navbar, form, animations
├── assets/
│   ├── images/                anand-portrait.webp (profile photo) + any other images
│   ├── certificates/          Put certificate PDFs/images here
│   └── Anand_R_Resume.pdf     YOU add this file (see below)
└── README.md
```

## Before you publish: 4 things to add

### 1. Your resume
Copy your resume PDF into the `assets` folder and name it exactly `Anand_R_Resume.pdf`.
The "Download Resume" button in `index.html` already points to `assets/Anand_R_Resume.pdf`.

### 2. Your GitHub profile link
Search `index.html` for `js-placeholder`. The GitHub icon appears in the hero, the contact section and the footer. For each one:

```html
<!-- Before -->
<a class="icon-btn js-placeholder" href="#" data-label="GitHub profile" ...>

<!-- After -->
<a class="icon-btn" href="https://github.com/your-username" target="_blank" rel="noopener noreferrer" ...>
```

Remove `js-placeholder` and `data-label`, and set the real `href`.

### 3. Project links
Each project card has a GitHub button and a Demo button using the same `js-placeholder` pattern. Replace `href="#"` with the real URL and remove `js-placeholder` and `data-label`. If a project has no demo, delete that button.

### 4. Certificate links (optional)
Save the certificate in `assets/certificates/`, then add a link inside that certificate's card in `index.html`:

```html
<a class="cert-link" href="assets/certificates/oracle-ai.pdf" target="_blank" rel="noopener noreferrer">View certificate</a>
```

## Run locally

**Easiest:** double-click `index.html` to open it in your browser. You need an internet connection because Bootstrap, icons and fonts load from a CDN.

**Better (a local server):**
- VS Code: install the *Live Server* extension, right-click `index.html`, choose *Open with Live Server*.
- Or with Python, from inside the `anand-portfolio` folder:
  ```bash
  python -m http.server 8000
  ```
  then visit http://localhost:8000

## Publish with GitHub Pages (free)

1. Create a new repository on GitHub (for example `anand-portfolio`).
2. Upload the contents of the `anand-portfolio` folder so that `index.html` is at the top level of the repository.
   Or from a terminal inside the folder:
   ```bash
   git init
   git add .
   git commit -m "Add portfolio"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/anand-portfolio.git
   git push -u origin main
   ```
3. On GitHub open **Settings, Pages**.
4. Under **Build and deployment**, set **Source** to *Deploy from a branch*, choose the `main` branch and the `/ (root)` folder, then save.
5. After a minute or two your site is live at `https://YOUR-USERNAME.github.io/anand-portfolio/`.

## Publish with Vercel (free)

1. Push the project to a GitHub repository (steps 1 and 2 above).
2. Sign in at https://vercel.com with GitHub and choose **Add New, Project**.
3. Import your repository.
4. Leave **Framework Preset** as *Other*. Leave the build command and output directory empty, and click **Deploy**.
5. Vercel gives you a live URL, and every `git push` redeploys the site.

## After publishing: SEO and sharing

In the `<head>` of `index.html`, add these two lines with your real URL and a preview image (about 1200 x 630 px) saved in `assets/images/`:

```html
<meta property="og:url" content="https://YOUR-SITE-URL/">
<meta property="og:image" content="https://YOUR-SITE-URL/assets/images/preview.png">
```

## How the contact form works

The site has no server, so the form checks the fields and then opens the visitor's email app with the message filled in, addressed to `anandr24@karunya.edu`. If you later want messages delivered without an email app, connect the form to a service such as Formspree or Web3Forms.

## Customising

- **Colours and fonts:** edit the variables at the top of `css/style.css` (`:root` for dark, `[data-theme="light"]` for light).
- **Text:** all content is in `index.html`, grouped by section comments.
- **Theme:** dark by default. The toggle in the navbar remembers the visitor's choice.

## Accessibility notes

Skip link, semantic landmarks and headings, keyboard focus outlines, labelled form fields with error messages, and `prefers-reduced-motion` support (animations stop for visitors who ask for that).
