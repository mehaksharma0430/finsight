# FinSight Deployment Guide

Your FinSight homepage is **production-ready** and can be deployed to any of these platforms:

## 1. **Vercel** (Recommended - 30 seconds)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy from project directory
cd "/Users/ronak/websites/Mehak website"
vercel --prod
```

Your site goes live instantly at `your-project.vercel.app`

---

## 2. **Netlify** (Drag & Drop - 1 minute)

1. Go to [netlify.com](https://netlify.com) and sign in
2. Click "Add New Site" → "Deploy manually"
3. Drag these 3 files into the box:
   - `index.html`
   - `styles.css`
   - `script.js`

Your site appears at `random-name.netlify.app` (you can customize the name)

---

## 3. **GitHub Pages** (Free, GitHub account required - 3 minutes)

```bash
# Initialize git repo
cd "/Users/ronak/websites/Mehak website"
git init
git add .
git commit -m "Initial commit: FinSight homepage"

# Create repo on github.com, then push
git remote add origin https://github.com/yourusername/finsight.git
git branch -M main
git push -u origin main
```

Then in your GitHub repo settings:
- Go to "Settings" → "Pages"
- Select "Deploy from a branch"
- Choose branch: `main`, folder: `/ (root)`
- Your site appears at `yourusername.github.io/finsight`

---

## 4. **Cloudflare Pages** (Advanced - 2 minutes)

```bash
# Build first
npm run build

# Deploy the dist/ folder
# Go to dash.cloudflare.com → Pages → Create project
# Connect your GitHub repo and set build command to: npm run build
# Deploy folder: dist/client
```

---

## What You're Submitting

Once deployed, you'll have:

✅ **Live URL**: Your deployed FinSight homepage (e.g., `finsight.vercel.app`)

✅ **GitHub Repo**: This folder pushed to GitHub with:
- index.html (133 lines)
- styles.css (fully optimized, light + dark mode)
- script.js (theme toggle, scroll reveals, Konami code, dashboard interactivity)
- DECISIONS.md (1 page of decisions, trade-offs, AI usage)
- README.md (comprehensive documentation)
- package.json (for npm scripts)
- build.mjs (edge deployment script)
- .gitignore (standard Node setup)

✅ **DECISIONS.md**: Already written and ready to submit

---

## Verification Checklist (Before Submitting)

Visit your live URL and verify:

- [ ] **Hero loads in 3 seconds** with clear value prop ("See the whole story of your money")
- [ ] **Strong CTA** ("Explore the live demo") with arrow that moves on hover
- [ ] **Working dashboard** with 7D/30D/3M range switcher
  - Click each button
  - Balance, spending, chart, and progress ring update smoothly
  - All data labeled "fictional sample data"
- [ ] **No fake testimonials, logos, or user counts** in any section
- [ ] **Dark mode toggle** in top-right corner
  - Click it, theme switches instantly
  - All elements readable in both light and dark
  - Theme preference persists on page reload
- [ ] **Mobile at 390px width**
  - No horizontal scroll
  - Dashboard is single column
  - Sidebar is hidden
  - Text is readable
  - All buttons are tappable
- [ ] **Desktop at 1440px width**
  - Full layout visible
  - Dashboard is 2-column
  - Sidebar is visible
  - All decorative orbits rendered
- [ ] **Keyboard navigation** (Tab through the page, test theme toggle with Enter)
- [ ] **Scroll animations** (Refresh page, watch sections fade in as you scroll)
- [ ] **Easter egg** (Press Konami code: ↑ ↑ ↓ ↓ ← → ← → B A, status dot shimmers)
- [ ] **Lighthouse score** (Should be 95+ for Performance & Accessibility)

---

## Submission Form

Once verified, submit through: **https://forms.gle/qeqpHhvYGWA3ftY69**

You'll need:
1. **Live URL** (your deployed site)
2. **GitHub repo link** (where you pushed the code)
3. The DECISIONS.md is already in the repo

---

## Quick Links

- **Vercel Dashboard**: https://vercel.com/dashboard
- **Netlify Dashboard**: https://app.netlify.com
- **GitHub New Repo**: https://github.com/new
- **Cloudflare Pages**: https://pages.cloudflare.com

---

## Troubleshooting

**"Vercel wants a framework but this is vanilla HTML"**
- Solution: Vercel auto-detects static sites. Just run `vercel --prod` in the project root.

**"My dark mode isn't working"**
- Solution: Make sure script.js loaded (check browser console). Try hard refresh (Cmd+Shift+R on Mac).

**"Mobile looks broken at 390px"**
- Solution: Test in DevTools (Chrome → F12 → Device toolbar → 390x844). Check no overflow-x.

**"GitHub Pages says 404"**
- Solution: Wait 2-3 minutes for deployment. Go to repo → Actions to see build status.

---

**You're ready to ship!** 🚀
