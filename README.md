# Ghoustly 3D - Portfolio Website

A modern, dark-themed portfolio website for Ghoustly 3D - a professional 3D artist specializing in stylized realism for Roblox projects.

## Features

- **Modern Design**: Dark theme with teal/cyan accents and cinematic aesthetics
- **Fully Responsive**: Mobile-first design that works on all devices
- **Interactive Components**: Smooth animations, hover effects, and transitions
- **Sections Include**:
  - Hero section with animated background
  - Portfolio/Projects grid with filtering
  - Services & Packages pricing cards
  - About section with bio and contact info
  - Testimonials carousel
  - Contact & Terms section with real-time timezone display
  - Sticky navigation header
  - Footer with social links

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **UI Components**: Radix UI
- **Icons**: Lucide React
- **Fonts**: Geist Sans & Geist Mono

## Getting Started

### Prerequisites

- Node.js 18+
- pnpm (recommended) or npm

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd Portfolio3
```

2. Install dependencies:
```bash
pnpm install
# or
npm install
```

3. Run the development server:
```bash
pnpm dev
# or
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Build for Production

```bash
pnpm build
pnpm start
```

## Project Structure

```
Portfolio3/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Main page component
│   └── globals.css         # Global styles and animations
├── components/
│   ├── ui/                 # Reusable UI components
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   └── badge.tsx
│   ├── sections/           # Page sections
│   │   ├── HeroSection.tsx
│   │   ├── AboutSection.tsx
│   │   ├── TestimonialsSection.tsx
│   │   ├── ServicesSection.tsx
│   │   ├── ProjectsSection.tsx
│   │   └── ContactSection.tsx
│   ├── Navigation.tsx
│   └── Footer.tsx
├── lib/
│   └── utils.ts            # Utility functions
└── tailwind.config.ts      # Tailwind configuration
```

## Customization

### Colors

Edit the color palette in `app/globals.css`:
- `--color-bg-dark`: Primary background
- `--color-cyan-primary`: Main accent color
- `--color-cyan-bright`: Bright accent color

### Content

Update project content in the respective component files:
- Portfolio items: `components/sections/ProjectsSection.tsx`
- Pricing packages: `components/sections/ServicesSection.tsx`
- Testimonials: `components/sections/TestimonialsSection.tsx`
- About info: `components/sections/AboutSection.tsx`

## Performance Features

- Server-side rendering with Next.js
- Optimized images and assets
- Smooth animations with CSS
- Responsive design with Tailwind
- Component-based architecture

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

© 2025 Ghoustly 3D. All rights reserved.

## Contact

- Discord: ghoustly3d
- Twitter: @Ghoustly3D
- Email: Ghoustly3D@gmail.com
