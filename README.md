# D Stones – Business Website

A responsive website for **D Stones**, a natural stone company offering paving, cladding and interior stone surfaces.

**Live site:** [dstones.in](https://dstones.in)

## Features

- Luxury "Elegance Carved in Stone" design: deep charcoal, muted gold and warm ivory, with Cormorant Garamond headlines and Jost body text
- Home page with full-screen hero, collections, signature projects, stone library, process and showroom enquiry form
- Collections page and a detail page for each of the 14 products (`productdesc.html?category=<key>`) with lightbox galleries
- Filterable project gallery
- Shared navbar and footer loaded with JavaScript
- Fully responsive layout for mobile, tablet and desktop

## Tech stack

- HTML5, CSS3 (custom design system in `assets/main.css`) and vanilla JavaScript
- Bootstrap Icons, AOS (scroll animations), GLightbox (image lightbox)
- Google Fonts: Cormorant Garamond and Jost
- Hosting: GitHub Pages with a custom domain

## Running locally

This is a static website with no build step. Because the navbar and footer are loaded with JavaScript `fetch`, open it through a local web server rather than by double-clicking the file, for example:

```
python -m http.server 8000
```

Then visit `http://localhost:8000`. The VS Code **Live Server** extension also works.

## Developer

Designed and developed by **Renil Muhammad**, Software Engineer (.NET), Riyadh, as freelance client work.
[LinkedIn](https://www.linkedin.com/in/renilmuhammad/) · [GitHub](https://github.com/renil555)
