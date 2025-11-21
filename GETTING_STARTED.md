# 🚀 AgentFlow Website - Getting Started

Welcome! This guide will help you get up and running in 5 minutes.

---

## ⚡ Quick Start (5 Minutes)

### Step 1: Install (2 minutes)
```bash
cd c:\yeiad_snit\agentflow
npm install
```

### Step 2: Run (1 minute)
```bash
npm run dev
```

### Step 3: View (1 minute)
Open [http://localhost:3000](http://localhost:3000) in your browser

### Step 4: Explore (1 minute)
- Click navigation links to see different pages
- Click moon/sun icon in top-right for dark mode
- Hover over buttons and cards for animations

**That's it! Your website is running.** ✨

---

## 📚 Documentation Guide

Read these in order based on what you need:

### I just want to see it running
→ **QUICK_START.md** (3 minutes)

### I want to understand the project
→ **PROJECT_SUMMARY.md** (10 minutes)

### I want to customize it
→ **SETUP.md** (customization section)

### I want to understand all files
→ **FILES_OVERVIEW.md** (15 minutes)

### I want to understand components
→ **COMPONENTS_GUIDE.md** (reference)

### I want complete information
→ **README.md** (20 minutes)

---

## 🎯 Common Tasks

### Change the Website Title/Name
1. Open `components/Header.tsx`
2. Find `<span className="font-bold text-lg gradient-text">AgentFlow</span>`
3. Replace "AgentFlow" with your name
4. Also update in `components/Footer.tsx`

### Change Colors
1. Open `tailwind.config.ts`
2. Find `colors: { primary: { ... } }`
3. Update the color codes
4. Changes apply everywhere automatically!

Example:
```typescript
primary: {
  500: '#0055ff',  // Change this to your color
}
```

### Update Navigation Links
1. Open `components/Header.tsx`
2. Find `const navLinks = [`
3. Update the array:
```typescript
const navLinks = [
  { label: 'Platform', href: '/platform' },
  { label: 'Your Page', href: '/your-page' },  // Add new
  // Remove unwanted items
]
```

### Add Your Company Info
1. Search for "agentflow.com" → Replace with your domain
2. Search for "hello@agentflow.com" → Replace with your email
3. Update company name (AgentFlow → Your Company)

### Deploy to the Web
1. Follow instructions in **SETUP.md** (Deployment section)
2. Sign up on [Vercel](https://vercel.com)
3. Connect your GitHub repo
4. Done! Auto-deploys on every push

---

## 🎨 What You Get

### Pages (7 Total)
- ✅ **Homepage** - Hero, features, use cases
- ✅ **Platform** - Technical details
- ✅ **Pricing** - 3 tiers with calculator
- ✅ **Solutions** - Industry & function solutions
- ✅ **Developers** - Quick start & code examples
- ✅ **Resources** - Learning materials
- ✅ **Free Trial** - Signup form

### Components (9 Total)
- ✅ Header with navigation
- ✅ Footer with social links
- ✅ Hero section with CTA
- ✅ Feature showcase
- ✅ Problem statement cards
- ✅ Use cases cards
- ✅ CTA sections
- ✅ Dark mode toggle
- ✅ All responsive & animated!

### Features
- ✅ Dark mode (auto + manual toggle)
- ✅ Smooth animations everywhere
- ✅ Glassmorphism effects
- ✅ Fully responsive design
- ✅ Mobile-friendly menu
- ✅ Interactive elements
- ✅ Modern UI with gradients
- ✅ SEO ready

---

## 📁 Project Structure (Simple)

```
agentflow/
├── app/                    ← Pages go here
│   ├── page.tsx           ← Homepage
│   ├── platform/page.tsx  ← Platform page
│   ├── pricing/page.tsx   ← Pricing page
│   └── ...
├── components/            ← Reusable components
│   ├── Header.tsx
│   ├── Footer.tsx
│   ├── Hero.tsx
│   └── ...
├── tailwind.config.ts     ← Colors & theme
├── app/globals.css        ← Animations & effects
├── package.json           ← Dependencies
└── README.md              ← Full documentation
```

---

## 🔧 Essential Files to Know

| File | Purpose | Edit For |
|------|---------|----------|
| `tailwind.config.ts` | Colors, fonts, theme | Change colors |
| `components/Header.tsx` | Navigation | Update nav links |
| `components/Footer.tsx` | Footer | Update footer |
| `app/page.tsx` | Homepage | Modify home |
| `app/globals.css` | Animations | Change animations |
| `package.json` | Dependencies | Add packages |

---

## 💡 Pro Tips

### Tip 1: Dark Mode Testing
- Click moon/sun icon in header to toggle
- Test both light and dark modes
- All colors auto-adjust

### Tip 2: Mobile Testing
- Press F12 to open Developer Tools
- Click device icon (mobile)
- Test on different screen sizes

### Tip 3: Live Reload
- Changes auto-refresh in browser
- No need to restart server
- Just save file and refresh

### Tip 4: Find & Replace
- Use Ctrl+Shift+F in VS Code
- Search for text across all files
- Replace "AgentFlow" with your name everywhere

### Tip 5: Component Reuse
- Copy any component
- Modify as needed
- Use in multiple pages
- Update once, applies everywhere

---

## ❓ FAQ

### Q: Where do I change the navigation menu?
A: `components/Header.tsx` - edit the `navLinks` array

### Q: How do I change the website colors?
A: `tailwind.config.ts` - edit the `colors` section

### Q: How do I add a new page?
A: Create `app/new-page/page.tsx` and add link to Header

### Q: Can I use this for my own project?
A: Yes! It's ready to customize for any company

### Q: How do I deploy this?
A: Follow "Deploy" section in SETUP.md (very easy on Vercel)

### Q: Do I need to know React?
A: Basic understanding helps, but all code is well-commented

### Q: Can I add my own components?
A: Yes! Copy existing component structure and customize

### Q: How do I customize animations?
A: Edit animations in `app/globals.css` or component files

---

## 🐛 Troubleshooting

### Port 3000 is already in use
```bash
npm run dev -- -p 3001
```

### npm install fails
```bash
rm -rf node_modules package-lock.json
npm install
```

### Changes not showing
```bash
# Restart the dev server
# Press Ctrl+C in terminal, then:
npm run dev
```

### Dark mode not working
```bash
# Clear browser cache
# Press Ctrl+Shift+Delete in browser
# Clear localStorage
```

---

## 📖 Reading Order

**For Quick Setup (5 min)**
1. This file (GETTING_STARTED.md)
2. Run `npm install && npm run dev`
3. Done!

**For Learning (30 min)**
1. README.md - Complete overview
2. PROJECT_SUMMARY.md - What was built
3. FILES_OVERVIEW.md - File structure
4. COMPONENTS_GUIDE.md - Component details

**For Customization (varies)**
1. Identify what you want to change
2. Find in FILES_OVERVIEW.md "Editing Guide"
3. Open the suggested file
4. Make changes
5. Refresh browser to see them

---

## 🎯 Next Steps

### Immediate (Next 30 minutes)
- [ ] Run `npm install && npm run dev`
- [ ] Visit `http://localhost:3000`
- [ ] Test dark mode toggle
- [ ] Explore all pages
- [ ] Test responsive (F12 → mobile view)

### Short-term (Next few hours)
- [ ] Update company name
- [ ] Change colors
- [ ] Update navigation links
- [ ] Customize content

### Medium-term (This week)
- [ ] Connect to your backend API
- [ ] Set up contact forms
- [ ] Add analytics
- [ ] Deploy to Vercel

### Long-term (Ongoing)
- [ ] Add more features
- [ ] Create CMS integration
- [ ] Set up email capture
- [ ] Optimize for SEO

---

## 📞 Need Help?

### Check these files first
1. README.md - Start here
2. QUICK_START.md - For setup issues
3. SETUP.md - For deployment
4. COMPONENTS_GUIDE.md - For component help
5. FILES_OVERVIEW.md - For file organization

### Read the code comments
- All TypeScript files have helpful comments
- Component code is self-documenting
- Styling uses intuitive class names

### Check official docs
- [Next.js](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com)
- [Framer Motion](https://www.framer.com/motion)

---

## 🎉 You're Ready!

You have everything needed to build an amazing website:

✅ Modern design system
✅ 7 fully-designed pages
✅ 9 reusable components
✅ Dark mode support
✅ Smooth animations
✅ Mobile-responsive
✅ Complete documentation
✅ Ready to deploy

**Just run `npm install && npm run dev` and start building!**

---

## 📋 Quick Command Reference

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint

# Stop server
Ctrl+C
```

---

## 🚀 Let's Go!

```bash
cd c:\yeiad_snit\agentflow
npm install
npm run dev
```

Then open: [http://localhost:3000](http://localhost:3000)

**Happy building! 🎨✨**
