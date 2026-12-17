# Sujal Agarwal

A single-page portfolio built with Vite, GSAP, SVG and CSS. Fonts and images are served locally.

## Run

Use Node 22.12+ and npm. Run `npm ci` for a clean installation, then `npm run dev`.

## Publish

Run `npm run build` and serve the contents of `dist/` at the root of a static host. Use `npm run preview` to check the production output locally. No server functions or API keys are required.

## Verify

Run `npm test` after building. Playwright uses installed Google Chrome and a temporary Vite preview server on loopback. It checks cloud coverage by comparing two different backgrounds behind the scene change. It also checks heading bounds, text selection, project placement, drag and wheel gestures, keyboard controls, navigation, the skills ticker, timeline alignment, the direct Achievements link and email copying. Screenshots appear in `.impeccable/review/`.

## Edit

- `index.html` holds the profile, project descriptions and links. The name is a single selectable heading. Its wrapping and star are styled in CSS. The header and favicon share `public/monogram.svg`.
- `public/Sujal-Agarwal.pdf` is the website copy of the supplied résumé with the phone number removed. Check contact details before replacing it.
- `style.css` sets the base layout and selection colors and loads Orbitron, Anton, Bricolage Grotesque and Permanent Marker. `type.css` styles hand lettering and highlights.
- `about.css` and `timeline.css` style the biography and achievements. `about.js` animates the illustration, scrolling skills and progress line. Add entries to the relevant year in `index.html` and update the entry count in `qa.mjs`.
- `main.js` coordinates the scroll timeline, navigation, keyboard interactions and reduced motion.
- `clouds.js` draws the cloud layers and paper airplane. Keep the scene switch inside the opaque part of the transition.
- `gallery.js` maps document scroll, dragging and horizontal gestures to one GSAP timeline. Each unit corresponds to 1svh. Align the work and code anchors in `work.css` with the reading intervals.
- The generated artwork in `public/` includes the sky, astronaut, laptop mascot, computer and arcade machine. The two device screens show illustrative examples, including sample search results and scores. They do not fetch live data.

