# AQ1 Technologies - Horizontal Scrolling Website

An impressive, modern tech company website built with the **Enhance framework** featuring a stunning horizontal-scrolling design.

![Website Preview](https://img.shields.io/badge/Status-Ready-brightgreen) ![Enhance](https://img.shields.io/badge/Framework-Enhance-blue) ![Firebase](https://img.shields.io/badge/Deployment-Firebase-orange)

## 🌟 Features

### Design & UX
- **Horizontal Scrolling**: Smooth, engaging side-scrolling experience
- **Dark Theme**: Elegant dark background with white text for maximum contrast
- **Fullscreen Background**: Stunning background image with gradient overlay
- **Gradient Accents**: Beautiful cyan-to-purple gradient highlights
- **Rainbow Text**: Stunning rainbow gradient on "ultrathink" keyword
- **Glassmorphism**: Modern backdrop blur effects on cards
- **Smooth Animations**: Hover effects and transitions throughout

### Sections
1. **Hero**: Logo, company name, and call-to-action buttons
2. **About**: Company vision with three key features
3. **Services**: Web Development, Cloud Solutions, AI/ML
4. **Technology Stack**: React, TypeScript, Node.js, Docker, Kubernetes, Enhance
5. **Team**: Meet the team members
6. **Contact**: Get in touch information

### Navigation
- **Mouse Wheel**: Scroll vertically to move horizontally through sections
- **Keyboard**: Use ← → arrow keys to navigate
- **Click**: Use anchor links or scroll horizontally
- **Touch**: Swipe on mobile devices (scroll-snap enabled)

### Interactivity
- 📊 Progress bar showing scroll position
- 🖱️ **Mouse wheel scroll** converts to horizontal scrolling
- ⌨️ Keyboard navigation (Arrow keys)
- 🔗 Smooth anchor link scrolling
- 📱 Fully responsive design
- 🎯 Scroll snap for precise section alignment

## 🚀 Technology Stack

- **Framework**: [Enhance.dev](https://enhance.dev)
- **Styling**: Pure CSS with modern features
- **Typography**: Monaco 12pt monospace font
- **Deployment**: Firebase Hosting
- **Icons**: Emoji-based for universal compatibility

## 📁 Project Structure

```
enhance-tech-site/
├── app/
│   ├── pages/
│   │   └── index.html          # Main website page
│   ├── head.mjs                # HTML head configuration
│   └── preflight.mjs          # Pre-flight checks
├── public/
│   ├── logo.png                # Company logo
│   └── hero-bg.jpg            # Background image
├── .arc                        # Architect configuration
├── firebase.json              # Firebase hosting config
├── .firebaserc               # Firebase project config
└── package.json              # Dependencies
```

## 🛠️ Development

### Prerequisites
- Node.js 18+ recommended
- npm or yarn

### Install & Run

```bash
# Navigate to project
cd enhance-tech-site

# Install dependencies
npm install

# Start development server
npm start
```

Visit `http://localhost:3333` to view the website.

### Development Commands

```bash
npm start          # Start dev server
npm run lint       # Run ESLint
```

## 🚀 Deployment

See [FIREBASE_DEPLOY.md](./FIREBASE_DEPLOY.md) for detailed deployment instructions.

Quick deployment:

```bash
# Install Firebase CLI
npm install -g firebase-tools

# Login to Firebase
firebase login

# Update project ID in .firebaserc
# Edit .firebaserc and change "your-firebase-project-id"

# Deploy
firebase deploy
```

## 📱 Browser Support

- ✅ Chrome/Edge (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## 🎨 Design Philosophy

This website embodies the **Ultrathink mindset**:

1. **Minimal Complexity**: Clean, focused design without unnecessary elements
2. **Maximum Impact**: Every element serves a purpose and creates visual hierarchy
3. **User-Centric**: Intuitive navigation and smooth interactions
4. **Performance-First**: Optimized animations and efficient CSS
5. **Future-Ready**: Built with modern web standards and best practices

## 🏗️ About Enhance Framework

Enhance is a modern web framework that:
- Uses **Web Components** for encapsulation
- Provides **Server-Side Rendering (SSR)**
- Includes a powerful **styling system**
- Embraces **progressive enhancement**
- Offers **file-based routing**

Learn more at https://enhance.dev

## 📄 License

Apache-2.0

## 🙏 Credits

- Framework: [Enhance.dev](https://enhance.dev)
- Hosting: [Firebase](https://firebase.google.com)
- Logo & Background: AQ1.co

---

**Built with ❤️ using the Enhance framework**
