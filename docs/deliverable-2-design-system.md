# Deliverable 2: Design System and Prototype

## 1. Design Direction

The interface follows the final brief: calm, precise and trustworthy. Dot motifs suggest work gathering into connected systems; the dark hero establishes depth, while light surfaces provide reading comfort.

## 2. Colour Tokens

| Token | Value | Use |
|---|---:|---|
| Ink | `#0A1230` | Primary text and dark surfaces |
| Paper | `#F5F7FC` | Long-reading and page backgrounds |
| Action / orange | `#FF7A1A` | Primary actions |
| Flow / cyan | `#12C7E0` | Workflow highlights |
| Depth / violet | `#7C3AED` | Secondary emphasis and approval states |
| Success | Icon plus text | Never colour alone |
| Error | Icon plus text | Never colour alone |

Orange and cyan are not used for body text on light surfaces. Approval states use a visible "Needs approval" label and icon.

## 3. Typography

- Heading font: Sora
- Body font: Inter
- Indian scripts: Noto Sans family
- Display copy: maximum 75 characters per line
- Mobile heading: 36–48 px
- Desktop heading: 48–72 px
- Body: 16–20 px
- UI labels: 12–14 px

## 4. Spacing and Shape

- 8 px base spacing scale
- 1200 px content container
- 16 px card radius
- 8 px control radius
- 12–16 px input radius in the existing implementation
- 44 px minimum mobile touch target
- 16 px minimum form text size

## 5. Components

### Primary button

- Orange background
- Dark ink text
- Visible focus ring
- Arrow or action icon
- 150–300 ms interaction transition

### Cards

- White or near-white surface
- 1 px slate border
- 16 px radius
- Subtle elevation on hover
- No decorative 3D tilt

### Workflow

- Numbered steps
- Clear completion state
- Cyan for completed flow
- Violet for "Needs approval"
- Text plus icon for state

### Proof strip

Only process statements are used:

- You own your code
- NDA available on request
- Human approval controls
- Security designed throughout

## 6. Prototype Routes

- `/` — approved Home prototype
- `/ai` — AI Solutions prototype
- `/contact` — contact prototype
- `/case-studies` — demonstration-project labels
- `/testimonials` — intentionally withheld until written permission

## 7. Motion

- Hero load: 300–600 ms
- UI interactions: 150–300 ms
- Workflow SVG: optional continuous dash motion
- No smooth-scroll hijacking
- No custom cursor
- Reduced-motion mode disables animation

## 8. Responsive Behaviour

- Mobile-first 320 px baseline
- 360, 480, 640, 768, 1024, 1280, 1536 and 1920 px breakpoints
- Safe-area-compatible fixed surfaces
- Stacked service and workflow layouts
- 44 px touch targets
- Form inputs remain at 16 px or larger

## 9. Prototype Validation

The Vite production build completes successfully.

The prototype contains no verified testimonial or fabricated numeric performance claim. Client and project references remain demonstration-only until written approval and measured evidence are available.
