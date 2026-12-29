# Luxury Mehendi Artist Landing Page (2026)

A responsive, fast-loading, SEO-optimised landing page crafted for a professional bridal and wedding mehendi artist using semantic HTML5, bespoke Vanilla CSS, modular JavaScript, and optimised WebP photography.

## Project Structure

```text
mehendi-artist/
├── index.html          # Semantic HTML, SEO metadata, Open Graph & LocalBusiness JSON-LD
├── css/
│   └── styles.css      # Luxury brown, terracotta, cream, beige & antique gold design system
├── js/
│   ├── config.js       # SINGLE file to edit brand name, city, phone, WhatsApp, Instagram, prices & form endpoint
│   ├── data.js         # Gallery items, 8 services, 6 features, packages, placeholder testimonials, Instagram & FAQs
│   └── main.js         # Filters, lightbox, slider, accordion, drawer & validated enquiry form
└── assets/
    └── images/         # Optimised WebP authentic mehendi photography
```

## Quick Customisation Guide

1. **Edit business details in [`js/config.js`](js/config.js):**
   - `brandName`, `artistName`, `city`, `state`, `serviceAreas`
   - `yearsExperience`, `bridesAdorned`
   - `phoneDisplay`, `phoneRaw`, `whatsappNumber` (digits with country code, e.g. `919876543210`)
   - `email`, `instagramHandle`, `instagramUrl`, `siteUrl`
   - `packagePrices`: Leave `null` to display **"Get a Custom Quote"**, or set strings like `"Starting from ₹15,000"`.
   - `formEndpoint`: Add a real Formspree / Web3Forms / backend endpoint URL to enable live form submissions. When left blank, the form validates all inputs and directs visitors to send their pre-filled message via WhatsApp.

2. **Update portfolio, testimonials & FAQs in [`js/data.js`](js/data.js):**
   - Replace the clearly marked placeholder reviews in `testimonials` with genuine client feedback.
   - Add or swap photos in `assets/images/` (prefer WebP for fast load times).
   - Update `instagramPosts` to link live Instagram Reels.

3. **Update static `<head>` SEO tags in [`index.html`](index.html):**
   - Update the `<title>`, meta `description`, canonical URL, and `og:url` to match your live domain and target city.
