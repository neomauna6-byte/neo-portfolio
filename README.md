# Neo Maunatlala — Portfolio Website

A futuristic, dark-themed, highly interactive personal portfolio for cybersecurity analyst and tech creator **Neo Maunatlala**.

## ✨ Features

- **Cinematic Loading Screen** — Animated boot sequence with progress tracking
- **Custom Cursor** — Smooth mouse-follow ring with hover effects
- **Matrix Rain Background** — Subtle animated background
- **Particle Hero** — Interactive particle system with mouse repulsion
- **Type Animation** — Rotating job titles in the hero
- **Animated Timeline** — Premium experience section with scroll reveals
- **Holographic Cert Cards** — 3D tilt-on-hover certification cards
- **Project Showcase** — Interactive tilt cards with project details
- **Skills Arsenal** — Animated skill bars per category + full tag cloud
- **Content Creator Section** — Creator metrics and content card showcase
- **Interactive Terminal** — Fully working CLI with command history
- **Glassmorphism Contact Form** — Premium form with animated focus states
- **Custom Scrollbar** — Thin neon scrollbar
- **Responsive Design** — Works perfectly on mobile and desktop
- **SEO Optimized** — Full metadata, OpenGraph, Twitter cards

## 🎨 Design System

| Token | Value |
|-------|-------|
| Primary BG | `#050810` |
| Accent Blue | `#00d4ff` |
| Accent Purple | `#7c3aed` |
| Accent Red | `#ff2d55` |
| Accent Green | `#00ff88` |
| Display Font | Rajdhani |
| Mono Font | JetBrains Mono |
| Body Font | Outfit |

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone or unzip the project
cd neo-portfolio

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## 📁 Project Structure

```
neo-portfolio/
├── app/
│   ├── globals.css          # All custom styles, animations, CSS vars
│   ├── layout.tsx           # Root layout + SEO metadata
│   └── page.tsx             # Main page composer
├── components/
│   ├── LoadingScreen.tsx    # Boot sequence loading screen
│   ├── CustomCursor.tsx     # Mouse-follow cursor effects
│   ├── MatrixBackground.tsx # Matrix rain canvas animation
│   ├── Navigation.tsx       # Sticky nav + mobile menu
│   ├── Hero.tsx             # Full-screen hero with particles
│   ├── About.tsx            # About + animated stats
│   ├── Experience.tsx       # Timeline experience section
│   ├── Certifications.tsx   # Holographic cert cards
│   ├── Projects.tsx         # Project showcase cards
│   ├── Skills.tsx           # Skill bars + tag cloud
│   ├── ContentCreator.tsx   # Creator section
│   ├── Terminal.tsx         # Interactive CLI terminal
│   ├── Contact.tsx          # Contact form + socials
│   └── Footer.tsx           # Minimal footer
├── public/                  # Static assets (add profile.jpg here)
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── next.config.mjs
```

## 🖼️ Adding Your Profile Photo

1. Add your photo to `/public/profile.jpg`
2. In `components/Hero.tsx`, replace the `NM` initials placeholder:

```tsx
// Replace the initials div with:
<Image
  src="/profile.jpg"
  alt="Neo Maunatlala"
  fill
  className="object-cover rounded-full"
/>
```

3. Import `Image` from `next/image` at the top.

## 🌐 Deploying to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Or connect your GitHub repo at vercel.com
```

### Environment Variables

No environment variables required for basic setup. If adding a contact form backend, add:

```env
RESEND_API_KEY=your_key_here
# or
SENDGRID_API_KEY=your_key_here
```

## 🎮 Terminal Commands

The interactive terminal supports:

| Command | Description |
|---------|-------------|
| `help` | Show all commands |
| `about` | Who is Neo |
| `projects` | List projects |
| `skills` | Technical skills |
| `certs` | Certifications |
| `contact` | Contact info |
| `socials` | Social links |
| `location` | Current location |
| `status` | Current status |
| `easter` | 🐇 |
| `clear` | Clear terminal |

## 🛠️ Customization

### Updating Content

All content is colocated in each component file. To update:

- **Experience** → `components/Experience.tsx` → `experiences` array
- **Certifications** → `components/Certifications.tsx` → `certs` array  
- **Projects** → `components/Projects.tsx` → `projects` array
- **Skills** → `components/Skills.tsx` → `skillCategories` array
- **Terminal** → `components/Terminal.tsx` → `COMMANDS` object

### Changing Colors

Edit CSS variables in `app/globals.css`:

```css
:root {
  --cyber-blue: #00d4ff;
  --cyber-purple: #7c3aed;
  --cyber-red: #ff2d55;
  --cyber-green: #00ff88;
}
```

## 📦 Dependencies

| Package | Purpose |
|---------|---------|
| `next` | Framework |
| `framer-motion` | Animations |
| `react-type-animation` | Typing effect |
| `react-countup` | Animated counters |
| `react-intersection-observer` | Scroll triggers |
| `lucide-react` | Icons |
| `gsap` | Advanced animations (available) |
| `@react-three/fiber` | 3D (available for extension) |
| `three` | WebGL 3D (available for extension) |

---

Built with 🔒 by **Neo Maunatlala** · Cape Town, South Africa
