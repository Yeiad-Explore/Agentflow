# AgentFlow Website - Files Overview

## 📁 Complete File Structure & Purpose

### Root Configuration Files (9 files)
```
✅ package.json              - Project dependencies & npm scripts
✅ tsconfig.json             - TypeScript configuration
✅ tailwind.config.ts        - Tailwind CSS theme customization
✅ postcss.config.js         - PostCSS plugins configuration
✅ next.config.js            - Next.js framework configuration
✅ .eslintrc.json            - ESLint rules for code quality
✅ .gitignore                - Git files to ignore
✅ public/robots.txt         - SEO robots.txt file
✅ .claude/settings.local.json - Local environment settings
```

---

## 📖 Documentation Files (5 files)
These files help you understand and use the project.

```
✅ README.md                 - Complete project documentation
✅ SETUP.md                  - Step-by-step setup guide
✅ QUICK_START.md            - Fast 5-minute quickstart
✅ PROJECT_SUMMARY.md        - Project overview & statistics
✅ COMPONENTS_GUIDE.md       - Component reference guide
✅ FILES_OVERVIEW.md         - This file!
```

**👉 START HERE**: Read `README.md` first, then `QUICK_START.md`

---

## 🧩 React Components (9 files)
Reusable UI components used across all pages.

```
components/
├── ✅ Header.tsx           - Navigation header with dark mode
├── ✅ Footer.tsx           - Footer with multiple link sections
├── ✅ Hero.tsx             - Hero section with animations
├── ✅ Features.tsx         - 4-feature showcase
├── ✅ ProblemStatement.tsx - 5 problem cards
├── ✅ UseCases.tsx         - 6 expandable use case cards
├── ✅ CTASection.tsx       - Final call-to-action section
└── ✅ ThemeToggle.tsx      - Dark/light mode toggle
```

**Usage**: Imported and used in page.tsx files

---

## 📄 Page Files (7 files)
Each page represents a main website section.

```
app/
├── ✅ layout.tsx           - Root layout (header, footer, global styles)
├── ✅ globals.css          - Global CSS, animations, effects
├── ✅ page.tsx             - Homepage (/)
├── platform/
│   └── ✅ page.tsx         - Platform page (/platform)
├── pricing/
│   └── ✅ page.tsx         - Pricing page (/pricing)
├── solutions/
│   └── ✅ page.tsx         - Solutions page (/solutions)
├── developers/
│   └── ✅ page.tsx         - Developers page (/developers)
├── resources/
│   └── ✅ page.tsx         - Resources page (/resources)
└── trial/
    └── ✅ page.tsx         - Free trial page (/trial)
```

**How It Works**: Next.js automatically creates routes from file structure

---

## 🎨 Styling Files (2 files)

### tailwind.config.ts
**What**: Tailwind CSS customization
**Contains**:
- Color palette (primary, secondary, accent)
- Custom animations (float, glow, slide, fade)
- Dark mode configuration
- Responsive breakpoints

**When to Edit**: Change colors, add fonts, customize theme

### app/globals.css
**What**: Global CSS rules
**Contains**:
- Glassmorphism effects
- Gradient definitions
- Custom animations (@keyframes)
- Scrollbar styling
- Button styles
- Card styles

**When to Edit**: Adjust animations, effects, or global styles

---

## 📋 Configuration Files (4 files)

### package.json
**Purpose**: Project metadata & dependencies
**Key Sections**:
- `dependencies`: React, Next.js, Framer Motion, Lucide, Tailwind
- `devDependencies`: TypeScript, ESLint, type definitions
- `scripts`: dev, build, start, lint commands

### tsconfig.json
**Purpose**: TypeScript compiler options
**Key Settings**:
- `target`: ES5 (browser compatibility)
- `jsx`: preserve (Next.js handles it)
- `paths`: @ alias for imports

### postcss.config.js
**Purpose**: CSS post-processing
**Plugins**:
- tailwindcss: Tailwind CSS processing
- autoprefixer: Browser vendor prefixes

### next.config.js
**Purpose**: Next.js framework configuration
**Current Settings**:
- `reactStrictMode`: true (for development)

---

## 🚀 How Files Work Together

### Page Load Flow
```
User visits /
  ↓
Next.js routes to app/page.tsx
  ↓
page.tsx imports components
  ↓
layout.tsx provides Header + Footer
  ↓
globals.css provides global styles
  ↓
tailwind.config.ts provides colors/animations
  ↓
Full page renders with all styles & animations
```

### Dark Mode Flow
```
User clicks theme toggle (ThemeToggle.tsx)
  ↓
localStorage is updated
  ↓
<html> gets 'dark' class
  ↓
CSS targets 'dark:' prefixed classes
  ↓
All dark mode styles apply
```

### Component Composition
```
App Layout (layout.tsx)
  │
  ├─ Header (Header.tsx)
  │  └─ ThemeToggle (ThemeToggle.tsx)
  │
  ├─ Page Content
  │  ├─ Hero (Hero.tsx)
  │  ├─ Features (Features.tsx)
  │  ├─ UseCases (UseCases.tsx)
  │  └─ CTASection (CTASection.tsx)
  │
  └─ Footer (Footer.tsx)
```

---

## 📱 Editing Guide by Task

### I want to change the website colors
→ Edit: `tailwind.config.ts` (colors section)

### I want to update navigation links
→ Edit: `components/Header.tsx` (navLinks array)

### I want to add animations
→ Edit: `app/globals.css` or component files

### I want to change a page title
→ Edit: `app/*/page.tsx` (h1 element)

### I want to add a new feature card
→ Edit: `components/Features.tsx` (features array)

### I want to modify the footer
→ Edit: `components/Footer.tsx`

### I want to add a new page
→ Create: `app/my-page/page.tsx`

### I want to adjust button styles
→ Edit: `app/globals.css` (.btn-primary, etc.)

---

## 📊 File Statistics

| Category | Count | Lines of Code |
|----------|-------|---------------|
| Components | 9 | ~2000 |
| Pages | 7 | ~1500 |
| Config | 4 | ~200 |
| Styles | 2 | ~400 |
| Documentation | 5 | ~2000 |
| **Total** | **~30** | **~6000** |

---

## 🔍 Finding What You Need

### By Feature
**Dark Mode**:
- `components/ThemeToggle.tsx` - Toggle button
- `tailwind.config.ts` - Dark mode config
- `app/globals.css` - Dark mode styles

**Animations**:
- All `.tsx` files - Framer Motion imports
- `app/globals.css` - CSS animations (@keyframes)
- `tailwind.config.ts` - Animation definitions

**Colors**:
- `tailwind.config.ts` - Primary, secondary, accent
- `app/globals.css` - Gradient definitions
- Component files - Conditional color classes

**Responsive Design**:
- All component files - Tailwind responsive classes
- No separate mobile file needed!

**Icons**:
- All component files - From lucide-react

---

## 📚 File Dependencies

### What depends on what?

```
package.json
  ↓ (defines)
tailwind.config.ts
  ↓ (defines)
app/globals.css
  ↓ (used by)
All .tsx files

All .tsx files
  ↓ (inherit from)
app/layout.tsx

app/page.tsx
  ↓ (imports)
components/*.tsx

All pages
  ↓ (styled by)
tailwind.config.ts + globals.css + Tailwind classes
```

---

## 🎯 Quick Navigation

### To add content
→ Find the component file → Edit the data array

### To change styles
→ Find the class name → Update in globals.css or component className

### To add a page
→ Create `app/path/page.tsx` → Add to Header.tsx navLinks

### To deploy
→ Follow SETUP.md instructions

### To understand structure
→ Read PROJECT_SUMMARY.md

### To get started quickly
→ Read QUICK_START.md (5 minutes)

---

## 📦 What You Have

### Frontend Framework
- ✅ Next.js 14 (React 18, TypeScript)
- ✅ Tailwind CSS 3
- ✅ Framer Motion 10
- ✅ Lucide Icons

### Pages Built
- ✅ Homepage with 5 sections
- ✅ Platform page (technical)
- ✅ Pricing page (interactive toggle)
- ✅ Solutions page (tabbed content)
- ✅ Developers page (code examples)
- ✅ Resources page
- ✅ Free trial page

### Features Included
- ✅ Dark mode (auto + manual)
- ✅ Glassmorphism effects
- ✅ Smooth animations
- ✅ Responsive design
- ✅ Mobile menu
- ✅ Form elements (trial page)
- ✅ Interactive cards
- ✅ Hover effects

### Documentation Provided
- ✅ README.md (complete guide)
- ✅ SETUP.md (detailed setup)
- ✅ QUICK_START.md (fast start)
- ✅ PROJECT_SUMMARY.md (overview)
- ✅ COMPONENTS_GUIDE.md (reference)
- ✅ FILES_OVERVIEW.md (this file)

---

## 🚀 Start Here

### First Time?
1. Read `README.md` (5 min)
2. Read `QUICK_START.md` (3 min)
3. Run `npm install && npm run dev` (2 min)
4. Visit `http://localhost:3000` (1 min)

### Want to Change Colors?
1. Open `tailwind.config.ts`
2. Find colors object
3. Update RGB values
4. Done! (automatic)

### Want to Understand Code?
1. Read `COMPONENTS_GUIDE.md`
2. Open `components/Header.tsx`
3. Follow the structure
4. Repeat for other components

### Want to Add a Page?
1. Create `app/my-page/page.tsx`
2. Copy from `app/page.tsx` structure
3. Update content
4. Add to `Header.tsx` navLinks

---

## ✅ Checklist

- [ ] Read README.md
- [ ] Read QUICK_START.md
- [ ] Run `npm install`
- [ ] Run `npm run dev`
- [ ] Visit localhost:3000
- [ ] Test dark mode toggle
- [ ] Test responsive design
- [ ] Explore all pages
- [ ] Customize colors
- [ ] Update company name
- [ ] Ready to deploy!

---

## 📞 Getting Help

### If you're confused about...
| Topic | File to Read |
|-------|--------------|
| How to start | QUICK_START.md |
| Project structure | PROJECT_SUMMARY.md |
| Component details | COMPONENTS_GUIDE.md |
| Setup instructions | SETUP.md |
| Complete overview | README.md |
| File organization | FILES_OVERVIEW.md (this) |

### If you need to...
| Task | Location |
|------|----------|
| Change colors | tailwind.config.ts |
| Update nav | components/Header.tsx |
| Add feature | components/ (new file) |
| Update content | app/*/page.tsx |
| Change styles | app/globals.css |
| Deploy | SETUP.md |

---

**You have everything you need to build an amazing website! 🎉**

Start with `npm install && npm run dev` and enjoy! 🚀
