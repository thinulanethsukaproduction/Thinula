# Thinula Nethsuka Production — Website

Official portfolio & booking website for **Thinula Nethsuka Production** (Photography, Cinematography, Aerial Droneography & Multi-Camera Live Broadcast Engineering, Gampaha, Sri Lanka).

Built as a fast, zero-dependency static HTML/CSS/JS site with **English / සිංහල** language switching, interactive portfolio lightbox, availability calendar, and WhatsApp quotation builder — ready for **GitHub + Cloudflare Pages**.

---

## GitHub සහ Cloudflare Pages හරහා Upload කරන ආකාරය (How to Deploy)

1. **ZIP එක Extract කරන්න**  
   Extract `thinula-nethsuka-production-website.zip` on your computer.
2. **GitHub එකට Upload කරන්න**  
   Open `github.com/thinulanethsukaproduction/Thinula/upload` and drag **all extracted files and folders** (`index.html`, `css/`, `js/`, `images/`, `_headers`, `README.md`) directly into the upload area (make sure `index.html` is at the top level of the repository, not inside an extra folder).  
   Click **Commit changes**.
3. **Cloudflare Pages හි Connect කරන්න**  
   - Go to **Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git**.
   - Select your `Thinula` repository.
   - **Framework preset**: `None`
   - **Build command**: *(leave blank)*
   - **Build output directory**: `/` (or leave blank)
   - Click **Save and Deploy**.

Your site will be live automatically every time you push or upload updates to GitHub!

---

## Customize Your Details

- **Booked / Tentative Dates**: Open `js/app.js` and edit `BOOKED_DATES` and `TENTATIVE_DATES` arrays (format: `'YYYY-MM-DD'`).
- **Email / Social Links**: Search for `info@thinulanethsukaproduction.lk` in `index.html` and replace with your active email address. Update social links in the footer if needed.
- **Photos**: Replace files inside `images/` with your own real event photos using the exact same filenames (or add new items inside `portfolio-grid` in `index.html`).
