# Rotaract@Work — Rotary District 9216

The official website for **Rotaract@Work**, a career and professional development
initiative empowering Rotaractors across **Kenya, Ethiopia & Eritrea** through
mentorship, networking, skills development, internships and career opportunities.

A premium, modern, SaaS-style single-page site built with **only** HTML5, CSS3 and
vanilla JavaScript — no frameworks, no build step.

## Stack

- **HTML5** — semantic, accessible markup
- **CSS3** — design tokens (CSS variables), glassmorphism, gradients, animations
- **Vanilla JavaScript** — scroll reveal, animated counters, nav blur, mobile menu,
  FAQ accordion, hero mouse-parallax, form validation

No dependencies. No bundler. Just open `index.html`.

## Structure

```
index.html   # markup for all sections
style.css    # design system + component styles + responsive rules
script.js    # progressive-enhancement interactions
```

### Sections
Hero · About · Programs · Career Pathway · Why Join · Testimonials · FAQs · Call To Action · Footer

## Run locally

Any static server works, e.g.:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## Design system

| Token | Value |
| --- | --- |
| Accent (pink) | `#D81B60` |
| Background | `#FFFFFF` |
| Text | `#111111` |
| Supporting | `#F8F9FA` · `#E9ECEF` · `#444444` |
| Font | Plus Jakarta Sans |

## Accessibility & performance

- Semantic landmarks, skip link, ARIA on interactive components, keyboard-friendly.
- Respects `prefers-reduced-motion`.
- Minimal JS, system-font fallback, no render-blocking libraries.
