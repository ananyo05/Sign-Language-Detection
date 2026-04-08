# Design Guidelines: Real-time Sign Language Detection System

## Design Approach
**Reference-Based + Tech Product Aesthetic**: Drawing from modern AI/ML product designs (Linear, Vercel, OpenAI interfaces) with dark theme, technical precision, and clean data visualization.

## Core Visual Identity

### Color Palette
- **Primary Background**: Deep dark navy/black (#0A0E27, #0F1419)
- **Card Backgrounds**: Slightly lighter dark (#1A1F2E, #1E293B)
- **Accent Gradient**: Blue to purple gradient (#3B82F6 → #8B5CF6)
- **Text Primary**: White/off-white (#FFFFFF, #F8FAFC)
- **Text Secondary**: Light gray (#94A3B8, #CBD5E1)
- **Success/Metric**: Bright cyan/blue (#06B6D4, #3B82F6)
- **Border/Dividers**: Subtle dark borders (#334155, #1E293B)

### Typography
- **Headings**: Large, bold, sans-serif with tight letter-spacing
  - Hero H1: 3xl-4xl font weight 700
  - Section H2: 2xl-3xl font weight 700
  - Card H3: xl-2xl font weight 600
- **Body**: Clean sans-serif, regular weight (400)
  - Primary: base-lg size
  - Secondary/descriptions: sm-base size
- **Metrics/Stats**: Extra bold (800) for large numbers, lighter for labels

### Layout System
**Spacing Primitives**: Use Tailwind units of 4, 6, 8, 12, 16, 20, 24 (p-4, m-8, gap-6, etc.)
- Section padding: py-16 to py-24 (desktop), py-12 (mobile)
- Card padding: p-6 to p-8
- Element gaps: gap-4 to gap-8
- Container max-width: max-w-7xl centered

## Component Specifications

### Navbar
- Fixed/sticky position at top
- Dark translucent background with backdrop blur
- Logo on left, navigation links center/right
- "Start Detection" CTA button with gradient background
- Height: h-16 to h-20, minimal padding

### Hero Section
- **Height**: 70-80vh with centered content
- **Layout**: Large heading + subheading + CTA buttons
- **Background**: Dark with subtle gradient overlay or grid pattern
- **Typography**: 
  - Main headline: text-5xl to text-6xl, font-bold
  - Subheading: text-lg to text-xl, text-gray-400
- **Buttons**: Primary gradient button + secondary outline button
- **Stats Row**: 4-column grid below hero showing key metrics (87% accuracy, <50ms, 500+ signs, 30fps)

### Feature Cards (Technology Section)
- **Grid**: 3 columns on desktop (grid-cols-1 md:grid-cols-3)
- **Card Style**: 
  - Dark background (bg-slate-800/50)
  - Rounded corners: rounded-xl to rounded-2xl
  - Padding: p-6 to p-8
  - Subtle border: border border-slate-700
  - Hover effect: subtle scale or glow (optional)
- **Content**: Icon/graphic at top, heading, description text
- **Icons**: Use large, colored icons (text-blue-500) or simple graphics

### Performance Metrics Section
- **Layout**: 2-column grid (left: Model Accuracy, right: System Performance)
- **Metric Cards**: 
  - Individual stat blocks within each column
  - Large bold numbers with gradient text or bright color
  - Small labels underneath
  - Progress bars or visual indicators where relevant

### System Requirements
- **Grid**: 2 columns (Minimum | Recommended)
- **Card Style**: Similar to feature cards but with bulleted lists
- **Typography**: Clear hierarchy with section headings and list items

### Live Detection Page
- **Layout**: Full-width with sidebar or split-screen
  - Left: Webcam feed in card with rounded corners
  - Right: Prediction display card showing real-time results
- **Webcam Card**:
  - Video element with rounded-2xl corners
  - Dark border and subtle shadow
  - Recording indicator when active
- **Prediction Display**:
  - Large card showing detected sign label
  - Confidence percentage with visual bar
  - Status indicator (pending = loading animation, ok = result)
  - Previous predictions list below

### Logs Page
- **Layout**: Table or card grid showing prediction history
- **Auto-refresh**: Visual indicator when fetching new data
- **Table Style**: Dark theme with alternating row backgrounds
  - Headers: bold, uppercase, small text
  - Cells: adequate padding (p-4), borders between rows
- **Filters**: Optional date range or label filters at top

### Loading States
- Subtle pulse animations for pending predictions
- Spinner or skeleton screens for data loading
- Smooth transitions between states

## Images
**Hero Background**: Abstract tech/AI visualization or geometric patterns (dark theme) - full-width background image with overlay
**Feature Icons**: Modern line icons or simple illustrations for YOLOv8, LSTM, Real-time Processing features
**Optional**: Webcam preview placeholder image for Live Detection page before camera activation

## Animation & Interactions
- Minimal, purposeful animations only
- Smooth transitions for page navigation (200-300ms)
- Subtle hover states on cards (slight brightness increase)
- Loading states with gentle pulse effect
- No distracting scroll animations

## Accessibility
- High contrast text on dark backgrounds
- Clear focus states on interactive elements
- Semantic HTML structure
- ARIA labels for webcam controls and prediction status