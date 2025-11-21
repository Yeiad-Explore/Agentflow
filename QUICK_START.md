# AgentFlow Website - Quick Start Guide

## ⚡ 5-Minute Setup

### Step 1: Install & Run (2 minutes)
```bash
cd c:\yeiad_snit\agentflow
npm install
npm run dev
```

### Step 2: Open Browser (30 seconds)
```
http://localhost:3000
```

### Step 3: Explore Pages
- `http://localhost:3000/` - Homepage
- `http://localhost:3000/platform` - Platform
- `http://localhost:3000/pricing` - Pricing
- `http://localhost:3000/solutions` - Solutions
- `http://localhost:3000/developers` - Developers
- `http://localhost:3000/resources` - Resources
- `http://localhost:3000/trial` - Free Trial

---

## 🎨 Quick Customization

### Change Website Colors
**File**: `tailwind.config.ts`

Find the `colors` section and update:
```typescript
primary: {
  500: '#0055ff',  // Change this
  600: '#0047dd',
  700: '#003db8',
}
```

### Update Company Name
Search for "AgentFlow" and replace with your name in:
- `components/Header.tsx`
- `components/Footer.tsx`
- `app/layout.tsx`

### Update Navigation Links
**File**: `components/Header.tsx`

```typescript
const navLinks = [
  { label: 'Platform', href: '/platform' },  // Add/remove/modify
  // ...
]
```

### Update Homepage Content
Edit these files:
- `components/Hero.tsx` - Main hero section
- `components/Features.tsx` - Feature cards
- `components/UseCases.tsx` - Use case cards
- `components/ProblemStatement.tsx` - Problem cards

---

## 🚀 Common Tasks

### Add a New Page
1. Create `app/my-page/page.tsx`
2. Add content (copy from existing page structure)
3. Add link to `Header.tsx` navigation

### Change Theme Colors
1. Open `tailwind.config.ts`
2. Modify `primary`, `secondary`, `accent` colors
3. Colors auto-apply throughout site

### Update Footer Links
1. Open `components/Footer.tsx`
2. Update `footerLinks` object
3. Add/remove categories and links

### Modify Hero Section
1. Open `components/Hero.tsx`
2. Update text, buttons, and images
3. Adjust animation variants if needed

---

## 🎯 What Each File Does

| File | Purpose | Edit For |
|------|---------|----------|
| `app/page.tsx` | Homepage structure | Add/remove sections |
| `components/Header.tsx` | Top navigation | Nav links, logo |
| `components/Footer.tsx` | Bottom footer | Footer links |
| `tailwind.config.ts` | Colors & fonts | Theme colors |
| `app/globals.css` | Global styles | Animations, effects |
| `app/platform/page.tsx` | Platform page | Platform details |
| `app/pricing/page.tsx` | Pricing page | Pricing plans |

---

## 🎨 Styles Quick Reference

### Apply Glassmorphism
```tsx
className="card-glass"  // Glassmorphic card
className="glass"       // Glassmorphic background
```

### Add Animations
```tsx
import { motion } from 'framer-motion'

<motion.div
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  whileHover={{ scale: 1.05 }}
>
  Content
</motion.div>
```

### Buttons
```tsx
className="btn-primary"     // Blue button
className="btn-secondary"   // White button with border
className="btn-glass"       // Glassmorphic button
```

### Colors
```tsx
className="text-blue-600"           // Blue text
className="bg-gradient-to-r from-blue-600 to-purple-600"  // Gradient
className="gradient-text"           // Gradient text effect
```

---

## 📱 Testing Responsive Design

### In Browser Developer Tools
1. Press `F12` or Right-click → Inspect
2. Click device icon in top-left
3. Test different screen sizes

### Breakpoints
- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

---

## 🌓 Toggle Dark Mode
1. Look for moon/sun icon in top-right
2. Click to toggle
3. Theme persists across page reloads

---

## 🔍 Finding & Replacing Content

### Find Text Across All Files
```bash
# Windows
findstr /r /s "text to find" *.tsx

# Mac/Linux
grep -r "text to find" --include="*.tsx"
```

### Common Replacements
- Company name: "AgentFlow" → "Your Name"
- Email: "hello@agentflow.com" → "your@email.com"
- Navigation links: Update in `Header.tsx`

---

## 💡 Pro Tips

1. **Mobile Testing**: Use Browser DevTools responsive mode
2. **Dark Mode**: Check both light and dark modes
3. **Performance**: Open DevTools → Performance tab
4. **Animations**: Lower motion in system prefs to test
5. **Forms**: Connect to backend API when ready

---

## 🐛 Troubleshooting

### Port 3000 Already in Use
```bash
npm run dev -- -p 3001
```

### Build Errors
```bash
rm -rf .next node_modules
npm install
npm run build
```

### Dark Mode Not Saving
```bash
# Clear localStorage in browser console
localStorage.clear()
```

### Styles Not Updating
```bash
# Restart dev server
# Press Ctrl+C then npm run dev
```

---

## 📦 Build for Production

```bash
npm run build
npm start
```

Visit `http://localhost:3000` to test production build.

---

## 🚀 Deploy to Vercel (1 minute)

1. Push to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Select your repository
5. Click "Deploy"

Done! Your site is live. ✨

---

## 📚 Learn More

- **React**: `components/` folder
- **Tailwind**: `tailwind.config.ts`
- **Animations**: `app/globals.css`
- **Pages**: `app/*/page.tsx`
- **Components**: `components/*.tsx`

---

## ❓ Questions?

Check these files in order:
1. `README.md` - Project overview
2. `SETUP.md` - Detailed setup
3. Code comments in files
4. Official docs (links in README)

---

**Happy building! 🎉**
