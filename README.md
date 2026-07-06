# Dhruvi Bhanderi — Advanced CCC Portfolio

A premium, fully responsive, animated portfolio website built with
plain HTML5, CSS3 and vanilla JavaScript (ES6) — no frameworks, no
build tools, no installation required.

## ✨ Features

- Premium animated loader, first-visit welcome screen, and sticky glass navigation
- Full-screen animated Hero with typing effect and mouse parallax
- Editorial About section, Education timeline, animated Statistics
- Tabbed Advanced CCC module deep-dive: Word, Excel (dashboard), PowerPoint, Access, Internet
- Skills (circular progress rings + bars), Services, filterable Projects with modal, Certificate gallery with lightbox
- Pinterest-style Photo Gallery with category filters and lightbox
- Full learning Journey timeline, Achievements counters, auto-playing Testimonials slider
- FAQ accordion, validated Contact form, premium Footer with newsletter and back-to-top
- Light & dark themes (independently designed, not simply inverted), saved via LocalStorage
- Custom cursor, scroll-reveal animations, magnetic buttons, card tilt, ripple effects
- Fully responsive: desktop, laptop, tablet and mobile
- Accessible: semantic HTML, ARIA labels, keyboard navigation, focus states, reduced-motion support
- SEO-ready: meta tags, Open Graph, Twitter Card, Schema.org JSON-LD

## 📁 Folder Structure

```
project/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   ├── storage.js       # LocalStorage helper
│   ├── theme.js         # Light/dark theme toggle
│   ├── loader.js        # Page loader
│   ├── navbar.js        # Sticky nav, scroll progress, scroll-spy
│   ├── scroll.js        # Scroll-reveal + botanical draw-in animations
│   ├── hero.js           # Typing effect + hero parallax
│   ├── counter.js       # Animated count-up numbers
│   ├── toast.js         # Toast notifications
│   ├── modal.js          # Shared modal open/close logic
│   ├── tabs.js            # Advanced CCC tabbed panels
│   ├── skills.js          # Skill ring/bar animations
│   ├── projects.js        # Project filtering + details modal
│   ├── certificate.js     # Certificate preview modal
│   ├── animation.js       # Card tilt, magnetic hover, button ripple
│   ├── gallery.js         # Gallery filtering + lightbox
│   ├── testimonials.js    # Testimonial slider
│   ├── faq.js             # FAQ accordion
│   ├── contact.js         # Form validation + newsletter
│   ├── footer.js          # Back-to-top + copyright year
│   ├── cursor.js          # Custom cursor
│   └── main.js            # Welcome screen orchestration (loads last)
└── assets/
    ├── images/
    ├── icons/
    ├── svg/
    ├── certificates/
    ├── resume/
    └── fonts/
```

## 🚀 Running Locally

No installation, no build step, no server required.

**Option A — Direct open:** double-click `index.html`.
**Option B — Live Server:** open the folder in VS Code, right-click
`index.html`, choose "Open with Live Server".

Both work identically — every script is a classic `<script>` tag
(no ES module imports), so there are no CORS restrictions when
opening the file directly from disk.

## 🛠 Technologies

HTML5 · CSS3 (custom properties, Grid, Flexbox) · Vanilla JavaScript (ES6) · Google Fonts · Inline SVG

## 📝 Notes for Future Editing

- All color, spacing, radius, shadow and motion values are CSS
  custom properties defined at the top of `css/style.css` — change
  them once, and the whole site updates.
- The profile photo placeholder, resume PDF link, and gallery/
  certificate images are intentionally left as styled placeholders
  ready to be swapped for real files under `assets/`.
- Every new section across Part 1–3 was **appended** to the existing
  files rather than rewritten, so section order in `index.html`
  matches the build order (Hero → About → … → Footer).

## 📄 License

Personal portfolio project — free to adapt for your own learning purposes.
