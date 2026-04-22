<div align="center">

# 🚀 Yogiraj Gautam — Personal Portfolio

### AI & Backend Engineer | Builder of Intelligent Systems

[![Live Demo](https://img.shields.io/badge/🌐_Live_Demo-Visit_Portfolio-00d4ff?style=for-the-badge&logoColor=white)](https://yogirajgautam.vercel.app)
[![License](https://img.shields.io/badge/License-MIT-8b5cf6?style=for-the-badge)](LICENSE)
[![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-5-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-38BDF8?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)

<br/>

| 🎬 Cinematic Loader | 🌐 Hero Section |
|:---:|:---:|
| ![Loader Screen](public/portfolio_image_2.png) | ![Hero Section](public/Portfolio_1.png) |

<br/>

> *A world-class, cinematic personal portfolio — dark-themed, particle-animated, and fully responsive.*

</div>

---

## ✨ Features at a Glance

| Feature | Description |
|---|---|
| 🎬 **Cinematic Loader** | Animated progress counter with a smooth logo reveal |
| 🌐 **Particle Canvas** | Live connection-network animation in the Hero section |
| ⌨️ **Typewriter Effect** | Cycling words: *"Talk. Think. Convert."* |
| 📍 **Scroll Reveal** | Intersection Observer-based fade-in animations on scroll |
| 🔴 **Active Nav Tracking** | Navbar dot highlights the current visible section |
| 📱 **Fully Responsive** | Mobile-first design — flawless on all screen sizes |
| 🪟 **Glassmorphism Cards** | Frosted-glass project cards with hover glow effects |
| 🖥️ **Code Card Animation** | Floating animated code snippet (CloserX AI feature) |
| 🎯 **Featured Project** | Full-width hero card for CloserX AI with live metrics |
| 📋 **Copy Email** | One-click clipboard copy in the Contact section |
| ♿ **Reduced Motion** | Fully respects `prefers-reduced-motion` for accessibility |

---

## 🖼️ Sections

```
Hero  →  About  →  Skills  →  Projects  →  Experience  →  Achievements  →  Contact
```

- **Hero** — Full-viewport animated landing with particle network & typewriter
- **About** — Personal story and background
- **Skills** — Categorized tech stack with animated competency bars
- **Projects** — Premium cards featuring CloserX AI as flagship project
- **Experience** — Vertical timeline of roles & education
- **Achievements** — Sports, certifications & extracurriculars
- **Contact** — Email CTA + social links with one-click copy

---

## 🎨 Design System

| Token | Value |
|---|---|
| Background | `#08080f` (deep space dark) |
| Accent Cyan | `#00d4ff` |
| Accent Violet | `#8b5cf6` |
| Accent Pink | `#f472b6` |
| Display Font | [Syne](https://fonts.google.com/specimen/Syne) — Google Fonts |
| Body Font | [DM Sans](https://fonts.google.com/specimen/DM+Sans) — Google Fonts |

---

## 📁 Project Structure

```
yogiraj-portfolio/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Loader.jsx          # Cinematic loading screen
│   │   ├── Navbar.jsx          # Sticky navbar with section tracking
│   │   ├── Hero.jsx            # Full-viewport hero + particle canvas + typewriter
│   │   ├── About.jsx           # Storytelling about section
│   │   ├── Skills.jsx          # Tech stack + competency bars
│   │   ├── Projects.jsx        # Project cards (CloserX AI featured)
│   │   ├── Experience.jsx      # Vertical timeline
│   │   ├── Achievements.jsx    # Sports, certs, extracurriculars
│   │   ├── Contact.jsx         # Email CTA + social links
│   │   └── Footer.jsx          # Footer with nav links
│   ├── App.jsx                 # Root app + scroll reveal observer
│   ├── index.css               # Design system, animations, global styles
│   ├── responsive.css          # Mobile-first responsive overrides
│   └── main.jsx                # Entry point
├── index.html                  # SEO-optimized HTML shell
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── package.json
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js 18+** — [Download here](https://nodejs.org/)
- **npm** or **yarn**

### Installation & Development

```bash
# 1. Clone the repository
git clone https://github.com/yogirajhub/yogiraj-portfolio.git

# 2. Navigate into the project
cd yogiraj-portfolio

# 3. Install dependencies
npm install

# 4. Start the development server
npm run dev
```

Open your browser at → **[http://localhost:5173](http://localhost:5173)**

### Production Build

```bash
# Build for production
npm run build

# Preview the production build locally
npm run preview
```

---

## 🔧 Customization

### 🔗 Update Social Links
Edit the `href` values in `Contact.jsx` and `Footer.jsx`:
```jsx
// Replace with your actual profiles
href="https://github.com/YOUR_USERNAME"
href="https://linkedin.com/in/YOUR_PROFILE"
```

### 🌍 Add Live Project URLs
In `Projects.jsx`, update the `href` values in the link rows for each project card.

### 📄 Add a Resume Download
Place your `resume.pdf` in the `/public` folder, then add this to `Navbar.jsx` or `Hero.jsx`:
```jsx
<a href="/resume.pdf" download className="btn-secondary">
  Download CV
</a>
```

### 🃏 Add More Projects
The project grid in `Projects.jsx` auto-expands — simply add a new card object to the projects array.

---

## 🚢 Deployment

### Vercel *(Recommended)*

```bash
npm install -g vercel
vercel
```

> Vercel auto-detects Vite and deploys with zero config. Your site is live in ~60 seconds.

### Netlify

```bash
npm run build
# Drag and drop the /dist folder at netlify.com/drop
```

### GitHub Pages

```bash
npm install --save-dev gh-pages

# Add to package.json scripts:
# "deploy": "gh-pages -d dist"

npm run build && npm run deploy
```

---

## 📈 Roadmap

- [ ] Resume PDF download in Hero CTA
- [ ] Contact form via [Formspree](https://formspree.io) or [EmailJS](https://www.emailjs.com)
- [ ] Project demo videos (Loom / YouTube embed)
- [ ] Vercel Analytics or Plausible integration
- [ ] Blog section with `/blog` route for SEO
- [ ] Dark / Light theme toggle
- [ ] i18n support (multi-language)

---

## 🛠️ Tech Stack

![React](https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-B73BFE?style=flat-square&logo=vite&logoColor=FFD62E)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=flat-square&logo=tailwind-css&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)

---

## 📄 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

---

<div align="center">

Built with ❤️ by **[Yogiraj Gautam](https://github.com/yogirajhub)** — AI & Backend Engineer

[![GitHub](https://img.shields.io/badge/GitHub-yogirajhub-181717?style=flat-square&logo=github)](https://github.com/yogirajhub)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-yogirajgautam-0077B5?style=flat-square&logo=linkedin)](https://linkedin.com/in/yogirajgautam)

⭐ **Star this repo** if you found it helpful!

</div>