# Jeyabalan Abinaas — Portfolio Website

A modern, dark futuristic personal portfolio website built with pure HTML, CSS, and JavaScript.
No frameworks, no build tools — just open `index.html` in a browser and it works.

---

## Folder Structure

```
portfolio/
├── index.html              ← Main HTML (all page sections)
├── css/
│   └── style.css           ← All styles (dark theme, animations, responsive)
├── js/
│   └── main.js             ← All JavaScript (particles, typing, filter, etc.)
├── assets/
│   ├── cv/
│   │   └── Abinaas_CV.pdf  ← YOUR RESUME (add this file!)
│   └── images/
│       └── profile.jpg     ← YOUR PHOTO (add this file!)
└── README.md
```

---

## Quick Start (Local Preview)

### Option A — VS Code Live Server (Recommended)
1. Open VS Code
2. Install the **Live Server** extension (search in Extensions tab)
3. Open the `portfolio/` folder in VS Code
4. Right-click `index.html` → **Open with Live Server**
5. Your site opens at `http://127.0.0.1:5500`

### Option B — Direct Browser Open
1. Double-click `index.html`
2. It opens in your default browser immediately (note: the contact form needs a server to submit)

---

## Personalizing the Site

### Add Your Profile Photo
1. Put your photo file in: `assets/images/`
2. Name it: `profile.jpg` (or change the `src` in `index.html` line ~79)
3. Recommended size: **500x500px**, square crop, JPEG/WebP format

### Add Your CV
1. Convert your Word CV to PDF
2. Rename it: `Abinaas_CV.pdf`
3. Place it in: `assets/cv/`

### Update Your ResearchGate Link
In `index.html`, search for `YOUR-PROFILE` and replace with your actual ResearchGate URL.

### Add More Projects
Copy a project card block from `index.html` (search for `project-card`) and paste it.
Fill in your project's details. Set `data-category` to any combination of:
`insar`, `sar`, `gis`, `remote-sensing`

### Update Contact Form
1. Go to [formspree.io](https://formspree.io) and create a free account
2. Create a new form — you'll get a form ID like `xpzgwkqr`
3. In `index.html`, replace `YOUR_FORM_ID` with your actual ID:
   ```html
   action="https://formspree.io/f/xpzgwkqr"
   ```

---

## Deployment Guide

### Method 1: GitHub Pages (Simplest — Free)
```bash
# 1. Create a GitHub repo named: yourusername.github.io
# 2. Clone it locally
git clone https://github.com/Artyom0519/Artyom0519.github.io.git

# 3. Copy all portfolio files into the cloned folder

# 4. Push to GitHub
git add .
git commit -m "Launch portfolio website"
git push origin main

# Your site is live at: https://Artyom0519.github.io
```

### Method 2: Netlify (Easiest Drag & Drop — Free)
1. Go to [netlify.com](https://netlify.com)
2. Log in and find the drag-and-drop deploy zone
3. Drag your entire `portfolio/` folder into it
4. Done — live in 30 seconds!

### Method 3: Vercel (Fast CDN — Free)
```bash
npm install -g vercel
cd portfolio/
vercel
# Follow the prompts — your site is live in under a minute
```

---

## Update Your Site

After making any changes:
```bash
git add .
git commit -m "Update projects section"
git push origin main
# Changes go live automatically in 1-2 minutes
```

---

## Customization Reference

| What to Change | Where |
|---|---|
| Name, title, tagline | `index.html` → Hero section |
| Bio / About text | `index.html` → About section |
| Skill percentages | `index.html` → Skills section (data-width attribute) |
| Projects | `index.html` → Projects section |
| Education & experience | `index.html` → Experience section |
| Social links | `index.html` → Hero & Contact sections |
| Color theme | `css/style.css` → `:root` CSS variables |
| Typing phrases | `js/main.js` → `phrases` array |
| Particle count/color | `js/main.js` → `CONFIG` object |

### Changing the Color Theme
Open `css/style.css` and edit the `:root` block at the top:
```css
:root {
  --color-primary:   #00c8ff;  /* change to any hex color */
  --color-secondary: #a855f7;
  --color-accent:    #06d6a0;
}
```

---

## Performance Tips
- Compress your profile photo using [squoosh.app](https://squoosh.app) — target < 100KB
- Use WebP format instead of JPG for 30-50% smaller files
- All animations use CSS transitions and requestAnimationFrame — no heavy libraries
- Test your score at [pagespeed.web.dev](https://pagespeed.web.dev)

---

## Technologies Used
- **HTML5** — Semantic, accessible markup
- **CSS3** — Custom properties, Grid, Flexbox, animations
- **Vanilla JavaScript** — No frameworks, no dependencies
- **Google Fonts** — Space Grotesk, Inter, JetBrains Mono
- **Font Awesome 6** — Icons (loaded from CDN)
- **Formspree** — Contact form handling (free tier)

---

Built with purpose for **Jeyabalan Abinaas** · May 2026
