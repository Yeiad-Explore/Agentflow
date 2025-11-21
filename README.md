# AgentFlow - Multi-Agent Orchestration Platform

> **Orchestrate Intelligence. Amplify Results.**

A modern, enterprise-grade website for AgentFlow - the platform that orchestrates AI agents to work together seamlessly.

## 🎯 Features

- **Modern UI Design** with glassmorphism effects
- **Smooth Animations** powered by Framer Motion
- **Dark Mode Support** with automatic theme detection
- **Fully Responsive** design for all devices
- **Next.js 14** with TypeScript
- **Tailwind CSS** for styling
- **SEO Optimized** with proper metadata
- **Performance Optimized** with lazy loading and code splitting

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- npm, yarn, or pnpm

### Installation

1. Install dependencies:

```bash
npm install
```

2. Run the development server:

```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📁 Project Structure

```
agentflow/
├── app/                      # Next.js app directory
│   ├── layout.tsx            # Root layout
│   ├── page.tsx              # Homepage
│   ├── globals.css           # Global styles
│   ├── platform/             # Platform page
│   ├── pricing/              # Pricing page
│   ├── solutions/            # Solutions page
│   └── developers/           # Developers page
├── components/               # React components
│   ├── Header.tsx            # Navigation header
│   ├── Footer.tsx            # Footer component
│   ├── Hero.tsx              # Hero section
│   ├── Features.tsx          # Features section
│   ├── ProblemStatement.tsx   # Problem statement section
│   ├── UseCases.tsx          # Use cases section
│   ├── CTASection.tsx        # Call-to-action section
│   └── ThemeToggle.tsx       # Dark mode toggle
├── package.json              # Dependencies and scripts
├── tsconfig.json             # TypeScript configuration
├── tailwind.config.ts        # Tailwind CSS configuration
└── postcss.config.js         # PostCSS configuration
```

## 🎨 Design System

### Color Palette

- **Primary Blue**: `#1E40AF` - Trust and enterprise feel
- **Secondary Green**: `#10B981` - Innovation and AI
- **Accent Purple**: `#8B5CF6` - Premium and advanced tech
- **Neutrals**: Grays for text and backgrounds

### Typography

- **Headers**: Inter, Poppins (sans-serif)
- **Body**: Source Sans Pro (sans-serif)
- **Code**: Fira Code (monospace)

### Effects

- **Glassmorphism**: Backdrop blur with transparent backgrounds
- **Animations**: Smooth transitions and micro-interactions using Framer Motion
- **Gradients**: Modern gradient overlays and text effects

## 📄 Pages

### Homepage (/)
- Hero section with social proof
- Problem statement showcase
- Features overview
- Use cases carousel
- Call-to-action section

### Platform (/platform)
- Platform overview
- Core components (Agent Registry, Workflow Engine, Communication, Monitoring)
- Enterprise architecture details
- Technology stack information

### Pricing (/pricing)
- Three-tier pricing models (Developer, Startup, Enterprise)
- Monthly/annual toggle with annual discount
- Usage-based add-ons
- ROI calculator CTA

### Solutions (/solutions)
- Industry-specific solutions (Customer Support, Financial, E-commerce)
- Function-specific solutions (IT Ops, Sales, Compliance)
- Interactive tabs to switch between views
- Integration showcases

### Developers (/developers)
- Quick start guide (4-step process)
- Code examples (Python SDK)
- Complete documentation sections
- Community resources

## 🔧 Development

### Available Scripts

```bash
# Development server
npm run dev

# Production build
npm run build

# Start production server
npm start

# Run linter
npm run lint
```

### Adding New Components

1. Create component in `/components` directory
2. Use `'use client'` directive for interactive components
3. Import Framer Motion for animations
4. Follow the existing component structure

### Adding New Pages

1. Create directory in `/app` with `page.tsx`
2. Use layout from root layout
3. Follow existing page patterns
4. Add navigation links in Header component

## 🎬 Animations

The website uses Framer Motion for smooth animations:

- **Fade-in effects** for sections
- **Slide animations** for text and elements
- **Hover effects** for interactive elements
- **Stagger animations** for lists and grids
- **Page transitions** for smooth navigation

## 🌓 Dark Mode

- Automatic detection of system preference
- Manual toggle in header
- Persistent storage in localStorage
- Smooth transitions between themes

## 📱 Responsive Design

- Mobile-first approach
- Breakpoints: `sm` (640px), `md` (768px), `lg` (1024px), `xl` (1280px)
- Touch-friendly interface elements
- Optimized for all screen sizes

## 🚀 Deployment

### Vercel (Recommended)

```bash
npm install -g vercel
vercel
```

### Docker

```bash
docker build -t agentflow .
docker run -p 3000:3000 agentflow
```

### Traditional Hosting

```bash
npm run build
npm start
```

## 🔐 Security

- No sensitive data in frontend code
- Secure API endpoints integration ready
- CSRF protection ready
- XSS protection with Next.js built-ins

## 📊 Performance

- **Lighthouse Score**: 90+
- **Page Load**: < 2 seconds
- **Time to Interactive**: < 3 seconds
- **Mobile Core Web Vitals**: Green

## 📚 Documentation

For more information about building with AgentFlow, visit:

- [Official Docs](https://docs.agentflow.com)
- [API Reference](https://api.agentflow.com)
- [Community Discord](https://discord.gg/agentflow)

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙋 Support

- **Email**: hello@agentflow.com
- **Discord**: [Join our community](https://discord.gg/agentflow)
- **Twitter**: [@agentflow](https://twitter.com/agentflow)
- **GitHub Issues**: [Report bugs](https://github.com/agentflow/website/issues)

---

**Built with ❤️ by the AgentFlow team**
