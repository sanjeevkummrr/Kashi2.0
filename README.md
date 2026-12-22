# Unseen Kashi — The Soul of Varanasi

A fast, bilingual (English + हिंदी) travel guide to Varanasi's hidden temples, sacred ghats, heritage landmarks and famous Banarasi food. Built as a plain static site. No build step, no backend.

**Live site:** https://sanjeevkummrr.github.io/Kashi2.0/

---

## What is inside

- **68 curated places** — 38 temples, 9 ghats, 14 heritage sites and 7 food stops, each with photos, timings, a short story and a Google Maps link.
- **English / Hindi toggle** — every label, place description and message has a Hindi version.
- **My Trail** — add places to your own route, reorder them, save it in your browser, share it with a link or on WhatsApp, print it, or send it as a PDF.
- **Kashi Live** (`live.html`) — interactive map, places near you, trip planner, distance calculator, sunrise/sunset, weather and crowd hints.
- **Today in Kashi** — a small strip on the home page with live weather and a tip for the day.
- **Photo gallery** — local WebP photos, no external image host.
- **Reviews** — visitors post a star rating and a text review. Reviews can be stored in a Google Sheet so every visitor sees them.
- **WhatsApp contact** — one number at the top of `script.js` for all chat and enquiry buttons.
- **Works offline** — a service worker caches the pages, so the site opens without a network.
- **Installable app** — web app manifest and icons, so users can add it to their home screen.
- **Share cards and SEO** — Open Graph image, canonical links, sitemap, robots.txt and schema.org data.
- **Custom 404 page** with links back to the guide.

## Pages

| Page | What it shows |
| --- | --- |
| `index.html` | Home — hero, Today in Kashi, featured places, My Trail, FAQ, gallery, about, contact, reviews |
| `catalog.html` | All places with search and category filters |
| `temples.html` | Temple list |
| `ghats.html` | Ghat list |
| `heritage.html` | Heritage list |
| `food.html` | Food list |
| `live.html` | Map, weather, nearby places and trip planner |
| `404.html` | Not found page |

## Tech

- Plain HTML, CSS and JavaScript. No framework, no bundler.
- Leaflet (self-hosted in `vendor/leaflet/`) for maps.
- Open-Meteo for weather.
- Google Apps Script + Google Sheets for public reviews (optional).
- Service worker and web app manifest for offline use and install.

## Run it locally

Just open `index.html` in a browser. Some features (service worker, install prompt) need a local server:

```bash
# any static server works
python3 -m http.server 8080
# then open http://localhost:8080
```

## Change the WhatsApp number

Open `script.js` and edit the first line:

```js
const WHATSAPP_NUMBER = "919169203351"; // country code + number, no + or spaces
```

## Store reviews in a Google Sheet

By default, reviews are saved only in the visitor's browser. To show the same reviews to all visitors, use a free Google Sheet:

1. Create a new sheet at https://sheets.new. Name it "Unseen Kashi Reviews".
2. In the sheet, click **Extensions → Apps Script**.
3. Delete everything in the editor. Paste the full contents of `google-apps-script.gs`. Click **Save**.
4. Click **Deploy → New deployment**. Pick **Web app** as the type.
   - **Execute as:** Me
   - **Who has access:** Anyone
5. Click **Deploy** and allow the permissions Google asks for.
6. Copy the web app URL. It ends with `/exec`.
7. Open `script.js` and paste the URL:

```js
const REVIEWS_SHEET_URL = "https://script.google.com/macros/s/YOUR_ID/exec";
```

8. Upload the site again. Send one test review to check it.

The script makes a **Reviews** sheet with the columns **Date | Name | Rating | Review**. Each new review is added as a row. To remove a review, delete its row in the sheet. To show the newest reviews first, the script sorts them when it reads the sheet.

If you edit `google-apps-script.gs` later, use **Deploy → Manage deployments → Edit → New version**. The URL stays the same.

To add a review by hand without the sheet, add an item to `publishedReviews` in `script.js`:

```js
{ name: "Visitor name", rating: 5, text: "Great guide!", date: "2026-12-22" }
```

## Add a new place

Open `script.js` and add an item to the `destinations` array. Follow the same fields as the other items:

```js
{
  id: 69,
  name: "Place name",
  nameHi: "जगह का नाम",
  category: "Temple", // Temple, Ghat, Heritage or Food
  description: "English description",
  descHi: "हिंदी विवरण",
  time: "6:00 AM – 8:00 PM",
  image: "images/thumbs/place-69.webp",
  map: "Place name, Varanasi"
}
```

If you use the live map, also add the coordinates in `live.js` under `placeCoords`.

## Publish on GitHub Pages

1. Push these files to a GitHub repository. Put them at the root of the repo, or in a folder that matches your site URL.
2. In the repo, open **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**, then branch `main` and folder `/ (root)`.
4. Wait a minute and open `https://YOUR-USERNAME.github.io/YOUR-REPO/`.
5. If your site URL is different from `https://sanjeevkummrr.github.io/Kashi2.0/`, update the absolute links in each HTML file (`canonical`, `og:url`, `og:image`), `sitemap.xml` and `robots.txt`.

## Project files

```
index.html               Home page
catalog.html             All places with filters
temples.html             Temple list
ghats.html               Ghat list
heritage.html            Heritage list
food.html                Food list
live.html                Live map, weather and trip planner
404.html                 Not found page
style.css                All styles
script.js                Data, language, trail, share, reviews
live.js                  Map, weather, nearby and trip planner
sw.js                    Service worker (offline cache)
manifest.json            Web app manifest and icons
google-apps-script.gs    Google Sheet review storage script
robots.txt               Search engine rules
sitemap.xml              Site map
images/                  Photos, icons, gallery and place thumbnails
vendor/leaflet/          Self-hosted Leaflet map library
```

## Before you deploy a change

- Change `CACHE_NAME` in `sw.js` (for example `unseen-kashi-v6`) so returning visitors get the new files.
- Check the page in a normal browser and in a private window.
- Review new photos and text. Keep photos small, in WebP when possible.

## Credits

Photos are used for place illustration. Map tiles are provided by Esri and OpenStreetMap contributors. Weather data is from Open-Meteo. Leaflet is licensed under BSD-2-Clause.

## License

Free to use and share. Please keep the credit to Unseen Kashi.
