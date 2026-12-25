# Library Hub — Library Management System Landing Page

A responsive landing page for a Library Management System, built with semantic HTML5, CSS Flexbox, CSS Grid and vanilla JavaScript.

## Features
- Responsive layout for desktop, tablet and mobile.
- Semantic page structure: `header`, `nav`, `main`, `section`, `article` and `footer`.
- Hero section, library highlights, featured books and about section.
- Search featured books by title or author.
- Input length validation, guarded event handlers and console error logging.
- Accessible search label, live result message, keyboard-friendly links and reduced-motion support.

## Run locally
1. Download or clone this repository.
2. Open `index.html` in a browser.
3. Use the search box to find a featured book by title or author.

No build tools or dependencies are required. The Google Fonts connection is optional; system fallback fonts are included.

## Project files
- `index.html` — semantic page structure and content.
- `style.css` — layout, typography, colors and responsive breakpoints.
- `script.js` — search behavior, input checks and error handling.
- `DESIGN_NOTES.md` — layout and design decisions.
- `TESTING.md` — manual test checklist.

## Error handling
Search logic is wrapped in `try...catch`. Unexpected errors are written to the browser console with a context label, and the user receives a friendly message instead of a broken page. Search input is limited to 60 characters.

## Future improvements
Connect the interface to a backend/API for real book records, login, issue/return tracking and librarian administration.
