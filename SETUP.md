# AgentFlow Website - Setup & Deployment Guide

## 🚀 Getting Started

### Step 1: Install Dependencies

```bash
cd c:\yeiad_snit\agentflow
npm install
```

### Step 2: Run Development Server

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to see your website.

---

## 📁 Project Files Overview

### Configuration Files
- `package.json` - Dependencies and scripts
- `tsconfig.json` - TypeScript configuration
- `tailwind.config.ts` - Tailwind CSS configuration
- `postcss.config.js` - PostCSS setup
- `next.config.js` - Next.js configuration
- `.eslintrc.json` - ESLint rules
- `.gitignore` - Git ignore rules

### App Structure (`/app`)
```
app/
├── layout.tsx           → Root layout wrapper
├── globals.css          → Global styles & animations
├── page.tsx             → Homepage
├── platform/page.tsx    → Platform page
├── pricing/page.tsx     → Pricing page
├── solutions/page.tsx   → Solutions page
├── developers/page.tsx  → Developers page
├── resources/page.tsx   → Resources page
└── trial/page.tsx       → Free trial signup page
```

### Components (`/components`)
```
components/
├── Header.tsx           → Navigation with dark mode toggle
├── Footer.tsx           → Footer with links
├── Hero.tsx             → Hero section with animations
├── Features.tsx         → Features showcase
├── ProblemStatement.tsx  → Problem & solution section
├── UseCases.tsx         → Interactive use cases cards
├── CTASection.tsx       → Call-to-action section
└── ThemeToggle.tsx      → Dark/light mode toggle
```

---

## 🎨 Key Features Implemented

### 1. **Modern UI with Glassmorphism**
- Transparent backgrounds with blur effects
- Gradient overlays and text
- Smooth transitions and hover effects

### 2. **Smooth Animations**
- Framer Motion animations throughout
- Staggered list animations
- Interactive hover effects
- Page transitions
- Scroll-triggered animations

### 3. **Dark Mode Support**
- Automatic system preference detection
- Manual toggle in header
- Smooth theme transitions
- Persistent storage (localStorage)

### 4. **Fully Responsive Design**
- Mobile-first approach
- Optimized for all screen sizes
- Touch-friendly interface
- Adaptive layouts

### 5. **Performance Optimized**
- Server-side rendering with Next.js
- Lazy loading components
- Code splitting
- Image optimization

---

## 🎯 Page Breakdown

### Homepage (`/`)
**Sections:**
- Hero with social proof
- Problem statement showcase
- Features overview (4 key features)
- Use cases carousel (6 use cases)
- Final CTA section

**Components Used:**
- Hero, ProblemStatement, Features, UseCases, CTASection

---

### Platform Page (`/platform`)
**Content:**
- Platform overview hero
- 4 core components with detailed features
- Architecture highlights
- Enterprise security details
- CTA section

**Key Features:**
- Component cards with feature lists
- Technology badges
- Interactive hover effects

---

### Pricing Page (`/pricing`)
**Features:**
- 3-tier pricing structure
  - Developer (Free)
  - Startup ($99/month)
  - Enterprise (Custom)
- Monthly/Annual toggle
- Usage-based add-ons
- ROI calculator CTA
- FAQ section

**Interactivity:**
- Dynamic pricing toggle
- Featured plan highlighting
- Responsive pricing cards

---

### Solutions Page (`/solutions`)
**Content:**
- Industry-specific solutions (3)
  - Customer Support
  - Financial Services
  - E-commerce
- Function-specific solutions (3)
  - IT Operations
  - Sales & Marketing
  - Compliance & Risk

**Features:**
- Togglable tabs (Industry/Function)
- Detailed use cases with benefits
- Integration showcases
- CTA section

---

### Developers Page (`/developers`)
**Content:**
- Quick start guide (4 steps)
- Code examples (Python SDK)
- Documentation sections (4)
- Community resources

**Features:**
- Step-by-step tutorial
- Syntax-highlighted code blocks
- Resource cards with items

---

### Resources Page (`/resources`)
**Content:**
- Documentation hub
- Whitepapers library
- Tutorial & webinar resources
- Community channels

**Features:**
- Resource category cards
- Featured content section
- Navigation to all learning materials

---

### Free Trial Page (`/trial`)
**Features:**
- Signup form
- Trial benefits list
- Trust badges
- No credit card required messaging

---

## 🎨 Design System

### Color Palette
```
Primary Blue:     #1E40AF (trust, enterprise)
Secondary Green:  #10B981 (innovation, AI)
Accent Purple:    #8B5CF6 (premium, tech)
Neutral Grays:    Various shades
```

### Typography
- **Headers**: Poppins, Inter (sans-serif)
- **Body**: Source Sans Pro (sans-serif)
- **Code**: Fira Code (monospace)

### Effects
- Glassmorphism with backdrop blur
- Gradient text overlays
- Smooth animations (Framer Motion)
- Glow effects on hover
- Floating animations

---

## 🔧 Customization Guide

### Change Colors
Edit `tailwind.config.ts`:
```typescript
colors: {
  primary: { /* Change primary color */ },
  secondary: { /* Change secondary color */ },
  accent: { /* Change accent color */ }
}
```

### Modify Animations
Edit `app/globals.css` or component files:
```css
@keyframes float {
  /* Adjust animation timing */
}
```

### Update Content
All content is in page.tsx and component files. Modify text directly.

### Add New Pages
1. Create `app/new-page/page.tsx`
2. Export default component
3. Add navigation link to `Header.tsx`

---

## 📊 Performance Targets

- **Page Load**: < 2 seconds
- **Time to Interactive**: < 3 seconds
- **Lighthouse Score**: 90+
- **Mobile Core Web Vitals**: Green
- **SEO Score**: Excellent

---

## 🚀 Deployment Options

### Option 1: Vercel (Recommended)
```bash
npm install -g vercel
vercel
```
- Seamless Next.js integration
- Automatic deployments
- Edge functions support

### Option 2: Docker
```bash
docker build -t agentflow .
docker run -p 3000:3000 agentflow
```

### Option 3: Traditional Hosting
```bash
npm run build
npm start
```

---

## 🔗 Environment Variables

Create `.env.local`:
```
NEXT_PUBLIC_SITE_URL=https://agentflow.com
NEXT_PUBLIC_API_URL=https://api.agentflow.com
```

---

## 📝 Content Updates

### Update Testimonials
Edit `Hero.tsx` company logos section

### Update Use Cases
Edit `UseCases.tsx` array

### Update Pricing
Edit `pricing/page.tsx` plans array

### Update Features
Edit `Features.tsx` array

---

## 🐛 Troubleshooting

### Build Errors
```bash
rm -rf .next
npm install
npm run build
```

### Port Already in Use
```bash
npm run dev -- -p 3001
```

### Dark Mode Not Working
- Check browser localStorage
- Clear cache and refresh
- Check `ThemeToggle.tsx` implementation

---

## 📚 Learn More

- [Next.js Docs](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com)
- [Framer Motion](https://www.framer.com/motion)
- [TypeScript Handbook](https://www.typescriptlang.org/docs)

---

## 🤝 Support

For questions or issues:
- Check README.md
- Review component code comments
- Consult official documentation

---

**Happy building! 🚀**
