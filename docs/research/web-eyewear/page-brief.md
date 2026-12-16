# LUNIA — Sun category clone

## Route map

| Source | Local |
| --- | --- |
| `https://www.web-eyewear.com/product-category/sun/` | `/product-category/sun/` |
| Root convenience route | `/` |

## Observed layout

- Fixed 56px header with the LUNIA wordmark in a left cell.
- Desktop header navigation plus a category strip below the header; the strip overlaps the product grid.
- Four product columns at desktop widths and two columns below 991px.
- Product cards use a square image followed by an 89px desktop / 91px mobile title row.
- Hovering a product swaps to the secondary image.
- Mobile catalogue opens as a white, full-width menu with 65px rows and a Sun sub-filter.
- Pagination and a two-column footer complete the first page.

## Local assets

Product images and the logo are stored in `public/sites/web-eyewear/`. Roboto weights used by the source are bundled under `public/sites/web-eyewear/fonts/`.

Out-of-scope product, editorial, social, policy, and store-finder links retain their source URLs and open in a new tab.
