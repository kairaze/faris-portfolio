# 🎹 Faris Awshaf — Personal Portfolio

> **"Where Technology Meets Music"**
> A personal portfolio website with a piano-themed interactive design.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/your-username/faris-portfolio)

---

## ✨ Features

- 🎹 **Interactive Piano Keyboard** — Click or use keyboard shortcuts to play piano notes (Web Audio API)
- 🎵 **Sound Toggle** — Enable/disable piano sounds from the navbar
- 🎬 **Smooth Animations** — Framer Motion scroll-triggered animations throughout
- 📱 **Fully Responsive** — Desktop, tablet, and mobile ready
- 🌙 **Dark Piano Theme** — Elegant black/white/gold color palette
- 🔍 **SEO Optimized** — Meta tags and Open Graph configured
- ⚡ **Fast Performance** — Vite build system with code splitting

---

## 🗂️ Project Structure

```
faris-portfolio/
├── public/
│   ├── favicon.svg
│   └── cv/
│       └── Faris_Awshaf_CV.pdf    ← Place your CV here
│
├── src/
│   ├── components/
│   │   ├── Navbar.jsx             ← Sticky navbar with sound toggle
│   │   ├── Hero.jsx               ← Hero section with floating notes
│   │   ├── About.jsx              ← About + Timeline
│   │   ├── Experience.jsx         ← Work experience timeline
│   │   ├── Projects.jsx           ← Project cards + modal
│   │   ├── PianoKeyboard.jsx      ← 🎹 Interactive piano (Web Audio API)
│   │   ├── Skills.jsx             ← Skill categories
│   │   ├── Education.jsx          ← Education card
│   │   ├── Contact.jsx            ← Contact links
│   │   ├── Footer.jsx             ← Footer with piano decoration
│   │   └── LoadingScreen.jsx      ← Piano loading animation
│   │
│   ├── data/
│   │   └── portfolioData.js       ← ⭐ EDIT THIS FILE to update content
│   │
│   ├── styles/
│   │   ├── global.css             ← Global styles, variables, utilities
│   │   ├── navbar.css             ← Navbar styles
│   │   ├── hero.css               ← Hero section styles
│   │   ├── piano.css              ← Piano keyboard styles
│   │   └── sections.css           ← All other section styles
│   │
│   ├── App.jsx                    ← Root component
│   └── main.jsx                   ← Entry point
│
├── index.html                     ← SEO metadata
├── vite.config.js                 ← Vite configuration
├── vercel.json                    ← Vercel deployment config
└── package.json
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js v18 or higher
- npm or pnpm

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/faris-portfolio.git
cd faris-portfolio

# Install dependencies
npm install

# Start development server
npm run dev
```

The dev server will start at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist/` folder.

### Preview Production Build

```bash
npm run preview
```

---

## 📝 Customization Guide

### ⭐ Update Your Content

All personal information is stored in one file:

```
src/data/portfolioData.js
```

Edit the following sections:

#### Personal Info
```js
export const personalInfo = {
  name: "Faris Awshaf",
  email: "your.email@example.com",       // ← Add your email
  linkedin: "https://linkedin.com/in/...", // ← Add your LinkedIn
  github: "https://github.com/...",       // ← Add your GitHub
  whatsapp: "+62 xxx-xxxx-xxxx",          // ← Add your WhatsApp
  cvUrl: "/cv/Faris_Awshaf_CV.pdf",      // ← Place CV in public/cv/
};
```

#### Education Period
```js
export const education = [
  {
    period: "20XX – 20XX", // ← Update with your actual year
    gpa: null,             // ← Add "3.XX/4.00" if you want to show GPA
  },
];
```

#### Experience Periods
```js
export const experiences = [
  {
    period: "20XX – 20XX", // ← Update PT. Winnicode period
  },
];
```

#### Add Project Screenshots
```js
export const projects = [
  {
    thumbnail: "/images/sigma-kost.png", // ← Add image to public/images/
  },
];
```

---

## 🎹 Piano Keyboard Controls

| Key | Note |
|-----|------|
| A   | C4   |
| S   | D4   |
| D   | E4   |
| F   | F4   |
| G   | G4   |
| H   | A4   |
| J   | B4   |
| K   | C5   |
| W   | C#4  |
| E   | D#4  |
| T   | F#4  |
| Y   | G#4  |
| U   | A#4  |

**Sound is OFF by default.** Click the speaker icon 🔊 in the navbar to enable it.

---

## 🌐 Deploy to Vercel

### Option 1: Vercel CLI
```bash
npm install -g vercel
vercel
```

### Option 2: GitHub Integration
1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com) and import the repository
3. Vercel auto-detects Vite — click **Deploy**

### Option 3: Drag & Drop
1. Run `npm run build`
2. Drag the `dist/` folder to [vercel.com/new](https://vercel.com/new)

---

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| React 19 + Vite | Framework + Build tool |
| Framer Motion | Animations |
| Web Audio API | Piano sound synthesis |
| Lucide React | Icons |
| CSS Custom Properties | Theming system |

---

## 📄 License

This project is personal portfolio work. Feel free to use it as inspiration!

---

*Built with ♥ and Piano — Faris Awshaf*
