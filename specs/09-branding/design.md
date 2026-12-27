# 09 Branding and repo presentation: design

- **Icon:** `app/icon.svg`, a pale fern leaf on `#1c5a3c`. Next.js links it, `app/apple-icon.png` and `app/opengraph-image.png` by file name. The two PNGs were rendered from the SVG in Chrome. Render them again if the icon changes.
- **Header:** the icon and name take the left side, the two buttons stay on the right, and the page title moves below. The icon image has empty alternative text, since the name is beside it.
- **Preview address:** Next.js builds the picture's full address from Vercel's production address at build time. After the address changes, the site must be deployed again.
- **Screenshots:** `docs/portal-light.png` and `docs/portal-dark.png`, switched by the reader's theme.
- **Rename:** GitHub redirects the old repo address. Vercel does not promise to keep the old site address.
