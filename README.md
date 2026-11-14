# Fathima Hiba V — Full-Stack Developer Portfolio (React + Vite)

A modern, high-performance portfolio website built with **React**, **Vite**, and modular **CSS**.

## 🚀 Features

- **Component-Driven Architecture**: Clean, modular React components (`Navbar`, `Hero`, `Work`, `Experience`, `Stack`, `Contact`, `Footer`).
- **Interactive Enhancements**:
  - **Typewriter Effect**: Dynamic headline animation with custom blinking caret.
  - **Animated Stat Counters**: Smooth count-up animation on scroll into view.
  - **Project Filtering**: Instant category filtering for selected works (*Commerce, Government, Corporate, Logistics, Systems, Analytics*).
  - **3D Perspective Tilt**: Interactive physics-based card tilt on hover.
  - **Custom Cursor & Smooth Trailing Ring**: Physics-lerped custom cursor with intelligent hover scaling and touch/reduced-motion detection.
  - **Quick Contact Modal & Clipboard Copy**: One-click email copying with live toast notification, plus pre-formatted email composition modal.
  - **Smart Header**: Auto-hides on scroll down and reveals on scroll up, with an active section indicator.
  - **Infinite Tech Marquee**: Hardware-accelerated technology ticker that pauses on hover.
  - **SEO & Structured Data**: Complete Schema.org JSON-LD Person markup, meta tags, and Open Graph previews.

## 🛠️ Project Structure

```
├── public/                 # Static assets (images, favicon)
│   ├── favicon.svg
│   └── img/
├── src/
│   ├── components/         # Modular React components
│   │   ├── Contact.jsx
│   │   ├── ContactModal.jsx
│   │   ├── CustomCursor.jsx
│   │   ├── Experience.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── Marquee.jsx
│   │   ├── Navbar.jsx
│   │   ├── ProjectCard.jsx
│   │   ├── ScrollProgress.jsx
│   │   ├── Stack.jsx
│   │   ├── Toast.jsx
│   │   └── Work.jsx
│   ├── data/
│   │   └── portfolioData.js # Centralized portfolio content
│   ├── App.jsx             # Main application orchestrator
│   ├── index.css           # Design tokens, variables, & styling
│   └── main.jsx            # Application mount entry point
├── index.html              # Vite HTML template with fonts & metadata
├── package.json            # Scripts and dependencies
└── vite.config.js          # Vite configuration
```

## 💻 Available Scripts

### Start Local Development Server
```bash
npm run dev
```
Runs the app in development mode at `http://localhost:3000/`.

### Build for Production
```bash
npm run build
```
Bundles the optimized production build into the `dist/` directory.

### Preview Production Build
```bash
npm run preview
```
Locally preview the production build.
