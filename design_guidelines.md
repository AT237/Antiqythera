# Design Guidelines: Antikythera Mechanism Visualizer

## Design Approach

**Selected Approach:** Custom Historical Scientific Visualization

This specialized application combines scientific accuracy with ancient Greek aesthetics. The design draws inspiration from archaeological interfaces (British Museum digital collections, Smithsonian 3D models) while maintaining the precision of astronomical calculators. The antique appearance is paramount—every element should evoke the weathered bronze mechanism from 2,000 years ago.

## Core Design Elements

### A. Color Palette

**Antique Bronze Theme:**

**Light Mode:**
- Primary Background: 45 15% 92% (warm aged parchment)
- Surface: 35 20% 88% (lighter aged paper)
- Bronze Base: 30 40% 35% (oxidized bronze)
- Bronze Accent: 25 50% 45% (weathered copper)
- Verdigris: 165 30% 45% (green patina)
- Text Primary: 25 15% 20% (dark bronze)
- Text Secondary: 30 12% 40% (medium bronze)

**Dark Mode:**
- Primary Background: 25 20% 12% (deep bronze shadow)
- Surface: 30 18% 18% (bronze metal)
- Bronze Highlight: 35 45% 55% (polished bronze)
- Verdigris Bright: 165 40% 55% (bright patina)
- Text Primary: 40 25% 85% (aged gold)
- Text Secondary: 35 20% 70% (warm cream)

### B. Typography

**Font Stack:**
- Primary: 'Cinzel' (Google Fonts) - classical serif for headings and labels
- Secondary: 'EB Garamond' (Google Fonts) - elegant serif for body text
- Monospace: 'Courier Prime' (Google Fonts) - for date input and numerical displays

**Scale:**
- Headings: text-2xl to text-4xl, font-semibold
- Dial Labels: text-sm to text-base, font-medium, tracking-wide
- Body Text: text-base, leading-relaxed
- Numbers/Data: text-lg, font-mono, tabular-nums

### C. Layout System

**Spacing Primitives:** 
Use Tailwind units of 2, 4, 6, 8, 12, 16, 20 for consistent rhythm

**Grid Structure:**
- Container: max-w-7xl mx-auto
- Two-column layout (desktop): 1/3 (date input) + 2/3 (visualizations)
- Mobile: Stack vertically with date input at top
- Dial spacing: space-y-8 to space-y-12 between front/back visualizations

### D. Component Library

**Date Input Panel (Left Column):**
- Weathered parchment-style card with subtle bronze border
- Calendar picker with classical Greek month names option
- Large, clear date display with Roman numerals option
- "Calculate Position" button styled as bronze medallion
- Historical context tooltip showing astronomical events for selected date

**Front Dial Visualization:**
- Concentric circles representing zodiac (inner) and Egyptian calendar (outer)
- Aged bronze texture background with subtle weathering patterns
- Golden sun pointer with radiating rays
- Silver moon pointer showing phase (crescent visual)
- Five planet pointers in different bronze/copper tones
- Zodiac symbols rendered as archaeological etchings
- Layered shadow effects for depth (multiple box-shadows)

**Back Dial Visualization:**
- Upper: 5-turn Metonic spiral with month markers
- Lower: 4-turn Saros eclipse prediction spiral
- Spiral paths rendered as carved grooves in bronze
- Pointer followers that travel along spiral tracks
- Greek inscriptions around dial perimeter
- Eclipse glyph indicators with tooltip explanations

**Shared Dial Features:**
- Circular dial containers: aspect-square, rounded-full
- Weathered bronze gradient backgrounds
- Embossed/engraved text effects using multiple text-shadows
- Subtle radial gradients from center
- Border treatments: multi-layer borders simulating bronze rings
- Verdigris (green patina) accents in corners and aged areas

**Typography Elements:**
- Section headers with classical Greek key pattern borders
- Tooltip system for astronomical explanations (dark bronze backgrounds)
- Legend/key showing pointer meanings with small icons
- Date range indicator showing mechanism's accurate range (200 BCE - 400 CE)

### E. Visual Effects & Textures

**Bronze Weathering:**
- Multiple overlapping box-shadows for depth: bronze base, verdigris highlights, dark shadows
- Background gradients simulating oxidation patterns
- Subtle noise texture overlays (via CSS or SVG filters)
- Edge highlights suggesting worn metal

**Dial Details:**
- Engraved lines: thin borders with inset shadows
- Raised pointers: elevated with light/dark edge shadows
- Rotating elements: smooth CSS transforms (no animation, instant positioning)
- Scale markers: small tick marks with varying lengths

**Interactive States:**
- Button hover: subtle bronze shine effect
- Active elements: deeper shadows (pressed metal)
- Focus states: golden glow outline
- Disabled states: heavily oxidized appearance

## Images

No photographic images needed. All visual elements are rendered as styled components to maintain the antique mechanical aesthetic. SVG patterns may be used for:
- Greek key borders
- Zodiac constellation symbols
- Verdigris texture patterns
- Bronze grain overlays

## Special Considerations

**Astronomical Accuracy:**
- Display calculation method indicator (modern approximation vs historical accuracy)
- Show margin of error for historical dates
- Provide astronomical event markers (equinoxes, solstices, eclipses)

**Educational Layer:**
- Collapsible info panels explaining each dial's function
- Historical context about the mechanism's discovery
- Links to academic resources (Nature papers, museum collections)

**Responsive Behavior:**
- Desktop: Side-by-side layout with generous spacing
- Tablet: Maintain two columns with narrower input panel
- Mobile: Stack vertically, date input compact at top, full-width dials below
- Dials remain circular (aspect-square) at all breakpoints
- Minimum dial size: 280px diameter on mobile

**Accessibility:**
- High contrast between bronze tones and text
- Focus indicators visible on weathered backgrounds
- ARIA labels for all astronomical pointers
- Keyboard navigation through dial elements
- Screen reader descriptions of calculated positions

This design balances historical authenticity with modern web usability, creating an immersive experience that honors the extraordinary ancient technology while making it accessible to contemporary audiences.