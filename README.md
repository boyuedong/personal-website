# Boyue Dong - Personal Website

A modern, colorful personal website built with Next.js 14, Tailwind CSS, and shadcn/ui. Features animated gradient backgrounds, glass morphism cards, and smooth interactions.

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ or pnpm
- npm, yarn, or pnpm

### Installation

1. **Install dependencies:**
   ```bash
   pnpm install
   # or
   npm install
   ```

2. **Run the development server:**
   ```bash
   pnpm dev
   # or
   npm run dev
   ```

3. **Open [http://localhost:3000](http://localhost:3000)** in your browser.

## 📁 Project Structure

```
websitecursor/
├── app/                    # Next.js App Router pages
│   ├── layout.tsx         # Root layout with Header/Footer
│   ├── page.tsx           # Home page
│   ├── projects/          # Projects page
│   ├── resume/            # Resume page
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── ui/               # shadcn/ui primitives
│   ├── header.tsx        # Site header
│   ├── footer.tsx        # Site footer
│   ├── hero.tsx          # Home hero section
│   ├── gradient-bg.tsx   # Animated gradient background
│   ├── accent-switcher.tsx # Color palette switcher
│   └── ...
├── config/               # Configuration
│   └── site.ts           # Site metadata
├── lib/                  # Utilities
│   ├── utils.ts          # Helper functions
│   └── projects.ts       # Projects data
└── public/               # Static assets
    ├── resume.pdf        # TODO: Replace with actual resume
    ├── headshot.jpg      # TODO: Replace with actual headshot
    └── ...
```

## 🎨 Features

- **Colorful Gradient Backgrounds**: Animated, layered gradients with 4 accent color palettes
- **Glass Morphism Cards**: Blur effects with translucent backgrounds
- **Accent Color Switcher**: 4 palettes (Indigo→Violet→Pink, Emerald→Teal→Cyan, Orange→Rose→Pink, Blue→Cyan→Teal) persisted in localStorage
- **Smooth Animations**: Framer Motion for scroll-triggered animations and micro-interactions
- **Responsive Design**: Mobile-first, works on all screen sizes
- **Accessible**: Semantic HTML, ARIA labels, keyboard navigation, skip-to-content link
- **SEO Optimized**: Meta tags, Open Graph, JSON-LD structured data
- **Dark Mode Ready**: CSS variables for easy theme switching (currently uses system preference)

## 📝 TODO: Content Updates

Before deploying, update the following:

1. **`config/site.ts`**:
   - Update `url` with your actual domain
   - Add GitHub, LinkedIn, and email links
   - Replace bio placeholder with your actual bio

2. **`app/page.tsx`**:
   - Update the bio text in `siteConfig.bio`

3. **`lib/projects.ts`**:
   - Add actual GitHub and demo links for each project

4. **`public/`**:
   - Replace `resume.pdf` with your actual resume
   - Replace `headshot.jpg` with your photo
   - Add `favicon.ico` and `og.png` for social sharing

5. **`next-sitemap.config.js`**:
   - Update `siteUrl` with your actual domain

## 🚢 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Go to [Vercel](https://vercel.com) and click "New Project"
3. Import your GitHub repository
4. Vercel will auto-detect Next.js and deploy
5. Update environment variables if needed
6. Your site will be live at `your-project.vercel.app`

The site is optimized for Vercel with no extra configuration needed.

### Build Commands

```bash
# Build for production
pnpm build

# Start production server
pnpm start

# Generate sitemap (runs automatically after build)
pnpm postbuild
```

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Components**: shadcn/ui
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **SEO**: next-sitemap

## 📄 License

Personal use - All rights reserved.

---

Built with ❤️ for job applications.

