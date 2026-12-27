# Product landing page — Aseer

A one-page storefront for a fictional Cairo cold-press juice brand: hero, three feature blocks, a short brand clip and three price cards.

Live: https://menna-allah-dev.github.io/product-landing-page/

## Where it comes from

The page started as the freeCodeCamp Responsive Web Design "Product Landing Page" project, completed on 22 January 2024. The page structure is the original work: a fixed header with logo and nav, an email capture form, a feature section, a video and a three-card price table.

Everything else was rewritten. The original was freeCodeCamp's "Original Trombones" sample selling brass instruments, with their copy, their logo and their images. This version is an invented juice brand, with original copy and original artwork.

## The brand is fictional

Aseer does not exist. The footer says so on the page, the email form says nothing is sent, and the "Add to box" buttons say no order was placed. Nothing on the page pretends to take money.

## Artwork

- Logo, bottle illustrations and the hero scene are SVG drawn for this project. No stock images, no external requests.
- The clip in the "How it works" section is a short zoom over that artwork, encoded locally as H.264.

## What was fixed from the original

- `rel="sheetstyle"` meant the stylesheet never loaded and the page rendered unstyled. Now `rel="stylesheet"`.
- The page had no `h1`. The hero headline is now the `h1`.
- Three elements shared `id="price"`, and `id="icon"` / `id="desc"` were repeated. All are classes now.
- A global `div { display: flex }` rule was forcing every div on the page into a flex row. Removed.
- `input type="submit"` was being used as a button outside any form. Now `<button type="button">`.
- The form posted to a freeCodeCamp endpoint. It no longer posts anywhere and says so.
- Font Awesome was loaded from a CDN for three icons. They are inline SVG now, so the page has no third-party requests at all.
- The media query that turned the page light blue under 600px is gone; the layout actually reflows now.
- Focus styles, a skip-safe header offset and real `alt` text were added.

## Stack

Plain HTML, CSS and JavaScript. No build step, no dependencies. Open `index.html` in a browser, or serve the folder with `python3 -m http.server`.
