# Druri Furniture – catalog website

A static catalog website (no shop, no checkout) in English, Albanian, German, Swedish and Norwegian.
Plain HTML, CSS and JavaScript – no build step, deploys to Vercel as-is.

## Update the live site
Upload changed files to your GitHub repository (same names, same folders) and click **Commit changes**.
Vercel publishes the new version automatically within about a minute.

## Where to change things
| What | File |
|---|---|
| Products (names and descriptions in 5 languages, photos, product codes, optional price) | `js/products.js` |
| Rooms / categories and their cover photo | `CATEGORIES` at the top of `js/products.js` (+ a `cat.<id>` label in `js/i18n.js`) |
| All interface text (EN / SQ / DE / SV / NO) | `js/i18n.js` |
| Colours and fonts | top of `css/style.css` |
| Phone, email, opening hours | `index.html` (showroom section and product view) |
| Photos | `images/` |

## Adding a photo or a product
1. Put the photo in `images/` (landscape works best; keep it under ~500 KB).
2. In `js/products.js`, add the file name to the product's `photos` list – the first photo is shown on the card.
3. For a new product, copy an existing block and change id, code, photos, name and desc (all 5 languages).
4. To show a price, add e.g. `price: 1490,` – without it the site shows "Price on request".
5. `design: true` marks pictures that are 3D renders instead of photos.

The phone number and email are placeholders.
