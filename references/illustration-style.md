# Stitchflow Illustration Style

Technical specifications for the Editorial Illustration style (the only validated style).

---

## Style Overview

**Name**: Modern Editorial Illustration

**Reference**: Google Workspace, Slack, Asana, Intercom blog illustrations

**Character**: Clean, warm, professional, human-centered

**Use case**: In-article images for Stitchflow blog posts

---

## Technical Specifications

### Line Work

| Property | Specification |
|----------|---------------|
| Color | `#2d201d` (beige-950) - warm brown |
| Weight | Medium, consistent stroke throughout |
| Quality | Clean vector lines |
| NEVER use | Pure black `#000000` |

### Fills

| Property | Specification |
|----------|---------------|
| Approach | Flat fills inside shapes and characters |
| Texture | None |
| Gradients | None |
| Shading | Minimal flat shading only |

### Background

| Property | Specification |
|----------|---------------|
| Color | `#f7f5f2` (beige-50) |
| Style | Solid, no texture |
| NEVER use | Pure white, cold gray, or textured backgrounds |

### Frames

| Property | Specification |
|----------|---------------|
| Shape | Rounded rectangles |
| Border | Thin stroke using `#ccbaa5` (beige-300) |
| Shadows | None on frames |

---

## Human Characters

### Required
Human characters MUST be included in illustrations. They add warmth and narrative.

### Character Style

| Feature | Specification |
|---------|---------------|
| Proportions | Simplified but natural, not exaggerated |
| Faces | Minimal detail - dots for eyes, simple expressions |
| Poses | Natural, professional, engaged with the scene |
| Clothing | Flat fills using brand colors |

### Clothing Colors

| Item | Recommended Colors |
|------|-------------------|
| Shirts | blue-500 `#72a5cf`, emerald-500 `#618d57`, rose-500 `#d66b99` |
| Pants | gray-700 `#7b7481`, beige-700 `#805d4e` |
| Accents | Brand colors as needed |

### Character Roles

- IT admins are the HEROES
- Show them in control, investigating, solving
- Never show robots replacing humans
- Expressions: curious, concerned, confident, relieved (match the content tone)

---

## Composition

### Layout Types

| Type | Use For |
|------|---------|
| Side-by-side panels | Comparisons, before/after, contrasts |
| Single scene | One concept, one moment |
| Multi-panel | Multiple related concepts (2-3 panels max) |

### Spacing

| Property | Specification |
|----------|---------------|
| Density | Balanced - not cramped, not empty |
| Whitespace | Generous around and between elements |
| Margins | Comfortable padding inside frames |

### Visual Flow

- Left-to-right narrative flow for comparisons
- Clear focal point in single scenes
- Consistent character appearance across multi-panel layouts

---

## Color Application

### Accent Colors

Use semantic colors purposefully:

| Color | Hex | Meaning |
|-------|-----|---------|
| emerald-500 | `#618d57` | Success, working, connected, positive |
| red-orange-500 | `#eb6548` | Error, broken, problem, warning |
| blue-500 | `#72a5cf` | Data, IdP, trust, information |
| rose-500 | `#d66b99` | Cost, warning, gap |
| yellow-500 | `#f07e10` | Attention, highlight, important |
| violet-500 | `#9d88cc` | Special, accent, differentiation |

### Rules

1. Maximum 3 accent colors per illustration
2. Use colors consistently with their semantic meaning
3. Gray-400 `#aca8b2` for neutral/shadow areas
4. Never use colors outside the Stitchflow palette

---

## Common Elements

### UI Elements

| Element | Style |
|---------|-------|
| Screens/monitors | Rounded rectangles, thin border |
| Browser windows | Tab bar at top, simple frame |
| Spreadsheets | Grid lines, column headers |
| App icons | Rounded squares, simple symbols |
| Documents | Rectangles with minimal detail lines |

### Icons & Symbols

| Concept | Visual |
|---------|--------|
| IdP/Identity | Shield icon, user badge |
| Apps/SaaS | Rounded square with simple icon |
| Users | Simple avatar (circle head, shoulders) |
| Success | Checkmark |
| Error | X mark or warning triangle |
| Cost/Money | Dollar sign (be careful with arrows - see below) |
| Data | Document icon, data grid |

### Important: Dollar/Cost Icons

- **Money draining/wasting**: Dollar with leak, crack, or warning - NOT downward arrow
- **Downward arrow** reads as "decreasing costs" which is POSITIVE
- **Upward arrow** reads as "increasing costs" which is NEGATIVE
- Be intentional about the meaning

---

## What to Avoid

### Never Include

- Pure black lines (`#000000`)
- Drop shadows on frames or elements
- Gradients or complex shading
- Textures or patterns
- Cold colors (pure white, cold gray, cold blue)
- Robots replacing humans
- Overly playful or cartoonish styling
- Harsh contrast
- Cluttered, busy compositions
- Abstract shapes without clear meaning
- Colors outside the Stitchflow palette

### Common Mistakes

| Mistake | Correct Approach |
|---------|------------------|
| Vague concepts | Be concrete and specific |
| No humans | Always include human characters |
| Robot imagery | Show humans in control of automation |
| Too many elements | Focus on one clear message |
| Generic icons | Use recognizable, specific visuals |
| Misleading symbols | Check semantic meaning of icons |

---

## Quick Reference

```
Background:     #f7f5f2 (beige-50)
Lines:          #2d201d (beige-950)
Frames:         #ccbaa5 (beige-300)
Success:        #618d57 (emerald-500)
Error:          #eb6548 (red-orange-500)
Info/Data:      #72a5cf (blue-500)
Warning/Cost:   #d66b99 (rose-500)
Attention:      #f07e10 (yellow-500)
Neutral/Shadow: #aca8b2 (gray-400)
```

---

*Use these specifications for all Editorial Illustration prompts.*
