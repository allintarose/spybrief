# SpyBrief

**AI-powered competitor intelligence digest for small marketing and sales teams**

SpyBrief monitors your competitors and delivers a plain-English intelligence brief to your inbox. No dashboards to check. No data to analyse. Just the moves that matter.

## Features

- 🎯 **Hero Section** with animated email mockup and functional URL input
- 📊 **How It Works** — 3-step flow with connecting lines
- 📧 **Sample Brief** — Realistic, pixel-perfect email digest mockup
- 🔍 **Monitoring Grid** — 6 categories of competitive intelligence
- 👥 **Who It's For** — 3 personas (Marketing, Founders, Sales)
- 💰 **Pricing** — 3 tiers with feature comparison
- ❓ **FAQ** — Accordion-style common questions
- 🚀 **Final CTA** — Email capture with gradient background
- 🦶 **Footer** — Links, social media, tagline

## Design System

### Colors
- **Background**: `#0A0A0B` (Rich black)
- **Primary**: `#3B82F6` (Electric blue)
- **Secondary**: `#F59E0B` (Warm amber)
- **Surface**: `#0F0F10`
- **Border**: `#27272A`

### Typography
- **Body**: Inter
- **Headings**: Space Grotesk
- **Hero**: `clamp(2.5rem, 5vw, 4.5rem)`
- **Section**: `clamp(1.75rem, 3vw, 2.75rem)`

### Effects
- Glassmorphism cards with `backdrop-blur-md`
- Subtle noise texture overlay
- Blue glow shadows on hover
- Fade-up animations on scroll
- Smooth transitions (200-300ms)

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui (Radix)
- **Animations**: Framer Motion
- **Fonts**: Inter, Space Grotesk (Google Fonts)

## Getting Started

### Prerequisites
- Node.js 18+
- pnpm

### Installation

```bash
# Install dependencies
pnpm install

# Run development server
pnpm dev

# Build for production
pnpm build

# Start production server
pnpm start
```

Open [http://localhost:3000](http://localhost:3000) to view the landing page.

## Project Structure

```
spybrief/
├── app/
│   ├── layout.tsx          # Root layout with fonts
│   ├── page.tsx            # Homepage (all sections)
│   ├── globals.css         # Global styles & design tokens
│   └── onboarding/
│       └── page.tsx        # Onboarding placeholder
├── components/
│   ├── navbar.tsx          # Fixed navigation bar
│   ├── hero.tsx            # Hero section with email mockup
│   ├── how-it-works.tsx    # 3-step process
│   ├── sample-brief.tsx    # Email digest mockup
│   ├── monitors.tsx        # 6 monitoring categories
│   ├── who-its-for.tsx     # 3 personas
│   ├── pricing.tsx         # 3 pricing tiers
│   ├── faq.tsx             # Accordion FAQ
│   ├── final-cta.tsx       # Email capture CTA
│   └── footer.tsx          # Footer with links
└── tailwind.config.ts      # Tailwind design tokens
```

## Key Features

### Functional URL Input
The hero section includes a functional email/URL input that navigates to `/onboarding` when submitted.

### Responsive Design
All sections are fully responsive with mobile-first design:
- Mobile: Single column layouts
- Tablet: 2-column grids
- Desktop: 3-column grids with connecting lines

### Animations
- Fade-up on scroll (Framer Motion `whileInView`)
- Hover effects on cards and buttons
- Smooth transitions on all interactive elements
- Pulsing indicators on email mockup

### Accessibility
- Semantic HTML structure
- ARIA labels where needed
- Keyboard navigation support
- Focus states on interactive elements

## Design Philosophy

**Premium Intelligence Dashboard**

The design aesthetic is inspired by Bloomberg Terminal and modern SaaS — clean, information-dense, sophisticated. NOT playful startup energy. This is a serious tool for serious people.

**Key Principles:**
- Generous whitespace between sections
- Glassmorphism effects on cards
- Subtle micro-animations (nothing bouncy)
- No stock photos or generic illustrations
- Editorial-quality visual elements

## Routes

- `/` — Marketing landing page (homepage)
- `/onboarding` — Onboarding flow placeholder

## Environment

No environment variables required for the landing page.

## License

Private project for SpyBrief.

---

**Tagline**: *Intelligence, delivered.*
