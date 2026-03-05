# Mangalam HDPE Pipes & Fittings — Responsive Website

A fully responsive, pixel-perfect industrial manufacturing website built with **pure HTML5, CSS3, and Vanilla JavaScript** — no frameworks, no libraries.

---

## 🚀 Getting Started

No build tools or dependencies required. Just open the file in your browser:

```bash
# Option 1 — Open directly
open index.html

# Option 2 — Serve locally (recommended for best experience)
npx serve .
# Then visit http://localhost:3000
```

---

## 📁 Project Structure

```
📦 Responsive Web Design - Saqeeb(Ali)/
├── index.html        # All 12 page sections (semantic HTML5)
├── styles.css        # Complete responsive stylesheet (CSS3)
├── script.js         # All interactivity (Vanilla JS, no libraries)
├── images/
│   ├── hdpe_pipe_hero.png        # Hero carousel - main pipe image
│   ├── hdpe_pipe_product2.png    # Hero carousel - fittings image
│   ├── hdpe_pipe_product3.png    # Hero carousel - field installation
│   └── manufacturing_process.png # Manufacturing tabs image
└── README.md
```

---

## 📄 Page Sections

| # | Section | Description |
|---|---------|-------------|
| 1 | **Navigation Header** | Sticky header with logo, nav links, and CTA buttons |
| 2 | **Product Hero** | Headline, feature list, statistics, and image carousel |
| 3 | **Trusted Companies** | Infinite marquee of client logo names |
| 4 | **Technical Specifications** | Dark-themed table with 10 pipe specs + datasheet download |
| 5 | **Built to Last Cards** | 6 feature cards (PE100, corrosion resistant, leak-free, etc.) |
| 6 | **FAQ Accordion** | 6 FAQs with smooth expand/collapse |
| 7 | **Industry Applications** | Horizontal slider with 6 industry cards |
| 8 | **Manufacturing Process** | 8-step tabbed interface (Raw Material → Packaging) |
| 9 | **Testimonials** | Auto-rotating testimonial cards with dot navigation |
| 10 | **Resources & Downloads** | PDF download list (Installation Manual, Handbook, Specs Sheet) |
| 11 | **Contact CTA** | Contact form with full validation on a dark navy background |
| 12 | **Footer** | 4-column grid with links, contact info, and social icons |

---

## ✨ Interactive Features

### Sticky Header
- Fixed to the top on load
- **Hides** when scrolling down past the hero section
- **Reappears** when scrolling back up
- Smooth slide animation via CSS transitions

### Image Carousel (Hero)
- 4 product images with **fade transition**
- Previous / Next navigation buttons
- Clickable thumbnail strip below main image
- **Hover zoom** — a lens follows your mouse and shows a 2.5× magnified panel beside the image

### FAQ Accordion
- Click any question to expand the answer
- Only **one item open at a time**
- Arrow icon **rotates 180°** when open
- Smooth height animation via CSS `max-height` transition

### Industry Application Slider
- Prev / Next arrow buttons
- **Touch/swipe support** on mobile
- Automatically calculates visible cards based on viewport width

### Manufacturing Process Tabs
- 8 tabs, each revealing a different description panel
- Active tab highlighted in blue

### Testimonials Slider
- **Auto-advances** every 4.5 seconds
- Dot-button navigation
- Touch/swipe support

### Contact Form Validation
- **Full Name** — minimum 2 characters
- **Company Name** — required
- **Email** — regex format check
- **Phone** — 7–15 digit format check
- Live error clearing as you type
- Success message on valid submission

---

## 📱 Responsive Breakpoints

| Breakpoint | Layout Changes |
|-----------|----------------|
| **1440px** | Full desktop layout, 3-column feature cards, 4-column footer |
| **1024px** | Single-column hero, 2-column features, hamburger menu |
| **768px** | Stacked layout, slider adapts to viewport |
| **375px** | Fully stacked, compact tabs, single-column footer |

---

## 🎨 Design Tokens (CSS Variables)

```css
--clr-primary:    #2463EB   /* Blue — buttons, highlights, accents */
--clr-navy:       #1E2F6A   /* Dark navy — CTA section background */
--clr-dark:       #10172A   /* Near-black — headings */
--clr-muted:      #6B7280   /* Grey — body text, labels */
--clr-bg-dots:    #EEF2FF   /* Dot-pattern section backgrounds */
```

---

## ♿ Accessibility

- Semantic HTML5 elements (`<header>`, `<main>`, `<section>`, `<footer>`, `<nav>`)
- `aria-label`, `aria-expanded`, `aria-selected`, `role="tablist"` on interactive elements
- Keyboard navigation for carousel (← → arrow keys)
- Image `alt` attributes on all images
- Sufficient colour contrast ratios

---

## 🌐 Browser Compatibility

Tested and compatible with:
- Google Chrome 90+
- Mozilla Firefox 88+
- Microsoft Edge 90+
- Safari 14+

---

## 📜 License

This project was created as a frontend design assignment. All content is for demonstration purposes only.
