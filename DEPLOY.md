# Deploy LuxeStore to GitHub Pages

## Prerequisites
- [Git](https://git-scm.com/downloads) installed
- [GitHub account](https://github.com)
- GitHub CLI or access to github.com

---

## Step 1 — Create a GitHub Repository

1. Go to https://github.com/new
2. Name it `retailer-app`
3. Keep it **Public**
4. Do NOT initialize with README (we'll push our own)
5. Click **Create repository**

---

## Step 2 — Update the homepage URL

Open `package.json` and replace the homepage line:

```json
"homepage": "https://YOUR_GITHUB_USERNAME.github.io/retailer-app",
```

Replace `YOUR_GITHUB_USERNAME` with your actual GitHub username.

Also update `vite.config.js` if your repo name differs from `retailer-app`:

```js
base: '/retailer-app/',   // change to your repo name
```

---

## Step 3 — Push code to GitHub

Open a terminal in the `retailer-app` folder and run:

```bash
git init
git add .
git commit -m "Initial commit: LuxeStore retailer app"
git branch -M main
git remote add origin https://github.com/YOUR_GITHUB_USERNAME/retailer-app.git
git push -u origin main
```

---

## Step 4 — Deploy to GitHub Pages

```bash
npm run deploy
```

This runs `npm run build` then pushes the `dist/` folder to the `gh-pages` branch automatically.

---

## Step 5 — Enable GitHub Pages

1. Go to your repo on GitHub
2. Settings → Pages
3. Source: **Deploy from a branch**
4. Branch: `gh-pages` / `/ (root)`
5. Save

Your site will be live at:
**https://YOUR_GITHUB_USERNAME.github.io/retailer-app**

---

## Re-deploying after changes

```bash
npm run deploy
```

That's it — one command redeploys.
