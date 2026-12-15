# Floodloom Deployment Guide (`DEPLOY.md`)

This project is pre-configured as a **zero-CDN, pure static Vite + React + TypeScript application** (`dist/`) designed for **GitHub + Cloudflare Pages** deployment and **instant, VPN-free loading in Mainland China**.

---

## 1. Local Pre-Flight Verification

Before pushing to GitHub, confirm the production static bundle builds with zero TypeScript or Vite errors:

```bash
cd /Users/ddd/.gemini/antigravity/scratch/floodloom
npm install
npm run build
```

Expected result:
- `tsc -b && vite build` exits with code `0`.
- Static assets, local `@fontsource` `.woff2` fonts, official adaptive PNG logos (`public/assets/`), and 35mm documentary visuals (`public/images/`) compile cleanly into `dist/`.

---

## 2. Initialize GitHub Repository & Push via SSH

1. Create a new empty repository on GitHub named **`floodloom`** (do **not** auto-generate README or `.gitignore` on GitHub so push has zero merge conflicts).
2. Run the following commands in your terminal:

```bash
cd /Users/ddd/.gemini/antigravity/scratch/floodloom

# 1. Initialize Git on main branch
git init -b main

# 2. Stage all project files (node_modules and dist are excluded via .gitignore)
git add .

# 3. Create initial release commit
git commit -m "feat: initial Floodloom official website for Conrad Challenge"

# 4. Add your GitHub SSH remote (replace <YOUR_GITHUB_USERNAME> with your account/org)
git remote add origin git@github.com:<YOUR_GITHUB_USERNAME>/floodloom.git

# 5. Push to GitHub
git push -u origin main
```

> **SSH Key Tip**: If `git push` prompts for SSH authentication, verify your SSH key with `ssh -T git@github.com`.

---

## 3. Connect to Cloudflare Pages (Zero-Error Build Config)

1. Log in to the **Cloudflare Dashboard** → **Workers & Pages** → **Create** → **Pages** tab → **Connect to Git**.
2. Select your GitHub account and choose the **`floodloom`** repository.
3. Enter the exact build settings below:

| Setting | Value |
| :--- | :--- |
| **Project name** | `floodloom` |
| **Production branch** | `main` |
| **Framework preset** | `Vite` |
| **Build command** | `npm run build` |
| **Build output directory** | `dist` |
| **Root directory** | `/` *(leave default empty/root)* |

4. *(Optional Recommended Environment Variable)* Under **Environment variables (Production & Preview)**, add:
   - `NODE_VERSION` = `20`
5. Click **Save and Deploy**. Within ~45 seconds, your site will go live at `https://floodloom.pages.dev` (and every future `git push` to `main` will auto-deploy).

---

## 4. Bind Custom `floodloom.us` Domain on Porkbun + Cloudflare

*(Note: `*.pages.dev` subdomains are sometimes throttled in Mainland China; binding your Porkbun `floodloom.us` domain via Cloudflare Nameservers ensures fast VPN-free Mainland China access.)*

1. **Add `floodloom.us` to Cloudflare DNS**:
   - In Cloudflare Dashboard → **Websites (Account Home)** → **Onboard a domain / Add a domain** → enter **`floodloom.us`** → select the **Free** plan.
   - Cloudflare will display **2 Cloudflare Nameservers** (e.g., `xxxx.ns.cloudflare.com` and `yyyy.ns.cloudflare.com`). Keep this tab open.
2. **Replace Nameservers in Porkbun (`porkbun.com`)**:
   - Log in to **Porkbun** → **Domain Management** → click **`floodloom.us`**.
   - Locate **AUTHORITATIVE NAMESERVERS** on the right/details panel and click **Edit**.
   - Delete Porkbun's 4 default `*.porkbun.com` nameservers, paste Cloudflare's **2** `*.ns.cloudflare.com` nameservers (one per line), and click **Submit**.
   - Return to Cloudflare and click **Check nameservers now** (propagation usually takes 5–30 minutes).
3. **Bind `floodloom.us` to Cloudflare Pages**:
   - Open **Workers & Pages** → **`floodloom`** → **Custom domains** → **Set up a custom domain**.
   - Add **`floodloom.us`** and **`www.floodloom.us`** → click **Activate domain**.
   - Cloudflare automatically provisions DNS records and HTTPS SSL certificates (**Full** / **Full (strict)** SSL).

---

## 5. Mainland China No-VPN Direct-Access Verification Checklist

Once DNS & SSL show **Active** (typically 2–10 minutes after nameserver propagation):

1. **Disconnect all VPN / Proxy tools** on both a desktop computer and a mobile phone (test on both Wi-Fi and Mainland 4G/5G cellular data).
2. Visit `https://floodloom.us`:
   - **First Contentful Paint (< 1.5s)**: Confirm `Inter Tight`, `Instrument Serif`, and `JetBrains Mono` fonts load immediately from `/assets/*.woff2` with zero blocked `fonts.googleapis.com` requests in DevTools Network tab.
   - **Bilingual Switch**: Confirm default language is **English (`EN`)** and clicking **`中文`** instantaneously translates all headings, tables, CAD labels, and chapters.
   - **Dual-Division Video**:
     - Switch to **`China Division (Bilibili / Direct)`** and verify playback works cleanly without VPN once your Bilibili `embedUrl` is pasted into `src/config/siteConfig.ts`.
     - Confirm selecting `Global Division (YouTube Unlisted)` does **not** block or freeze page rendering before clicking play.

---

## 6. Routine Team Content Updates (Single-File Edit)

All copy, product names, engineering status tags (`Design Target` / `Prototype Verified`), video embed URLs, and non-captain team member titles are centralized in:
- `src/config/siteConfig.ts`

To replace any R&D documentary placeholder photo with real lab/field photography, drop your `.jpg` with the identical filename into `public/images/` (see `ASSETS_GUIDE.md`), then run `git commit -am "chore: update assets and video links" && git push`.
