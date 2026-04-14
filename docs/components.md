# Component Inventory

## Layout
### Navbar
- Fixed position, transparent → solid on scroll (100px threshold)
- Logo: "Wasif Karim" in display font, left-aligned
- Links: About, Projects, Experience, Contact — right-aligned
- Mobile: hamburger → fullscreen overlay, staggered link fade-in
- Animation: background transition 300ms ease

### Footer
- 3-column → stack on mobile
- Nav links, social icons (GitHub, LinkedIn), copyright
- Minimal, same dark bg

## UI Primitives
### Button
- Props: variant (primary|secondary|ghost), size (sm|md|lg), href?
- Primary: blue bg #4A6CF7, white text, scale(1.02) on hover
- Secondary: transparent, 1px blue border
- Ghost: no bg, blue text, underline on hover

### AnimatedText
- Props: text, tag (h1|h2|h3|p), delay?
- Splits into words, each fades up via GSAP ScrollTrigger
- Stagger: 0.05s, duration: 0.6s, ease: [0.22,1,0.36,1]

### ScrollReveal
- Props: children, direction (up|down|left|right), delay?
- Wraps children in GSAP fade+translate
- Respects prefers-reduced-motion, triggers once

### Section
- Props: className, id, children, eyebrow?, sectionNumber?
- Full-width with max-w-7xl centered content
- Eyebrow: small caps, gold, monospace, letter-spacing 4px

## Page Sections
### Hero — full viewport, word-by-word headline reveal
### About — 3 numbered items (01 Experience, 02 Education, 03 Innovation)
### Skills — horizontal scrolling tech cards
### Projects — 3 cards with hover mask reveal
### Experience — vertical timeline with connecting line
### Marquee — infinite scroll company logos (Airbnb, Hilton, OWU)
### Contact — form + email/social links + STEM OPT badge