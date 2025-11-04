# Deploy to Vercel - Step by Step Guide

## 🚀 Quick Deploy (Recommended - Easiest)

### Option 1: Deploy via Vercel Dashboard (Easiest)

1. **Push to GitHub:**
   ```bash
   # Initialize git (if not done)
   git init
   git add .
   git commit -m "Initial commit"
   
   # Create a new repository on GitHub (github.com/new)
   # Then push:
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
   git branch -M main
   git push -u origin main
   ```

2. **Deploy on Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Sign up/Login (use GitHub to connect)
   - Click "Add New Project"
   - Import your GitHub repository
   - Vercel will auto-detect Next.js settings
   - Click "Deploy"
   - Wait 1-2 minutes for deployment
   - Your site will be live at `your-project.vercel.app`

### Option 2: Deploy via Vercel CLI

1. **Install Vercel CLI:**
   ```bash
   npm i -g vercel
   ```

2. **Deploy:**
   ```bash
   vercel
   ```
   - Follow the prompts
   - Login if needed
   - Deploy!

3. **For production:**
   ```bash
   vercel --prod
   ```

---

## ⚙️ Post-Deployment Steps

### 1. Update Site URL

After deployment, update `config/site.ts`:
```typescript
url: "https://your-actual-vercel-url.vercel.app",
```

And `next-sitemap.config.js`:
```javascript
siteUrl: process.env.SITE_URL || 'https://your-actual-vercel-url.vercel.app',
```

Then commit and push - Vercel will auto-deploy.

### 2. Custom Domain (Optional)

- Go to your Vercel project settings
- Click "Domains"
- Add your custom domain
- Follow DNS instructions

---

## 📝 Notes

- Vercel automatically:
  - Detects Next.js
  - Runs `npm install`
  - Runs `npm run build`
  - Runs `npm run postbuild` (for sitemap)
  - Deploys your site

- Your `.env` files are ignored (use Vercel's environment variables if needed)

- Every push to `main` branch auto-deploys

---

## 🐛 Troubleshooting

**Build fails?**
- Check Vercel build logs
- Make sure all dependencies are in `package.json`
- Ensure `public/` folder has required files

**Images not loading?**
- Check file paths (should be `/headshot.jpg` not `headshot.jpg`)
- Ensure files are in `public/` folder

**Sitemap not generating?**
- Check `next-sitemap.config.js` has correct `siteUrl`
- Check build logs for sitemap errors

