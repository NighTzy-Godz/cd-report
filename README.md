# Crimson Noir
Needs Node 20+.

    npm install        # needs internet once
    npm run dev
    npm run build
    npm run preview    # serves dist locally, works offline

- Edit content, slide order and visibility in `src/data/presentationData.ts`. Slide sections and optional content fields may be omitted; omitted sections are skipped even if still listed in `order`. Keep at least one visible section. A new slide also needs a branch in `src/slides/index.tsx`.
- Set each `image` value to a public image URL that does not require sign-in. Alternatively, put local photos in `public/assets/` and use paths like `assets/name.jpg`.
- Fonts come from @fontsource packages (SIL OFL) and are bundled into the build.
- `base: './'` lets `dist/` run on GitHub Pages, Netlify, Vercel or an internal server. Serve it over HTTP, not by opening the file.
- Lenis and ScrollTrigger are intentionally omitted: slides change one at a time, so there is no page scroll to control.
- Small screens: scroll vertically within a slide, swipe sideways to change slides.


let me test

test test

test agaub