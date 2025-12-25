# Gustavo Portfolio - Cybersecurity & Full Stack Developer 🚀

A modern, professional portfolio website showcasing cybersecurity expertise and full-stack development projects. Built with Next.js 15, featuring interactive 3D elements, glassmorphism design, and smooth animations.

## ✨ Features

- 🎨 **Glassmorphism Design** - Modern UI with frosted glass effects and gradient accents
- 💎 **Interactive 3D Orbs** - Dynamic hover-responsive orb elements throughout
- 🎭 **Project Modal System** - Click any project card to view detailed information
- ⚡ **Particle Effects** - Animated background particles for depth
- 📱 **Fully Responsive** - Optimized for all devices (mobile, tablet, desktop)
- 🎯 **Modern Navbar** - Interactive logo orb with smooth animations
- 🔥 **Smooth Scrolling** - GSAP-powered scroll animations
- 🌐 **Professional Layout** - Hero, Skills, Experience, Projects, and Contact sections

## 🚀 Tech Stack

- **Framework**: Next.js 15.5.9 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS 3.4.17
- **Animations**: 
  - Framer Motion 11.15.0
  - GSAP 3.12.7 with ScrollTrigger
- **Icons**: React Icons & Lucide React
- **UI Components**: Custom-built modern components including interactive Orbs

## 🎨 Design System

```css
--dark-blue-950: #030440  /* Darkest - Main background */
--dark-blue-900: #080961
--dark-blue-800: #0E1282
--dark-blue-700: #151AA3
--dark-blue-600: #1F25C4
--dark-blue-500: #262cd9  /* Primary accent */
--dark-blue-400: #637BE6  /* Secondary accent */
--dark-blue-300: #A1BAF0
--dark-blue-200: #C4D7F5
--dark-blue-100: #E8F2FC
--dark-blue-50: #F2F7FC   /* Lightest */
```

## 📦 Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## 🔧 Configuration

### Adding New Projects

Edit `data/projects.ts` to add your projects:

```typescript
{
  title: 'Your Project Name',
  description: 'Project description',
  techStack: ['Tech1', 'Tech2', 'Tech3'],
  githubUrl: 'https://github.com/username/repo',
  liveUrl: 'https://your-live-url.com', // optional
  category: 'security' | 'web' | 'fullstack',
}
```

### Customizing Content

- **Personal Info**: Update in component files (Hero, Contact)
- **Skills**: Modify `components/Skills.tsx`
- **Experience**: Edit `components/Experience.tsx`
- **Colors**: Adjust in `tailwind.config.ts`

## 📁 Project Structure

```
GUSTAVO/
├── app/
│   ├── layout.tsx        # Root layout
│   ├── page.tsx          # Home page
## 📁 Project Structure

```
GUSTAVO/
├── app/
│   ├── layout.tsx        # Root layout
│   ├── page.tsx          # Home page
│   └── globals.css       # Global styles
├── components/
│   ├── Header.tsx        # Navigation with interactive orb logo
│   ├── Hero.tsx          # Hero section with terminal and floating orb
│   ├── Skills.tsx        # Skills section with progress bars
│   ├── Experience.tsx    # Experience timeline with orbs
│   ├── Projects.tsx      # Projects grid
│   ├── ProjectCard.tsx   # Individual project card
│   ├── ProjectModal.tsx  # Detailed project modal
│   ├── Contact.tsx       # Contact section with orb
│   └── ui/
│       ├── orb.tsx              # Interactive 3D orb component
│       ├── particles.tsx        # Particle effects
│       ├── animated-content.tsx # GSAP scroll animations
│       └── ...                  # Other UI components
├── data/
│   └── projects.ts       # Projects data with detailed info
├── lib/
│   └── utils.ts          # Utility functions
└── public/               # Static assets
```

## 🎯 Key Projects

- **CUNEI** - AI-Powered Tourism Platform for Mosul
- **NTU Exam System** - Academic Management Platform
- **LingoLink** - Network Traffic Analyzer
- **HoneyBlock (SecureMed)** - Blockchain Hospital Security
- **BreachTracker** - Database Security Monitoring
- **Modern Portfolio** - This website!

## 🚢 Deployment

### Vercel (Recommended)

```bash
npm install -g vercel
vercel
```

### Build for Production

```bash
npm run build
npm start
```

## 👤 Author

**Amjed Ashraf (Gustavo)**
- 🛡️ Cybersecurity Engineer
- 💻 Full Stack Developer
- 🚩 CTF Player
- 🔍 Pentester

**Connect:**
- 📧 Email: cicbr25@gmail.com
- 💼 LinkedIn: [Amjed Ashraf](https://www.linkedin.com/in/amjed-ashraf-783178310)
- 🐙 GitHub: [@GUSTAVO-39](https://github.com/GUSTAVO-39)
- 📷 Instagram: [@ac_d7_](https://instagram.com/ac_d7_)

## 📝 License

This project is open source and available under the MIT License.

---

⭐ Built with passion for security and modern web development
