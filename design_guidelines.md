# SmartConnect Design Guidelines

## Design Approach
**Hybrid:** Government Trust + Modern Web Standards  
Inspired by DigitalIndia/India.gov.in (credibility), Stripe (clean UI), Notion (cards), Linear (typography/spacing)

**Principles:** Trust through clarity | Accessibility first | Progressive enhancement | Cultural appropriateness

---

## Typography

**Fonts:** Inter (primary), Poppins (headers) - both Google Fonts

**Hierarchy:**
- Hero: `text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight`
- Section: `text-3xl md:text-4xl lg:text-5xl font-bold`
- Subsection: `text-2xl md:text-3xl font-semibold`
- Card titles: `text-xl md:text-2xl font-semibold`
- Body: `text-base md:text-lg leading-relaxed`
- Labels: `text-sm font-medium`
- Captions: `text-xs md:text-sm text-muted`

---

## Layout & Spacing

**Spacing Units:** 2, 4, 6, 8, 12, 16, 20, 24

**Containers:**
- Max width: `max-w-7xl`
- Section padding: `py-16 md:py-20 lg:py-24`
- Horizontal: `px-4 md:px-6 lg:px-8`
- Component gaps: `gap-6 md:gap-8` (grids), `gap-4` (tight)

**Grids:**
- Features: `grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6`
- Two-column: `grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12`
- Stats: `grid-cols-2 md:grid-cols-4 gap-4`

---

## Components

### Hero Section
- Layout: Two-column desktop (60/40), single mobile
- Height: `min-h-[600px] md:min-h-[700px]`
- Background: Subtle blue-to-teal gradient
- Content card: `backdrop-blur-xl bg-white/90 dark:bg-slate-900/90 shadow-2xl`
- Elements: Eyebrow badge → Headline (gradient text) → Subheadline → Primary+Secondary CTAs → Trust indicators
- Image: Right side, diverse citizens using digital services

### Cards
- Base: `rounded-xl p-6 md:p-8 shadow-md hover:shadow-xl`
- Border accent: `border-t-4` with gradient color
- Hover: `hover:-translate-y-1 transition-all duration-300`
- Structure: Icon (gradient circle bg) → Heading → Description → Optional CTA
- Variations: Tutorial (image top), Scheme (badge), Story (photo + quote)

### Buttons
**Primary:**
- `px-8 py-4 text-lg rounded-full shadow-lg hover:shadow-xl`
- Gradient bg (blue-to-teal), white text, `font-semibold`
- Hover: `hover:scale-105 transition-transform`

**Secondary:**
- Gradient border, transparent bg, fills on hover

**On Images:**
- `backdrop-blur-md bg-white/20 dark:bg-slate-900/30 border border-white/30`

### Navigation
**Desktop:**
- `sticky top-0 z-50 backdrop-blur-xl bg-white/95 dark:bg-slate-900/95 shadow-sm`
- Active link: Gradient `border-b-2` with slide animation

**Mobile:**
- Hamburger → slide-in sidebar from right
- Large touch targets: `py-4`

### Info Panels/Alerts
- Full-width `py-4 px-6`
- Icon (left) + Headline + Text + Optional CTA (right)
- Types: Alert (amber/orange), Success (green), Info (blue)
- Animation: Slide-down on load

### Footer
- 4-column desktop → single mobile
- Dark bg, newsletter signup, social icons with glow
- Accessibility statement in bottom bar

---

## Gradients

**Palette:**
- Primary: `from-blue-600 via-blue-500 to-teal-500`
- Success: `from-green-500 to-emerald-600`
- Alert: `from-amber-500 to-orange-600`
- Accent: `from-indigo-600 to-purple-600`

**Usage:** Hero overlays (low opacity) | CTA buttons | Card borders | Text highlights (`bg-clip-text`) | Icon backgrounds

---

## Shadows
- Default: `shadow-md`
- Hover: `shadow-xl shadow-blue-500/10`
- Elevated: `shadow-2xl`
- Floating: `shadow-lg shadow-blue-500/20`

---

## Animations

**Principles:** Subtle, purposeful | 200-300ms micro, 400-600ms transitions | `ease-in-out` default

**Implementations:**
- **Page load:** Hero stagger (headline → subheadline → CTAs), cards fade-up on scroll
- **Hover:** Cards lift (`translateY(-4px)`), buttons scale (`scale-105`), links underline slide
- **Sections:** Fade-up via Intersection Observer (`opacity: 0→1`, `translateY(20px)→0`)
- **Forms:** Focus border + shadow, success checkmark animation
- **Always include:** `prefers-reduced-motion` query

---

## Icons (Lucide React)

**Stroke:** 1.5-2 width  
**Placements:** Cards (top, gradient circle) | Nav (size-5) | Alerts (left, size-6) | Buttons (before text) | Forms (inside left) | Stats (size-12)

**Key icons:**
- Home: Globe, Users, Zap, Shield
- Digital Literacy: BookOpen, Monitor, Smartphone
- Finance: CreditCard, Lock, AlertTriangle
- Jobs: Briefcase, GraduationCap, TrendingUp
- Schemes: FileText, CheckSquare, Gift
- Stories: Star, Heart, Award
- Contact: Mail, Phone, MapPin, UserPlus

---

## Images

**Hero (Required):**
- Desktop: Right 40%, mobile: full-width background
- Content: Diverse Indian citizens with devices (elderly/UPI, farmer/schemes, women/classes, family/video)
- Treatment: Overlay gradient, rounded corners desktop

**Other:**
- Digital Literacy: Tutorial screenshots
- Stories: User photos (authentic/representative)
- Jobs: Category icons/illustrations
- Format: WebP, lazy load, authentic/cultural imagery

---

## Accessibility & Trust

- WCAG AA contrast minimum
- Focus: Thick gradient border
- All images: alt text
- Icon buttons: ARIA labels
- Clear form errors
- "Digital India"/"Government Verified" badges
- Security indicators (padlock, SSL) on sensitive forms

---

## Mobile Optimization

- Touch targets: 44×44px minimum
- Simplified nav: Collapsible with large tap areas
- Cards: Single column stack
- Text: 16px minimum base
- Reduced animation complexity
- Fixed bottom CTA bar on key pages

---

**Quick Reference - Most Common Patterns:**

```jsx
// Hero Section
<section className="min-h-[600px] md:min-h-[700px] bg-gradient-to-br from-blue-600 via-blue-500 to-teal-500">
  <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-16 md:py-20">
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
      <div className="backdrop-blur-xl bg-white/90 rounded-2xl p-8 shadow-2xl">
        {/* Content */}
      </div>
      <div>{/* Image */}</div>
    </div>
  </div>
</section>

// Feature Card
<div className="rounded-xl p-6 md:p-8 shadow-md hover:shadow-xl border-t-4 border-blue-500 hover:-translate-y-1 transition-all duration-300">
  <div className="size-12 bg-gradient-to-br from-blue-500 to-teal-500 rounded-full flex items-center justify-center mb-4">
    <Icon className="size-6 text-white" />
  </div>
  <h3 className="text-xl font-semibold mb-2">Title</h3>
  <p className="text-sm text-muted">Description</p>
</div>

// Primary Button
<button className="px-8 py-4 text-lg font-semibold rounded-full bg-gradient-to-r from-blue-600 to-teal-500 text-white shadow-lg hover:shadow-xl hover:scale-105 transition-transform">
  Action
</button>
```