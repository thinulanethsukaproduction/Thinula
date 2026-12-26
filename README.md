# Thinula Nethsuka Production — v2.0 (Live Sync + Admin Panel)

Official solo portfolio, interactive package explorer, quotation system, and Supabase-connected Admin Panel for **Thinula Nethsuka Production** (Founder & CEO: Thinula Nethsuka).

## 1. GitHub + Cloudflare Pages Upload

1. Extract this `.zip` file.
2. Upload **all extracted files and folders** directly to the root of your GitHub repository (`github.com/thinulanethsukaproduction/Thinula/upload`).
   - Make sure `index.html` and `admin.html` sit directly at the root (not inside an extra folder).
3. Cloudflare Pages settings:
   - **Production branch:** `main`
   - **Framework preset:** `None`
   - **Build command:** *(blank)*
   - **Build output directory:** *(blank / `/`)*

## 2. Connect Supabase (Live Sync & Admin Panel)

1. Open your **Supabase Dashboard → SQL Editor**.
2. Open `supabase-schema.sql` from this project, copy everything, paste into SQL Editor, and click **Run**.
3. Go to **Authentication → Users → Add user → Create new user** to create your Admin email & password for `admin.html`.
4. Go to **Project Settings → API** and copy:
   - **Project URL**
   - **anon / public key** *(Never use `service_role`!)*
5. Open `js/config.js` and paste those two values into `SUPABASE_URL` and `SUPABASE_ANON_KEY`, then commit/upload `js/config.js` to GitHub.
6. Visit `https://thinulanethsukaproduction.pages.dev/admin.html` and sign in!

## 3. Update Email & Social Media Links

Open `js/config.js` and fill in your real `EMAIL`, `FACEBOOK_URL`, `YOUTUBE_URL`, and `TIKTOK_URL` whenever ready.
