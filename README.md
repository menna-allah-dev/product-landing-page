# Product landing page — Aseer

A one-page storefront for a fictional Cairo cold-press juice brand: hero, three feature blocks, a short brand clip and three price cards.

Live: https://menna-allah-dev.github.io/product-landing-page/

## Where it comes from

The page started as the freeCodeCamp Responsive Web Design "Product Landing Page" project, completed on 22 January 2024. The page structure is the original work: a fixed header with logo and nav, an email capture form, a feature section, a video and a three-card price table.

Everything else was rewritten. The original was freeCodeCamp's "Original Trombones" sample selling brass instruments, with their copy, their logo and their images. This version is an invented juice brand, with original copy and original artwork.

## The brand is fictional

Aseer does not exist. The footer says so on the page, the email form says nothing is sent, and the "Add to box" buttons say no order was placed. Nothing on the page pretends to take money.

## Photography and video

All photography and the clip come from Pexels under the Pexels licence: free for commercial use, no payment and no attribution required. The page credits the photographers anyway. Every file is downloaded into the repo; nothing is hotlinked.

| File | Source | Photographer | Licence |
| --- | --- | --- | --- |
| `img/hero.jpg` | https://www.pexels.com/photo/39533227/ | Jahra Tasfia Reza | Pexels licence |
| `img/karkadeh.jpg` | https://www.pexels.com/photo/36630822/ | Mohamed Olwy | Pexels licence |
| `img/tamarind.jpg` | https://www.pexels.com/photo/34467107/ | Abner Velázquez | Pexels licence |
| `img/aseer-clip.mp4` | https://www.pexels.com/video/hibiscus-tea-and-lemon-slice-854414/ | Pixabay | Pexels licence |

The Aseb card has no photograph. There is no sugarcane juice photograph on Pexels in this register, and putting another green juice there under a sugarcane name would have been wrong, so the card is a dark label: product name, price, and the pale yellow-green of the drink as its only colour.

The stills were cropped, graded darker and warmer, and resized for the web, so all four images sit in the same register: deep red drinks, dark surroundings, warm light. The clip was cropped off its kitchen wall, trimmed to six seconds, graded to match, and re-encoded at 960x540 so the page stays light on a phone; the poster frame is taken from the graded clip.

The wordmark in `img/logo.svg` was drawn for this project.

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
