# AgentFlow Components Guide

## 📚 Complete Component Reference

### Overview
This guide documents all components, their props, and usage patterns.

---

## 🧩 Reusable Components

### 1. Header.tsx
**Location**: `components/Header.tsx`

**Purpose**: Navigation header with mobile menu and dark mode toggle

**Features**:
- ✅ Sticky positioning
- ✅ Responsive mobile menu
- ✅ Dark mode toggle
- ✅ Logo with gradient
- ✅ Navigation links (5 items)
- ✅ CTA buttons (Login, Start Free Trial)

**Key Code**:
```tsx
const navLinks = [
  { label: 'Platform', href: '/platform' },
  { label: 'Solutions', href: '/solutions' },
  { label: 'Developers', href: '/developers' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Resources', href: '/resources' },
]
```

**Customization**:
- Edit `navLinks` array to change navigation
- Update logo by modifying the "A" div
- Change button styles with `btn-primary` class

---

### 2. Footer.tsx
**Location**: `components/Footer.tsx`

**Purpose**: Footer with multiple link categories and social links

**Features**:
- ✅ Multi-column layout
- ✅ Social media icons
- ✅ Copyright year (auto-updated)
- ✅ 4 link categories (Product, Company, Resources, Legal)
- ✅ Brand section

**Key Categories**:
```typescript
const footerLinks = {
  Product: [...],      // 4 links
  Company: [...],      // 5 links
  Resources: [...],    // 5 links
  Legal: [...],        // 5 links
}
```

**Social Icons**:
- Email, Twitter, GitHub, LinkedIn

---

### 3. Hero.tsx
**Location**: `components/Hero.tsx`

**Purpose**: Main hero section with animated background and CTAs

**Features**:
- ✅ Gradient background blobs
- ✅ Animated headline
- ✅ Badge with "v1.0" tag
- ✅ 3 CTA buttons
- ✅ Social proof (4 company logos)
- ✅ Interactive agent demo (4 nodes)

**Animations**:
- Container stagger animation
- Item fade-in animation
- Hover effects on demo cards
- Bounce animation on hover

**Button Setup**:
```tsx
<Link href="/trial">Start Free Trial</Link>
<Link href="#">Book Demo</Link>
<Link href="#">View Documentation</Link>
```

---

### 4. Features.tsx
**Location**: `components/Features.tsx`

**Purpose**: Showcase 4 key platform features

**Features**:
- ✅ 4 feature cards
- ✅ Icons (Zap, Database, BarChart3, Shield)
- ✅ Gradient hover effects
- ✅ Feature lists (3 items per card)
- ✅ Scroll-triggered animations

**Feature Cards**:
1. Visual Workflow Designer
2. Agent Marketplace
3. Real-time Orchestration
4. Enterprise Security

**Card Structure**:
```typescript
{
  icon: ComponentIcon,
  title: 'Feature Title',
  description: '...',
  details: ['item1', 'item2', 'item3']
}
```

---

### 5. ProblemStatement.tsx
**Location**: `components/ProblemStatement.tsx`

**Purpose**: Highlight pain points that AgentFlow solves

**Features**:
- ✅ 5 problem cards
- ✅ Icons for each problem
- ✅ Hover animations
- ✅ Responsive grid layout
- ✅ Icon-driven design

**Problems**:
1. Building agent-to-agent communication
2. Managing complex workflows
3. No visibility into performance
4. Scaling without nightmares
5. Enterprise security gaps

**Customization**:
Edit the `problems` array to change items

---

### 6. UseCases.tsx
**Location**: `components/UseCases.tsx`

**Purpose**: Show 6 use cases with expandable details

**Features**:
- ✅ 6 use case cards
- ✅ Expandable details on click
- ✅ Benefits revealed on expand
- ✅ Smooth height animation
- ✅ Icons for each use case

**Use Cases**:
1. Customer Support Automation
2. Financial Operations
3. Content & Marketing
4. Sales Enablement
5. IT Operations
6. Compliance & Risk

**Interaction**:
- Click card to expand
- Shows benefits on expand
- Smooth animation transition

---

### 7. CTASection.tsx
**Location**: `components/CTASection.tsx`

**Purpose**: Final call-to-action section

**Features**:
- ✅ Badge with "Start Building Today"
- ✅ Headline and subheadline
- ✅ 3 CTA buttons
- ✅ Background gradients
- ✅ Scroll-triggered animation

**Buttons**:
1. Start Free Trial - 14 days
2. Book Demo
3. View Pricing

---

### 8. ThemeToggle.tsx
**Location**: `components/ThemeToggle.tsx`

**Purpose**: Dark/light mode toggle

**Features**:
- ✅ Automatic system preference detection
- ✅ Manual toggle button
- ✅ localStorage persistence
- ✅ Smooth transitions
- ✅ Sun/Moon icons

**How It Works**:
1. Loads saved theme from localStorage
2. Falls back to system preference
3. Toggles on button click
4. Applies `dark` class to `<html>`
5. Saves to localStorage

---

## 📄 Page Components

### Homepage (/)
**File**: `app/page.tsx`

**Sections** (in order):
1. `<Hero />` - Main hero section
2. `<ProblemStatement />` - Problem cards
3. `<Features />` - Feature showcase
4. `<UseCases />` - Use cases
5. `<CTASection />` - Final CTA

**Total Height**: ~5000px

---

### Platform (/platform)
**File**: `app/platform/page.tsx`

**Sections**:
1. Hero section (platform overview)
2. Core Components (4 components × 2 columns)
3. Architecture section (security, performance, observability)
4. CTA section

**Components Shown**:
- Agent Registry & Management
- Workflow Engine
- Communication & Orchestration
- Monitoring & Analytics

---

### Pricing (/pricing)
**File**: `app/pricing/page.tsx`

**Features**:
- Annual/Monthly toggle
- 3 pricing tiers
- Featured plan (Startup)
- 4 usage-based add-ons
- ROI calculator CTA
- FAQ section

**Plans**:
1. Developer - Free
2. Startup - $99/month (featured)
3. Enterprise - Custom

**Dynamic Content**:
- `annual` state for toggle
- Dynamic pricing calculation
- Scale effect on featured plan

---

### Solutions (/solutions)
**File**: `app/solutions/page.tsx`

**Features**:
- Tab navigation (Industry/Function)
- 3 industry solutions
- 3 function solutions
- Alternating layout
- Integration showcases

**Industries**:
1. Customer Support
2. Financial Services
3. E-commerce

**Functions**:
1. IT Operations
2. Sales & Marketing
3. Compliance & Risk

---

### Developers (/developers)
**File**: `app/developers/page.tsx`

**Sections**:
1. Hero
2. Quick Start (4 steps)
3. Code Example (Python SDK)
4. Documentation (4 categories)
5. CTA section

**Code Example**:
Python SDK workflow creation example with comments

**Doc Categories**:
- Getting Started
- Architecture
- APIs & SDKs
- Community

---

### Resources (/resources)
**File**: `app/resources/page.tsx`

**Sections**:
1. Hero
2. Resources Grid (4 categories)
3. Featured Content
4. CTA section

**Resource Categories**:
1. Documentation - BookOpen
2. Whitepapers - FileText
3. Tutorials - Video
4. Community - Users

---

### Free Trial (/trial)
**File**: `app/trial/page.tsx`

**Sections**:
1. Hero (Free 14-Day Trial)
2. Benefits list (8 items)
3. Signup form (3 fields)
4. Trust badges (3)

**Form Fields**:
- Email (required)
- Company Name (required)
- Use Case (select dropdown)

**Benefits**:
- Full access to all features
- Up to 25 agents
- Pre-built library
- Visual builder
- Monitoring
- Email support
- No credit card
- Cancel anytime

---

## 🎨 Styling Classes

### Global Classes

**Glassmorphism**:
```css
.glass              /* Transparent + blur */
.card-glass        /* Card with glass effect */
.btn-glass         /* Button with glass effect */
```

**Gradients**:
```css
.gradient-text      /* Gradient text effect */
.gradient-bg       /* Gradient background */
.gradient-bg-ai    /* AI-themed gradient */
```

**Animations**:
```css
.floating          /* Floating up/down */
.glow-effect       /* Glow shadow */
.animate-float     /* Float animation */
.animate-glow      /* Glow animation */
.animate-pulse-glow /* Pulsing glow */
```

**Button Styles**:
```tsx
btn-primary        /* Blue gradient button */
btn-secondary      /* White with border */
btn-glass          /* Glassmorphic button */
```

---

## 🎬 Animation Patterns

### Framer Motion Variants

**Container Stagger**:
```typescript
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
}
```

**Item Animation**:
```typescript
const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
}
```

**Scroll Trigger**:
```tsx
initial="hidden"
whileInView="visible"
viewport={{ once: true }}
```

---

## 🎯 Component Usage Examples

### Using Motion Components
```tsx
import { motion } from 'framer-motion'

<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  whileHover={{ scale: 1.05 }}
  transition={{ duration: 0.6 }}
>
  Content
</motion.div>
```

### Using Icon Components
```tsx
import { ArrowRight, Check, Zap } from 'lucide-react'

<ArrowRight className="w-5 h-5 text-blue-600" />
```

### Using Class Styling
```tsx
<div className="card-glass hover:border-blue-300/50 dark:hover:border-blue-700/50">
  Content with glassmorphism
</div>
```

---

## 📱 Responsive Classes

### Tailwind Breakpoints
```
sm: 640px     → Mobile landscape
md: 768px     → Tablet portrait
lg: 1024px    → Tablet landscape
xl: 1280px    → Desktop
2xl: 1536px   → Large desktop
```

### Common Patterns
```tsx
// Single column on mobile, 2 on tablet, 3 on desktop
className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3"

// Hide on mobile, show on tablet and up
className="hidden md:block"

// Full width on mobile, constrained on desktop
className="w-full md:max-w-2xl"
```

---

## 🔄 Component Relationships

```
Header (Header.tsx)
  ├─ ThemeToggle (ThemeToggle.tsx)
  └─ Navigation Links

Layout (layout.tsx)
  ├─ Header
  ├─ Pages
  │  ├─ page.tsx (Home)
  │  │  ├─ Hero
  │  │  ├─ ProblemStatement
  │  │  ├─ Features
  │  │  ├─ UseCases
  │  │  └─ CTASection
  │  ├─ platform/page.tsx
  │  ├─ pricing/page.tsx
  │  ├─ solutions/page.tsx
  │  ├─ developers/page.tsx
  │  ├─ resources/page.tsx
  │  └─ trial/page.tsx
  └─ Footer

Theme System
  ├─ Tailwind Config (colors, fonts)
  ├─ Global CSS (animations, effects)
  └─ Component Classes (utility classes)
```

---

## 🚀 Extending Components

### Adding a New Component

1. **Create File**: `components/MyComponent.tsx`
2. **Add 'use client'**: For interactivity
3. **Import Dependencies**:
   ```tsx
   'use client'
   import { motion } from 'framer-motion'
   import { SomeIcon } from 'lucide-react'
   ```
4. **Export Component**: `export default function MyComponent()`
5. **Use in Page**: Import and add to page

### Component Template
```tsx
'use client'

import { motion } from 'framer-motion'

export default function MyComponent() {
  const containerVariants = { /* ... */ }
  const itemVariants = { /* ... */ }

  return (
    <section className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div>
          {/* Content */}
        </motion.div>
      </div>
    </section>
  )
}
```

---

## 📚 Component Best Practices

### 1. Always Use Client Directive for Interactivity
```tsx
'use client'  // Add for components with useState, onClick, etc.
```

### 2. Organize Content in Arrays
```typescript
const items = [
  { icon: Icon1, title: 'Item 1', description: '...' },
  { icon: Icon2, title: 'Item 2', description: '...' },
]
```

### 3. Use Variants for Animations
```typescript
const containerVariants = { /* ... */ }
const itemVariants = { /* ... */ }
```

### 4. Make Content Easy to Update
- Keep data in arrays at top of file
- Use `.map()` to render items
- Update array instead of JSX

### 5. Responsive Grid Pattern
```tsx
className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
```

---

## 🎨 Color Reference

### Using Colors
```tsx
// Text colors
className="text-blue-600 dark:text-blue-400"

// Background colors
className="bg-blue-500/20"  // 20% opacity

// Border colors
className="border-blue-200/30 dark:border-blue-900/30"

// Gradient
className="bg-gradient-to-r from-blue-600 to-purple-600"
```

### Dark Mode
All components should have:
- Light mode: `text-slate-900`, `bg-white`
- Dark mode: `dark:text-white`, `dark:bg-slate-950`

---

## ✅ Checklist for New Components

- [ ] `'use client'` added if interactive
- [ ] Framer Motion imported if animated
- [ ] Icons imported from lucide-react
- [ ] Dark mode classes added
- [ ] Responsive design (mobile/tablet/desktop)
- [ ] Semantic HTML (`<section>`, `<h2>`, etc.)
- [ ] ARIA labels for accessibility
- [ ] TypeScript types defined
- [ ] Comments for complex logic

---

**Happy building! 🚀**
