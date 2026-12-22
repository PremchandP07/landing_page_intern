# Cadence — Product Landing Page

A light, minimal, editorial SaaS product landing page built with plain **HTML, CSS, and JavaScript** — zero build step required, ready to deploy directly on **GitHub Pages**.

## Features

- **Editorial visual design:** Warm off-white paper canvas, `Instrument Serif` + `Inter` typography, refined forest-green accent, and generous whitespace.
- **Interactive workspace preview:** Switch between *Overview*, *Roadmap*, and *Decisions* views, and toggle checklist items to dynamically update cycle progress and ship confidence.
- **Billing toggle:** Switch pricing cards between Monthly and Annual (`−20%`).
- **Customer quote switcher:** Smoothly transition between customer testimonials.
- **Accessible FAQ accordion & mobile menu:** Full keyboard support and `aria-*` states.
- **Workspace invite form:** Client-side email validation with inline status feedback.
- **Responsive & motion-respecting:** Adapts cleanly from desktop to mobile and respects `prefers-reduced-motion`.

## Files

```
landing_page_intern/
├── index.html   # Semantic HTML markup
├── styles.css   # Design tokens, layout, responsive & motion styles
├── script.js    # Interactive tabs, checklist, billing toggle, FAQ, form
├── .gitignore   # Ignores OS/editor junk files
└── README.md    # Project documentation
```

## Run Locally

Open `index.html` directly in your browser, or serve it with any static server:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deploy on GitHub Pages

1. Go to your repository **Settings → Pages**.
2. Under **Build and deployment**, select **Deploy from a branch**.
3. Choose branch `main` and folder `/ (root)`, then click **Save**.
4. Your site will be live at `https://premchandp07.github.io/landing_page_intern/`.
