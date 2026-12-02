# GoalForge Design System

## Overview

GoalForge features a modern, beautiful design system built with Tailwind CSS that creates an engaging, alive user experience. The design philosophy emphasizes clarity, delight, efficiency, beauty, and accessibility.

## Color Palette

### Brand Colors

#### Primary (Sky Blue)
- Used for primary actions, highlights, and navigation
- Ranges from 50 (lightest) to 950 (darkest)
- Main: `primary-600` (#0284c7)

#### Accent (Purple/Magenta)
- Used for special highlights and creative elements
- Main: `accent-600` (#c026d3)

### Semantic Colors

#### Success (Green)
- Positive actions, completed goals, on-track progress
- Main: `success-600` (#16a34a)

#### Warning (Amber)
- Caution states, at-risk goals, attention needed
- Main: `warning-600` (#d97706)

#### Danger (Red)
- Errors, critical issues, overdue items
- Main: `danger-600` (#dc2626)

## Typography

### Font Families
- **Sans**: Inter (with fallbacks)
- **Display**: Cal Sans (with Inter fallback)

### Font Sizes
- Text sizes range from `text-xs` (12px) to `text-5xl` (48px)
- Body text: `text-base` (16px)
- Headings: `text-2xl` to `text-5xl`

## Components

### Buttons

**Variants:**
- `primary`: Gradient background with primary colors
- `secondary`: Muted gray background
- `ghost`: Transparent with hover effects
- `danger`: Red background for destructive actions
- `success`: Green background for positive actions

**Sizes:**
- `sm`: Small (px-3 py-1.5)
- `md`: Medium (px-4 py-2.5) [default]
- `lg`: Large (px-6 py-3)

**Features:**
- Loading states with spinner
- Disabled states
- Hover animations (scale-up)
- Ripple effects on click

### Cards

**Variants:**
- `glass`: Glass morphism effect with backdrop blur
- `flat`: Solid background with border
- `elevated`: Solid background with shadow
- `gradient`: Full gradient background

**Features:**
- Hover effects (scale, shadow)
- Smooth transitions
- Rounded corners (rounded-2xl)
- Padding system

### Inputs

**Features:**
- Glass morphism styling
- Label support
- Error states with messages
- Required field indicators
- Focus ring animations
- Placeholder styling

### Badges

**Variants:**
- `primary`, `secondary`, `success`, `warning`, `danger`

**Sizes:**
- `sm`, `md`, `lg`

**Features:**
- Dot indicator option
- Rounded pill shape
- Color-coded backgrounds

### Modals

**Sizes:**
- `sm` (max-w-md)
- `md` (max-w-lg) [default]
- `lg` (max-w-2xl)
- `xl` (max-w-4xl)

**Features:**
- Backdrop blur overlay
- Smooth fade/scale animations
- Close on backdrop click
- Close on Escape key
- Optional title header

### Progress Bars

**Variants:**
- `primary`, `success`, `warning`, `danger`

**Sizes:**
- `sm` (h-2)
- `md` (h-3) [default]
- `lg` (h-4)

**Features:**
- Animated fill
- Optional label
- Shimmer effect
- Smooth transitions

## Design Patterns

### Glass Morphism

Glass morphism creates depth and hierarchy through:
- Semi-transparent backgrounds
- Backdrop blur effects
- Subtle borders

**Classes:**
- `.glass`: Standard glass effect (70% opacity)
- `.glass-strong`: Stronger glass effect (90% opacity)

### Gradients

#### Solid Gradients
- `.gradient-primary`: Blue gradient
- `.gradient-accent`: Purple gradient
- `.gradient-success`: Green gradient

#### Animated Gradients
- `.gradient-animated`: Moving gradient effect

#### Text Gradients
- `.text-gradient`: Gradient text effect

### Animations

**Entrances:**
- `animate-fade-in`: Fade in
- `animate-slide-up`: Slide up with fade
- `animate-slide-down`: Slide down with fade
- `animate-scale-in`: Scale in with fade

**Continuous:**
- `animate-pulse`: Pulsing effect
- `animate-pulse-slow`: Slower pulse
- `animate-spin`: Spinning effect
- `animate-shimmer`: Shimmer effect
- `animate-float`: Floating effect

### Shadows

**Hierarchy:**
- `shadow-lg`: Large shadow for cards
- `shadow-xl`: Extra large for elevation
- `shadow-2xl`: Maximum elevation

**Colored Shadows:**
- `shadow-primary-500/30`: Tinted primary shadow
- `shadow-success-500/30`: Tinted success shadow

## Dark Mode

All components support dark mode through:
- `dark:` prefixed classes
- Automatic color adjustments
- System preference detection

**Key Dark Mode Colors:**
- Background: `dark:bg-gray-900`
- Cards: `dark:bg-gray-800`
- Text: `dark:text-gray-100`
- Borders: `dark:border-gray-700`

## Responsive Design

### Breakpoints
- `sm`: 640px
- `md`: 768px
- `lg`: 1024px
- `xl`: 1280px
- `2xl`: 1536px

### Mobile Optimizations
- Bottom navigation on mobile
- Touch-friendly hit targets (min 44x44px)
- Responsive grid layouts
- Collapsible sections
- Swipe gestures (coming soon)

## Accessibility

### Focus States
All interactive elements have visible focus rings:
- `.focus-ring`: Standard focus ring utility
- 2px ring with offset
- Primary color

### Keyboard Navigation
- All interactive elements are keyboard accessible
- Tab order follows visual hierarchy
- Escape key closes modals
- Enter/Space activates buttons

### ARIA Labels
- Buttons have appropriate labels
- Modals have role="dialog"
- Loading states communicated
- Error messages associated with inputs

### Color Contrast
- All text meets WCAG AA standards
- Minimum 4.5:1 for normal text
- 3:1 for large text
- Enhanced in high contrast mode

## Micro-interactions

### Hover Effects
- Scale transformations (1.02-1.05x)
- Shadow enhancements
- Color transitions
- Opacity changes

### Click Effects
- Ripple animations on buttons
- Scale-down on active state
- Smooth state transitions

### Loading States
- Skeleton loaders for content
- Spinners for actions
- Progress indicators
- Animated placeholders

## Usage Guidelines

### Do's
✅ Use glass morphism for primary surfaces
✅ Apply gradients to highlight important elements
✅ Use animations to guide user attention
✅ Maintain consistent spacing (4px grid)
✅ Layer with shadows for depth
✅ Use semantic colors for status

### Don'ts
❌ Don't mix too many visual effects
❌ Don't use animations excessively
❌ Don't ignore dark mode support
❌ Don't neglect accessibility
❌ Don't use colors without contrast check
❌ Don't create custom breakpoints

## Component Composition

Components are designed to be composable:

\`\`\`svelte
<Card variant="glass" hoverable={true}>
  <div class="space-y-4">
    <Badge variant="success">Active</Badge>
    <ProgressBar value={75} variant="primary" />
    <Button variant="primary" size="lg">
      Continue
    </Button>
  </div>
</Card>
\`\`\`

## Future Enhancements

- More animation presets
- Additional component variants
- Advanced motion patterns
- 3D transforms
- Particle effects
- Sound effects (optional)
