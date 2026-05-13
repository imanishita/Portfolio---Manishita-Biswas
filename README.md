# Manishita Biswas | Premium Futuristic Portfolio

A cinematic, deep-space futuristic engineering portfolio built with React, Vite, and advanced interactive technologies. Designed to feel immersive, intelligent, and premium, avoiding generic templates and focusing on a cohesive systems-engineer aesthetic.

## 🌌 The Aesthetic
- **Theme**: Deep-space futuristic engineering
- **Identity**: Cohesive, strong, premium, cinematic
- **Color Palette**: Deep Space Blue (`#002642`), Dark Amaranth (`#840032`), Golden Orange (`#E59500`)
- **Typography**: Outfit (headings), Inter (body), JetBrains Mono (terminal/code)
- **Vibe**: Secure communications terminal meets immersive data visualization

## ✨ Key Features

- **Ambient Motion Layer**: Site-wide slow-drifting blobs, breathing gradients, and subtle noise grain that keep the entire portfolio feeling alive and connected.
- **Cinematic Hero**: Lazy-loaded `ShaderGradient` background providing atmospheric visual depth with subtle mouse parallax.
- **Section-Aware Cursor**: A custom, high-performance glowing orb with a spring-physics trailing ring that intelligently shifts color based on the current section.
- **Interactive Terminal Emulator**: A fully functional command-line interface (`help`, `projects`, `skills`, `contact`, etc.) with command history and tab autocomplete.
- **3D Particle Field**: A `react-three-fiber` driven particle background enhancing the featured projects section.
- **Immersive Microinteractions**: 
  - Glass cards with rotating border shimmer
  - Cursor-following input glows on contact and skill cards
  - Magnetic buttons and smooth Lenis scrolling
  - Animated progress streaks and pulsing timeline nodes

## 🛠️ Tech Stack

### Core
- React 18 / Vite
- Tailwind CSS (Utility-first styling & custom glassmorphism)
- Framer Motion (Complex physics, scroll reveals, microinteractions)
- Lenis (Smooth scrolling)

### Advanced Visuals
- `@shadergradient/react` (Cinematic hero background)
- `@react-three/fiber` & `three` (3D particle systems)
- `lucide-react` (Minimal outline icons)

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+ recommended)
- npm or yarn

### Installation & Running

1. **Clone the repository**
   ```bash
   git clone https://github.com/imanishita/portfolio.git
   cd portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```
   The site will be available at `http://localhost:5173`.

### Building for Production

```bash
npm run build
```
This will generate optimized, minified, and lazy-loaded chunks in the `dist` directory.

## 📁 Project Structure

```text
src/
├── components/
│   ├── AmbientBackground.jsx # Site-wide atmospheric motion
│   ├── Cursor.jsx            # Section-aware interactive cursor
│   ├── Navbar.jsx            # Glassmorphism navigation
│   ├── MBLogo.jsx            # Animated SVG monogram
│   ├── SectionHeading.jsx    # Reusable heading utility
│   ├── MagneticButton.jsx    # Physics-based interaction buttons
│   ├── Hero.jsx              # ShaderGradient entrance
│   ├── Experience.jsx        # Animated vertical timeline
│   ├── Skills.jsx            # Interactive glass skill cards
│   ├── Projects.jsx          # R3F enhanced featured showcases
│   ├── ParticleField.jsx     # R3F particle background
│   ├── Focus.jsx             # Glowing progress bars
│   ├── Terminal.jsx          # Interactive command interface
│   ├── Contact.jsx           # Secure futuristic communications form
│   └── Footer.jsx            # Minimal footer
├── App.jsx                   # Main layout and assembly
├── main.jsx                  # React entry point
└── index.css                 # Design system & global utilities
```

## 🎨 Design System Extensibility
The portfolio uses a custom Tailwind configuration (`tailwind.config.js`). To modify the color scheme, update the `colors` object. Global utility classes like `.glass-panel`, `.magnetic`, and `.tech-pill` are defined in `index.css`.

---
*Designed & Built by Manishita Biswas.*