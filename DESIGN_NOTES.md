# Design Notes

## Goal
Create a welcoming, responsive landing page for a Library Management System that encourages visitors to explore books.

## Layout
- Header: brand, primary navigation and browse-books link; uses Flexbox.
- Hero: two-column grid with introductory content and a CSS illustration.
- Highlights: four-column CSS Grid row.
- Featured collection: four-column book-card grid and search form.
- About callout and footer: clear closing sections.

## Responsive behavior
- At widths up to 850px, book cards use two columns and spacing is reduced.
- At widths up to 600px, the hero becomes one column, navigation moves to its own row, highlights use two columns, and the footer stacks vertically.

## Typography and visual system
- Playfair Display is used for expressive headings.
- DM Sans is used for readable interface text.
- Deep green communicates trust and calm; warm cream keeps the page soft and book-focused; orange is a small accent.
- CSS-generated book covers and illustration avoid external image dependencies.

## Accessibility
- Semantic landmarks and heading hierarchy.
- A visually hidden label for the search input.
- `aria-live` result announcements.
- Visible keyboard focus is provided by browser defaults; reduced-motion preference is respected.
