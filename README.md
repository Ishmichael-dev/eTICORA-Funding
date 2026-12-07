# eTICORA Ltd — Project Presentation & Funding Transparency Website

Static, responsive single-page website for **eTICORA Ltd** (Rwanda) presenting the project overview, four-month funding requirement (`RWF 15,000,000` / indicative `~€9,393` at `1 EUR = 1,596.89 RWF`), verified grant channels, and accountability commitments.

## File Structure

- `index.html` — Page structure and SEO metadata
- `styles.css` — Deep navy, white/slate, gold, cyan, and restrained red institutional fintech styling
- `config.js` — **Single file to edit** for video links, account details, EUR/RWF conversion rate, contact info, and social placeholders
- `app.js` — Renders budget allocations, video gallery, verified channels, copy buttons, and mobile navigation
- `assets/eticora-logo.png` — Official eTICORA brand logo
- `vercel.json` — Security headers and static caching rules for Vercel

---

## How to Update Content Easily

Open `config.js` in any text editor:

1. **Add Project Videos**:
   Find `videos` and paste a YouTube URL (e.g., `https://www.youtube.com/watch?v=...`), Vimeo URL, or `.mp4` path into `embedUrl` for each video slot.
2. **Update EUR / RWF Exchange Rate**:
   Update `funding.eurToRwfRate` (currently `1600`) and `funding.rateNote`. All EUR equivalents update automatically.
3. **Update Bank or Mobile Money Details**:
   Edit `channels` to modify account names, numbers, SWIFT codes, or references.
4. **Add Social Links**:
   Fill in `url` under `socialLinks` (LinkedIn, X, Instagram, YouTube).

---

## Publishing Online Using Vercel

### Method A: Fastest (GitHub + Vercel Dashboard)

1. Create a GitHub repository (e.g., `eticora-funding`) and push all files in this folder (`index.html`, `styles.css`, `app.js`, `config.js`, `vercel.json`, and `assets/`).
2. Sign in to [vercel.com](https://vercel.com) (using your GitHub account).
3. Click **Add New... → Project** and import your `eticora-funding` repository.
4. Keep **Framework Preset** as `Other` (no build command needed; output directory is `.`).
5. Click **Deploy**. Your site will be live within ~30 seconds at a `*.vercel.app` URL.

### Method B: Direct CLI Deploy (No GitHub Required)

1. Install Node.js if not already installed, then run:
   ```bash
   npm install -g vercel
   ```
2. Navigate to this project folder and deploy:
   ```bash
   cd eticora-funding
   vercel --prod
   ```
3. Follow the prompts to log in and confirm the project directory.

---

## Connecting Your Custom Domain (`eticora.com`)

1. In your Vercel project dashboard, open **Settings → Domains**.
2. Enter `eticora.com` and click **Add** (Vercel will usually prompt to also add `www.eticora.com` and redirect it—recommended).
3. Log in to your domain registrar (where `eticora.com` is registered) and open **DNS Management**.
4. Add the DNS records displayed by Vercel:
   - **Root domain (`@` / `eticora.com`)**: `A` record pointing to `76.76.21.21` (or the IP shown in Vercel's Domains panel).
   - **`www` subdomain (`www.eticora.com`)**: `CNAME` record pointing to `cname.vercel-dns.com`.
   - *(Note: If you have existing email MX records for `@eticora.com` such as `ishmichael@eticora.com`, do NOT delete or alter your `MX` or `TXT`/SPF records—only update the `A` and `www` `CNAME` records.)*
5. Return to Vercel **Settings → Domains** and wait for **Valid Configuration** and automatic **SSL/HTTPS certificate** provisioning (usually 5–30 minutes, up to 24 hours for global DNS propagation).
