# College Society Management System

A premium SaaS frontend application built with React + Vite + TypeScript, featuring a modern design system with glassmorphism effects, dark mode, and smooth animations.

## Features

- 🎨 **Modern Design System**: Glassmorphism cards, neon accents, and smooth gradients
- 🌓 **Theme System**: Light/Dark mode with animated toggle and localStorage persistence
- 📱 **Fully Responsive**: Mobile-first design with collapsible sidebar and bottom navigation
- ✨ **Smooth Animations**: Framer Motion powered animations throughout
- 📊 **Data Visualization**: Recharts integration for charts and graphs
- 🎯 **3D Effects**: Tilt effects on society cards using CSS perspective
- 🤖 **AI Assistant**: Interactive chatbot with floating button

## Tech Stack

- **React 18** - UI library
- **Vite** - Build tool
- **TypeScript** - Type safety
- **Tailwind CSS 3.4+** - Styling
- **Framer Motion** - Animations
- **React Router v6.4+** - Routing
- **Recharts** - Charts
- **Lucide React** - Icons
- **Context API** - State management

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

### Build

```bash
npm run build
```

### Preview

```bash
npm run preview
```

## Project Structure

```
src/
├── components/       # Reusable components
│   ├── EventCard/
│   ├── GlassCard/
│   ├── Layout/
│   ├── Navbar/
│   ├── Sidebar/
│   ├── SocietyCard/
│   ├── StatCard/
│   └── ThemeToggle/
├── context/          # Context providers
│   └── ThemeContext.tsx
├── pages/           # Page components
│   ├── AI/
│   ├── Dashboard/
│   ├── Events/
│   └── Societies/
├── routes/          # Route configuration
│   └── AppRoutes.tsx
├── App.tsx          # Main app component
├── main.tsx         # Entry point
└── index.css        # Global styles
```

## Design System

- **Spacing**: 8px grid system
- **Border Radius**: `rounded-3xl` (1.5rem) everywhere
- **Colors**: 
  - Neon Cyan: `#00f5ff`
  - Neon Purple: `#a855f7`
- **Font**: Inter (via Google Fonts)
- **Shadows**: Soft shadows with glow effects on hover

## Features Breakdown

### Dashboard
- Animated stat cards with count-up effect
- Line chart for activity overview
- Doughnut chart for society categories
- Recent activity feed
- Upcoming events list

### Societies
- Grid layout with 3D tilt hover effects
- Society cards with member count and location
- Category badges

### Events
- Event cards with animated capacity bars
- Status badges with pulse animation for ongoing events
- Registration tracking

### AI Assistant
- Glassmorphism recommendation card
- Floating chatbot button with bounce animation
- Chat interface modal
- Sparkle animations

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT
