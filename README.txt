CQ SUPERVISION - WEBSITE FILE STRUCTURE
========================================

cq-supervision/
│
├── index.html          — Home page (hero slider, services preview, testimonials)
├── about.html          — About the supervisor & philosophy
├── services.html       — All 5 services with pricing & FAQ
├── journal.html        — Journal & reflections
├── contact.html        — Contact form & booking calendar link
├── workspace.html      — Practitioner dashboard (private)
│
├── styles/
│   ├── base.css        — Variables, reset, typography, animations
│   ├── layout.css      — Nav, footer, page heroes, grid systems
│   ├── components.css  — Buttons, cards, forms, modals, slider, accordion
│   └── workspace.css   — Practitioner dashboard styles
│
├── js/
│   ├── main.js         — Navigation, modals, scroll animations, accordion, tabs, toasts
│   ├── slider.js       — Image slider (reads images/image1.jpg through image12.jpg)
│   ├── forms.js        — Enquiry, contact, newsletter form handling
│   └── workspace.js    — Dashboard, sessions, invoices, hour log, export
│
└── images/
    ├── image1.jpg      — Place your photos here
    ├── image2.jpg
    ├── image3.jpg
    ├── image4.jpg
    ├── image5.jpg
    ├── image6.jpg
    ├── image7.jpg
    ├── image8.jpg
    ├── image9.jpg
    ├── image10.jpg
    ├── image11.jpg
    └── image12.jpg


SETUP INSTRUCTIONS
==================

1. IMAGES
   Place your 12 photos into the /images/ folder named exactly:
   image1.jpg, image2.jpg ... image12.jpg
   The slider will load them automatically — no code changes needed.

2. BOOKING CALENDAR
   In contact.html, replace the Calendly link:
   https://calendly.com  →  your actual Calendly or Cal.com URL
   Do the same in workspace.html dashboard.

3. EMAIL
   In contact.html, update:
   hello@cqsupervision.com.au  →  your actual email address

4. AAS DIRECTORY LINK
   Already points to: https://supervision.org.au/find-a-supervisor/
   No changes needed.

5. HOSTING
   Upload the entire folder to any web host (Netlify, Vercel, cPanel, etc.)
   The site is 100% static — no server or database required.

6. WORKSPACE (OPTIONAL)
   Accessible at: yoursite.com/workspace.html
   Uses browser localStorage — data saves in the browser locally.
   For a real backend, connect to Supabase or similar.


FEATURES INCLUDED
=================
- Fully responsive (mobile, tablet, desktop)
- Auto-playing image slider with touch/swipe support
- Contact & enquiry forms with validation
- Booking calendar button (links to Calendly)
- AAS accreditation badge & directory link
- Testimonials section
- FAQ accordion
- Practitioner workspace:
  · Enquiry management
  · Session log with auto-invoice generation
  · Client registry
  · Invoice viewer & print
  · Hour log with CSV export for AAS compliance
  · Journal/content manager


© 2026 CQ Supervision
