# 🍷 Manishita's Premium Portfolio

A high-end, storytelling-first personal portfolio built for **Manishita Das** — ECE final-year student, backend developer, and aspiring SDE. Live at 👉 [imanishita.vercel.app](https://imanishita.vercel.app)

Built with **React (Vite) + Tailwind CSS + Framer Motion + Lenis** for buttery-smooth scroll and premium motion design.

---

## 🎨 Design System

| Token | Value | Usage |
|---|---|---|
| Base Background | `#0B0B0F` | Page base |
| Secondary Layer | `#12121A` | Cards, panels |
| Primary Maroon | `#800020` | Accents, CTAs |
| Glow Effect | `#B03A48` | Hover states, glows |

- **Glassmorphism** — Frosted glass cards via `bg-white/5` + `backdrop-blur-lg` + subtle shadow layers
- **Typography** — *Playfair Display* for headings · *Inter* for body · *Fira Code* inside the terminal
- **Motion** — Framer Motion for scroll-triggered animations · Lenis for smooth inertia scrolling

---

## 🚀 Sections

1. **Magnetic Cursor** (`src/components/Cursor.jsx`) — Custom interactive cursor that reacts to hoverable elements
2. **Hero** (`src/components/Hero.jsx`) — Glowing intro with name, role, and a strong first impression
3. **Journey / Timeline** (`src/components/Journey.jsx`) — Vertical scroll timeline of my academic and professional milestones
4. **Skills — Orbiting Solar System** (`src/components/Skills.jsx`) — Core skills (Java, Spring Boot, REST APIs, microservices, React, MySQL, PostgreSQL, RabbitMQ) orbit a central node and expand on hover
5. **Projects — Horizontal Scroll** (`src/components/Projects.jsx`) — Showcases **FitNovaAI** (microservices fitness platform) and other work in a cinematic horizontal flow
6. **Current Focus** (`src/components/Focus.jsx`) — Animated progress bars reflecting active learning areas
7. **Terminal UI** (`src/components/Terminal.jsx`) — Recruiter-playable terminal with commands like `whoami`, `skills`, and `hire --status`
8. **Contact** (`src/components/Contact.jsx`) — Minimalist floating-label form with glassmorphism base

---

## 🛠️ Running Locally

```bash
cd d:\Projects\premium-portfolio
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## ☁️ Deployment

This portfolio is deployed on **Vercel** at [imanishita.vercel.app](https://imanishita.vercel.app).

To redeploy after changes:
```bash
# Option 1 — Vercel CLI
npm install -g vercel
vercel

# Option 2 — Push to GitHub
git add .
git commit -m "your message"
git push
# Vercel auto-deploys on every push to main
```

### Firebase Integration (Contact Form)
The contact form currently simulates a successful submission. To wire it to a real database or email trigger:
1. Create a project on [Firebase Console](https://console.firebase.google.com)
2. Register a Web App and copy the config variables
3. Share the config — I can integrate Firestore or a Firebase mail function directly

---

## 👩‍💻 About Me

I'm **Manishita Biswas**, a final-year B.Tech student in Electronics & Communication Engineering at the University of Calcutta (graduating June 2026). I build backend systems using Java, Spring Boot, and microservices — and I'm currently open to **SDE / backend roles**.

📬 [imanishita.vercel.app](https://imanishita.vercel.app) · [LinkedIn](https://linkedin.com/in/imanishita)