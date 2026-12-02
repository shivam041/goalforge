# GoalForge

> Your AI-powered life operating system

GoalForge is a beautifully designed, modern goal-tracking and life management application built with SvelteKit. It features an intelligent AI system that helps you achieve your goals through autonomous monitoring, adaptive planning, and personalized recommendations.

## ✨ Features

### 🎨 Beautiful UI/UX
- **Glass morphism design** with smooth transitions and animations
- **Dark mode support** with system preference detection
- **Responsive layouts** optimized for desktop, tablet, and mobile
- **Micro-interactions** that make the app feel alive
- **Custom animations** including fade-in, slide-up, shimmer effects

### 📊 Dashboard
- **Life balance visualization** with interactive radar chart
- **Progress momentum indicators** showing your growth
- **Quick actions** for common tasks
- **AI recommendations** personalized to your journey
- **Activity feed** tracking recent events

### 🎯 Goal Management
- **Goal workspaces** with detailed progress tracking
- **Milestone tracking** with visual progress bars
- **Action items** with completion tracking
- **AI conversation history** for each goal
- **Integration connections** (Plaid, Strava, etc.)
- **Progress charts** showing historical data

### ⏱️ Timeline View
- **Visual timeline** showing past, present, and future
- **Interactive events** with filtering by category
- **Milestone markers** highlighting achievements
- **Relative time indicators** for better context

### 💡 AI Insights
- **Trend analysis** tracking your performance
- **Pattern detection** identifying what works
- **Goal predictions** with confidence scores
- **Category performance** breakdown
- **Personalized recommendations**

### 🎭 Design System Components
- Button (multiple variants and sizes)
- Card (glass, flat, elevated, gradient)
- Input (with validation and error states)
- Badge (multiple variants)
- Modal (responsive with animations)
- Progress Bar (animated with variants)
- Skeleton loaders
- Empty states
- Loading spinners

## 🚀 Getting Started

### Prerequisites
- Node.js 20+
- npm or pnpm

### Installation

\`\`\`bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
\`\`\`

## 🛠️ Tech Stack

- **Framework**: SvelteKit 2.x
- **Styling**: Tailwind CSS 4.x
- **Language**: TypeScript
- **Animations**: Custom CSS + Svelte transitions
- **Icons**: Heroicons (embedded SVG)

## 📁 Project Structure

\`\`\`
src/
├── lib/
│   └── components/
│       ├── ui/              # Reusable UI components
│       ├── GoalCard.svelte  # Goal display component
│       ├── Header.svelte    # App header
│       └── Navigation.svelte # Navigation component
├── routes/
│   ├── +layout.svelte       # Root layout
│   ├── +page.svelte         # Dashboard
│   ├── goals/
│   │   ├── +page.svelte     # Goals list
│   │   └── [id]/
│   │       └── +page.svelte # Goal workspace
│   ├── timeline/
│   │   └── +page.svelte     # Timeline view
│   └── insights/
│       └── +page.svelte     # AI insights
└── app.css                  # Global styles + Tailwind
\`\`\`

## 🎨 Design Philosophy

GoalForge follows these design principles:

1. **Clarity**: Information is presented clearly without overwhelming the user
2. **Delight**: Smooth animations and micro-interactions make the experience joyful
3. **Efficiency**: Quick actions and smart defaults reduce friction
4. **Beauty**: Glass morphism and gradients create a modern, premium feel
5. **Accessibility**: Keyboard navigation, focus states, and semantic HTML

## 🌙 Dark Mode

Dark mode is automatically applied based on system preferences and can be toggled. All components are designed to look great in both light and dark themes.

## 📱 Mobile Support

The app is fully responsive with:
- Touch-friendly interactions
- Bottom navigation on mobile
- Swipe gestures support (coming soon)
- Optimized layouts for small screens

## 🎯 Roadmap

- [ ] PWA support with offline functionality
- [ ] Real backend integration
- [ ] AI agent implementation
- [ ] Integration with external services (Plaid, Strava, etc.)
- [ ] User authentication
- [ ] Data persistence
- [ ] Push notifications
- [ ] Export/import functionality
- [ ] Goal templates
- [ ] Social features (goal sharing)

## 📄 License

MIT

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

Built with ❤️ using SvelteKit and Tailwind CSS
