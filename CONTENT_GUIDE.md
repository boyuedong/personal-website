# Content Guide - Where to Add Your Information

## 📝 1. Personal Info & Links (`config/site.ts`)

Open `config/site.ts` and update these lines:

### Line 6 - Website URL:
```typescript
url: "https://your-actual-domain.vercel.app", // Replace with your actual domain
```

### Lines 8-10 - Social Links:
```typescript
links: {
  github: "https://github.com/boyuedong, // Replace with your GitHub 
  linkedin: "https://www.linkedin.com/in/boyued/", // Replace with your LinkedIn URL
  email: "mailto:boyuedon@usc.edu", // Replace with your email
},
```

### Line 15 - Bio:
```typescript
bio: "Boyue is a fourth year Applied math + AI student at the University of Southern California. She is a seeking opportunities in software engineering/AI research.She is a proud cat mom, obsessed with trading in hope of becoming really rich one day, and enjoys coding up projects to solve problems she's passionate about.",
```

**Example:**
```typescript
bio: "I'm a passionate Applied & Computational Math + AI student at USC with a strong interest in quantitative analysis and machine learning. I've worked on multi-agent systems at Chewy, developed full-stack applications at Peak Design, and increased sales by 32% through data analysis at PM Warehouse. I'm seeking opportunities in quantitative finance, AI research, or backend engineering.",
```

---

## 🔗 2. Project Links (`lib/projects.ts`)

Open `lib/projects.ts` and update the `github` and `demo` links for each project:

### For each project, replace:
```typescript
github: "#", // TODO: Add GitHub link
demo: "#", // TODO: Add demo link
```

### With actual URLs:
```typescript
github: "https://github.com/yourusername/project-name",
demo: "https://your-project-demo.vercel.app", // If you have a live demo
```

**Note:** If a project doesn't have a GitHub repo or demo, you can remove that property entirely, or keep it as `"#"` if you want to show the button but have it do nothing.

---

## 📄 3. Files to Replace (Already Done ✅)

- ✅ `public/headshot.jpg` - Your headshot photo
- ✅ `public/resume.pdf` - Your resume PDF

---

## 🌐 4. SEO & Sitemap (`next-sitemap.config.js`)

After deploying, update `next-sitemap.config.js`:

```javascript
siteUrl: process.env.SITE_URL || 'https://your-actual-domain.vercel.app',
```

---

## 📋 Quick Checklist

- [ ] Update GitHub URL in `config/site.ts`
- [ ] Update LinkedIn URL in `config/site.ts`
- [ ] Update email in `config/site.ts`
- [ ] Write your bio in `config/site.ts`
- [ ] Add GitHub links to projects in `lib/projects.ts`
- [ ] Add demo links to projects in `lib/projects.ts` (if applicable)
- [ ] Update website URL in `config/site.ts` and `next-sitemap.config.js` (after deployment)

---

## 💡 Tips

- **Bio**: Keep it professional but personal. 3-4 sentences is perfect.
- **Project Links**: Only add links that actually exist. If a project is private or not hosted, you can leave it as `"#"` or remove the property.
- **Email**: Use `mailto:your.email@example.com` format for the email link.

