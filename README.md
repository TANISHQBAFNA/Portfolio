# tanishqbafna.com

A static portfolio: plain HTML, CSS and JavaScript. No build step, no packages.

## Folders

| Path | What it is | Published |
| --- | --- | --- |
| `public/` | The whole website | yes |
| `scripts/` | Checks and the chapter copier | no |
| `docs/` | Design notes | no |
| `firebase.json` | Hosting settings | no |

## Preview

Double-click `public/index.html`, or serve it:

    cd public && python3 -m http.server 4321

then open http://localhost:4321.

## Publish with Firebase Hosting (Google)

Once:

1. Create a project at https://console.firebase.google.com.
2. Install the tool (needs Node.js): `npm install -g firebase-tools`
3. `firebase login`
4. In this folder: `firebase use --add` and pick the project.

Each time you publish:

    firebase deploy --only hosting

Then, once: in the Firebase console open Hosting, choose **Add custom domain**, enter
`tanishqbafna.com` (and `www.tanishqbafna.com`, redirected to it) and add the DNS records
it shows at your domain registrar.

## After the first publish

- Add the domain to https://search.google.com/search-console and submit `https://tanishqbafna.com/sitemap.xml`.
- Check the share card by pasting the address into LinkedIn's Post Inspector.

## Editing

- After changing `about.html` or `resume.html`, run `node scripts/build-book.js`
  so the home book gets the same words. Contact's words are on the back cover, in `index.html`.
- `public/scroll.html` is the same portfolio as one scrolling page. After changing the home cover, contents,
  back cover or any `?v=` number, run `node scripts/build-scroll.js`.
- CSS, JS and images are cached for a week. When you change a CSS or JS file, raise the `?v=`
  number on it in the pages. Give a changed image a new name.
- Change `lastmod` in `public/sitemap.xml` when a page changes.
- Comic dot textures: `node scripts/make-comic-textures.js`

## Checks

    node scripts/build-book.js --check
    node scripts/check-sme-case.js
    node scripts/test-iris-motion-gate.js
    node scripts/check-multiverse-ux.js
