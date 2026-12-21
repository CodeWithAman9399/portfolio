# Aman Patel — Portfolio

Fast, zero-framework static developer portfolio tailored for **GitHub Pages** with a dark code-editor / terminal aesthetic.

## What's Included

- **Hanging Bulb & Left Pull-Thread Theme Switch** — Interactive Edison bulb at the top with a pull-thread on the left to toggle between Dark Mode (bulb off) and Light Mode (bulb glowing), with drag-to-pull physics, click/keyboard support, and saved preference in `localStorage`
- **Hero & Summary** — Interactive-style `profile.js` window, professional summary, quick highlights, and CV download button (`Aman_Patel_Resume.pdf`)
- **Technical Skills** — Languages, Backend & Web, Databases & AI, Cloud & Tools, and CS Fundamentals
- **Projects** — 5 projects from CV with category filters (`All`, `Backend & Web`, `Python & AI`, `Java & DSA`)
- **Education** — B.Tech CSE at Poornima University, Jaipur (Expected 2028) & relevant coursework
- **Certifications & Badges** — Oracle OCI 2025 GenAI Professional, Google Cloud Career Launchpad, 7 MongoDB Credly badges, and NPTEL/IIT Kharagpur Elite certificates
- **Profiles & Contact** — GitHub, LinkedIn, LeetCode, and privacy-friendly direct-to-inbox `contact.sh` terminal form (original email hidden from HTML/UI)

## Performance Optimizations

- Pure static HTML, CSS, and vanilla JS (no Flask server, no CSS/JS frameworks)
- Replaced Font Awesome CDN with inline SVG icons (<2 KB total)
- Non-blocking Google Fonts (`Inter` + `JetBrains Mono`) with instant system fallbacks
- Deferred `script.js` and inline SVG data-URI favicon (fewer HTTP requests)
- `content-visibility: auto` on below-the-fold sections

## Deploy on GitHub Pages

1. Push the contents of this folder to your GitHub repository (e.g., `CodeWithAman9399/portfolio` or `CodeWithAman9399/CodeWithAman9399.github.io`).
2. Open your repository on GitHub and go to **Settings → Pages**.
3. Under **Build and deployment**, set:
   - **Source:** Deploy from a branch
   - **Branch:** `main` and folder `/ (root)`
4. Click **Save**. Your site will go live in ~1 minute at:
   - `https://codewithaman9399.github.io/portfolio/` (or `https://codewithaman9399.github.io/` if named `<username>.github.io`).

## Contact Form (Web3Forms)

The `contact.sh` form sends messages straight to your inbox via **Web3Forms** (no activation emails, no backend needed, and your real email address is **100% hidden** from the site and source code). You can view submissions and manage spam settings anytime from your [Web3Forms Dashboard](https://app.web3forms.com/).

## Optional Upgrades

- **Project repo links:** Replace generic `https://github.com/CodeWithAman9399` links in `index.html` with each project's exact GitHub repo URL once pushed.

## Legacy Files

Your original Flask app (`app.py`, `Procfile`, `requirements.txt`, `templates/`, `static/`) is safely backed up in `legacy-flask/`. GitHub Pages ignores it and serves `index.html` directly from the root.
