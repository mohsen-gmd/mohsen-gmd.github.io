# Mohsen GMD

[View the live portfolio](https://mohsen-gmd.github.io/)

The homepage links to 16 project directories. Each directory contains an independent HTML page and the artwork it uses. The shared hero assets and the locally hosted Montserrat font are under `assets/`. The site uses plain HTML, CSS and JavaScript.

Run `python3 -m http.server 8080` in this directory and open [the local site](http://localhost:8080/) to preview changes. Publishing to `main` automatically updates GitHub Pages.

Edit `index.html` to rearrange the logo grid. The Projects popover uses the thumbnails, names, summaries and accent colors in `navigation.js`. Keep its order and the previous and next links on the project pages in sync with the grid. The shared `<portfolio-footer>` component is defined in `footer.js`. Shared layouts are in `style.css`, scroll animations are in `reveal.js`, and the full-size artwork viewer is in `viewer.js`.

Each case study has one decorative `backdrop.webp` behind its content. Keep `work-*.webp` files free of captions and surrounding artwork. Place each label in a `figcaption` and keep the screenshot link around the image only. The project, cover and footer motion follows the visitor’s reduced motion settings.

The public résumé appears on the homepage and in `about/index.html`. Update both copies together. The contact links also appear in `contact/index.html`.

The [Codex](https://lobehub.com/icons/codex), [Claude Code](https://lobehub.com/icons/claudecode) and [GitHub](https://lobehub.com/icons/github) icons are from LobeHub under the [MIT license](assets/profile/LobeHub-LICENSE.txt).
