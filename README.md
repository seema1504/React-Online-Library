# Online Library (React + Vite)

A simple online library system built with React, Vite, React Router, and Redux Toolkit.

## Getting Started

1. Install dependencies:

```bash
npm install
```

2. Run the dev server:

```bash
npm run dev
```

3. Open the printed local URL.

## Features
- Home page with categories and popular books
- Browse page with category filter via `/books/:category` and search (title/author)
- Book Details page via `/book/:id`
- Add Book page using Redux state and form validation; redirects to Browse and shows the new book at the top
- 404 page that shows the invalid URL and links back home
- Basic styling (utility classes) compatible with Tailwind naming

## Project Structure
- `src/store` Redux store and slice
- `src/pages` Route pages
- `src/components` Reusable components (Header)
- `src/layouts` Layout with header and routed content

## Notes
- Tailwind class names are used; minimal CSS fallbacks are provided in `src/index.css` so the app works even if Tailwind is not compiled.
- Before submitting, remove the `node_modules` folder if compressing the project.
