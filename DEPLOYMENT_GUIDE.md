# Deployment Guide - How to Deploy to Vercel

## 📋 Prerequisites

- GitHub account (https://github.com)
- Vercel account (https://vercel.com) - you can sign up with GitHub

---

## 🚀 Step-by-Step Deployment

### Step 1: Initialize Git Repository (if not already done)

Open your terminal and run:

```bash
cd /Users/boyuedong/Desktop/websitecursor
git init
git add .
git commit -m "Initial commit: Personal website"
```

### Step 2: Create a GitHub Repository

1. Go to https://github.com/new
2. Repository name: `personal-website` (or any name you prefer)
3. Make it **Public** or **Private** (your choice)
4. **DO NOT** initialize with README, .gitignore, or license
5. Click "Create repository"

### Step 3: Push Code to GitHub

GitHub will show you commands. Run these in your terminal:

```bash
git remote add origin https://github.com/boyuedong/personal-website.git
git branch -M main
git push -u origin main
```

**Note:** Replace `boyuedong/personal-website` with your actual GitHub username and repository name.

### Step 4: Deploy to Vercel

#### Option A: Via Vercel Website (Recommended)

1. Go to https://vercel.com
2. Click "Sign Up" (if you haven't) or "Log In"
3. Sign in with GitHub
4. Click "Add New..." → "Project"
5. Import your GitHub repository (`personal-website`)
6. Vercel will auto-detect Next.js settings:
   - **Framework Preset**: Next.js
   - **Build Command**: `npm run build`
   - **Output Directory**: `.next`
   - **Install Command**: `npm install`
7. Click "Deploy"

#### Option B: Via Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

Follow the prompts to link to your project.

### Step 5: Wait for Deployment

- First deployment takes 2-5 minutes
- Vercel will give you a URL like: `https://personal-website-abc123.vercel.app`
- Every push to `main` branch will auto-deploy

---

## 🔧 After Deployment

### Update Your Domain

1. Once deployed, Vercel will give you a domain (e.g., `https://personal-website-abc123.vercel.app`)

2. Update `config/site.ts`:
   ```typescript
   url: "https://your-actual-vercel-domain.vercel.app",
   ```

3. Update `next-sitemap.config.js`:
   ```javascript
   siteUrl: 'https://your-actual-vercel-domain.vercel.app',
   ```

4. Commit and push:
   ```bash
   git add .
   git commit -m "Update site URL"
   git push
   ```

### Custom Domain (Optional)

If you have a custom domain:
1. Go to your Vercel project → Settings → Domains
2. Add your domain (e.g., `boyuedong.com`)
3. Follow Vercel's instructions to configure DNS

---

## 🔄 Making Updates

After the initial deployment, to update your site:

```bash
# Make your changes to files
git add .
git commit -m "Update: description of changes"
git push
```

Vercel will automatically redeploy within seconds.

---

## 🐛 Troubleshooting

### Build Errors

If deployment fails:
1. Check the build logs in Vercel dashboard
2. Test locally first: `npm run build`
3. Fix any errors, then push again

### Environment Variables

If you need environment variables:
1. Go to Project Settings → Environment Variables
2. Add variables
3. Redeploy

---

## ✅ Checklist

- [ ] Code is committed to Git
- [ ] Repository created on GitHub
- [ ] Code pushed to GitHub
- [ ] Vercel account created
- [ ] Project imported to Vercel
- [ ] First deployment successful
- [ ] Site URL updated in `config/site.ts`
- [ ] Site URL updated in `next-sitemap.config.js`
- [ ] Changes pushed to trigger redeployment

---

## 📱 Quick Commands Reference

```bash
# Check git status
git status

# Stage all changes
git add .

# Commit changes
git commit -m "Your message"

# Push to GitHub
git push

# View git remotes
git remote -v

# Test build locally before deploying
npm run build
```

---

Your site will be live at: `https://[your-project-name].vercel.app` 🎉

