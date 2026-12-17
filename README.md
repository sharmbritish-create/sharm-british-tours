# Sharm British Tours website

A simple website made only of files (HTML, CSS and JavaScript). It needs no database and no server, so GitHub Pages can host it for free.

## Files

| File | What it is |
|---|---|
| `index.html` | Home page |
| `sharm.html` | Sharm El Sheikh tours |
| `about.html` | About us |
| `terms.html` | Terms & Conditions (template text: change it to match your business) |
| `js/config.js` | **Your details**: WhatsApp, phone numbers, email, address, social links, reviews |
| `js/lang/` | Translations: Turkish, Polish, Russian, Italian (see section 5b) |
| `css/style.css` | Colours and design |
| `images/` | Logo and photos |
| `videos/` | The video in the top banner of the home page |
| `CREDITS.md` | Where each photo and the video come from |
| `brand/` | Your logo in all formats (PNG and SVG) |

## 1. Change your details

Open `js/config.js` in Notepad and fill in your email, office address, Instagram, Facebook and other links. Every WhatsApp button on the site uses the number in this file.

## 2. Logo

The `brand` folder has the logo in every format:

| File | Use it for |
|---|---|
| `profile-picture.png` | WhatsApp Business, Instagram, Facebook profile picture |
| `logo-badge.png` / `.svg` | The round badge alone (stickers, watermark on photos) |
| `logo-horizontal.png` / `.svg` | Badge and name side by side, on white or light backgrounds |
| `logo-horizontal-white.png` / `.svg` | Same, for dark backgrounds |
| `logo-stacked.png` / `.svg` | Badge above the name (flyers, posters, square posts) |

The folder `brand/option-b-sunset` has a second design (pyramids at sunset, small UK flag next to the name) in case you prefer it.

PNG files have a transparent background. SVG files can be printed at any size (banners, boat signs, T-shirts) without losing quality.

On the website, the badge is `images/logo.svg` and the browser tab icon is `images/favicon.svg`. To use a different logo, replace those two files and keep the same names.

## 3. Photos and video

The photos in `images/` and the banner video in `videos/` are free stock media from Pexels (free for business use, no credit needed). The list of sources is in `CREDITS.md`.

Your own photos from your trips are always better. To change a picture, the easiest way is to save your photo **with the same file name** (for example your own boat photo as `images/tiran-boat.jpg`) and replace the old file.
Keep each photo under about 500 KB so the site loads fast.

To change the banner video, replace `videos/hero.mp4` (big screens) and `videos/hero-720.mp4` (phones) with your own MP4 files. Keep them short (5-15 seconds) and under 10 MB.

## 4. Prices

In `sharm.html` each tour shows `Price On request`. To show a price, change `<strong>On request</strong>` to `<strong>From &pound;35</strong>` (or any price). Leave `<span>Price</span>` as it is: that word is translated into the other languages.

## 5. Reviews

The reviews section stays hidden until you add **real** reviews from your guests in `js/config.js`.

## 5b. Languages

The site is in English, Turkish, Polish, Russian and Italian. Visitors pick a language with the globe button in the menu bar. A visitor whose browser is set to Turkish, Polish, Russian or Italian sees that language straight away; everyone else sees English. The site remembers the choice.

- **Links in one language**, for ads or social posts: add `?lang=` and the language code to the address: `tr`, `pl`, `ru`, `it` or `en`. For example `https://www.sharmbritish.uk/?lang=ru` or `https://www.sharmbritish.uk/sharm.html?lang=it`.
- **The translations** are in `js/lang/` (`tr.js`, `pl.js`, `ru.js`, `it.js`). Each line is `"English text": "translation"`. The English text on the left must be exactly the same as in the page.
- **If you change English text in a page**, that text shows in English in the other languages until you also change it in the four language files. Nothing breaks. For example, a price you type instead of "On request" stays as you wrote it in every language.
- **WhatsApp messages** a visitor sends from the site are in the visitor's language. Tour messages also give the tour's English name in brackets, so you know which tour they mean.
- The translations say your team speaks **English**. If you have staff who speak Turkish, Polish, Russian or Italian, you can say so in that language's file.
- The translations were written carefully, but have a native speaker check them, above all the Terms & Conditions.

## 6. Look at the site on your PC

Double-click `index.html`. It opens in your browser.

## 7. Put the site on GitHub

1. Sign in at https://github.com and click **New repository**. Name it, for example, `sharm-british-tours`. Choose **Public** (free GitHub Pages needs a public repository) and click **Create repository**.
2. Click **uploading an existing file**. Drag in **everything inside** this folder (the `.html` files and the `css`, `js`, `images` and `videos` folders), not the folder itself. Click **Commit changes**.
3. Go to **Settings > Pages**. Under **Build and deployment**, set **Source** to *Deploy from a branch*, choose branch **main** and folder **/ (root)**, then click **Save**.
4. After about a minute the site is live at `https://YOUR-GITHUB-NAME.github.io/sharm-british-tours/`.

## 8. Connect your own domain

1. In GitHub: **Settings > Pages > Custom domain**, type your domain (for example `www.yourdomain.com`) and click **Save**. GitHub adds a file named `CNAME` to the repository; keep it.
2. Where you bought the domain, open the DNS settings and add:

   | Type | Name | Value |
   |---|---|---|
   | A | @ | 185.199.108.153 |
   | A | @ | 185.199.109.153 |
   | A | @ | 185.199.110.153 |
   | A | @ | 185.199.111.153 |
   | CNAME | www | YOUR-GITHUB-NAME.github.io |

3. Wait until GitHub shows the domain as working (this can take a few hours), then tick **Enforce HTTPS**.

## Changing the site later

Edit the file on your PC, then on GitHub open the same file, click the pencil icon (or upload the new file again) and commit. The live site updates in about a minute.
