# Concept Generation Guide

How to analyze blog content and generate visual concept options.

---

## The Process

```
Blog Content
    ↓
Analysis (core message, visual concepts, tone)
    ↓
3 Concept Options (concrete scenes)
    ↓
User Picks One
    ↓
Final JSON Prompt
```

---

## Step 1: Blog Analysis

### Extract These Elements

| Element | Question to Ask | Example |
|---------|-----------------|---------|
| **Core Message** | What is this blog fundamentally saying? | "30% of SaaS apps are invisible to IdP" |
| **Visual Concepts** | What concrete things are mentioned? | Browser tabs, spreadsheets, IdP, apps, pricing |
| **Emotional Tone** | How should the reader feel? | Frustrated → validated → empowered |
| **Key Contrast** | Is there a before/after or problem/solution? | Ideal diagram vs. messy reality |

### Analysis Template

```
**Core Message**: [One sentence summary]

**Key Visual Concepts**:
- [Concrete thing 1]
- [Concrete thing 2]
- [Concrete thing 3]

**Emotional Tone**: [2-3 adjectives]

**Key Contrast** (if any): [X vs Y]
```

---

## Step 2: Generate 3 Concept Options

### What Makes a GOOD Concept

| Quality | Description |
|---------|-------------|
| **Concrete** | Describes a specific scene, not an abstract idea |
| **Visual** | Can be clearly pictured - real objects, real actions |
| **Human** | Includes an IT admin character doing something |
| **Focused** | One clear message, not everything from the blog |
| **Specific** | Lists actual elements that will appear |

### What Makes a BAD Concept

| Problem | Example |
|---------|---------|
| **Vague** | "Shows the chaos of IT management" |
| **Abstract** | "Represents the complexity of modern systems" |
| **No humans** | Just icons and shapes floating |
| **Too busy** | Tries to show every point from the blog |
| **Metaphor soup** | Mixes incompatible metaphors |

### Good vs Bad Examples

**BAD**: "An illustration showing the concept of SaaS visibility gaps and the challenges IT admins face with shadow IT and compliance."

**GOOD**: "An IT admin viewing a large circular radar display. 70% of the circle is lit showing connected app icons with checkmarks. 30% is in shadow containing a ghost user icon (orphaned account), an AI icon with warning symbol (shadow AI), and a dollar sign with leak (budget waste). The admin points at the shadow section with concern."

---

## The 3-Option Format

Each option should include:

### Option Title
A short, memorable name for the concept (e.g., "The Blind Spot Dashboard")

### Description
2-3 sentences describing the scene. What's happening? Who's in it? What's the visual story?

### Key Elements
Bullet list of specific things in the image:
- Characters and their poses/actions
- Objects and UI elements
- Visual indicators (checkmarks, warnings, etc.)
- Color implications (what's highlighted, what's muted)

### Mood
2-3 adjectives describing the emotional quality

---

## Example: Full Analysis → 3 Options

### Blog Excerpt
> "Your IT environment is not the clean, perfect diagram sold to your SOC 2 Auditor. It's a sprawling, messy, imperfect reality... It's the 20 browser tabs open 24/7. It's the master CSV of users you know is out of date. It's the 30% of your stack that your Identity Provider ignores."

### Analysis

**Core Message**: The gap between idealized IT diagrams and messy reality - IT admins deal with inherited chaos that tools ignore.

**Key Visual Concepts**:
- Clean diagram (the lie shown to auditors)
- 20 browser tabs
- Outdated CSV spreadsheet
- 30% of apps invisible to IdP

**Emotional Tone**: Empathetic, validating, honest

**Key Contrast**: Clean auditor diagram vs. messy working reality

### 3 Options Generated

**Option A: "The Two Worlds"**

A split-scene illustration. Left side: a pristine, sterile architecture diagram being presented - perfect boxes, clean lines, everything connected beautifully. Right side: the same IT admin's actual desk reality - surrounded by floating browser tabs, sticky notes, a glowing spreadsheet with question marks, apps fading into invisibility. The admin sits in the middle, straddling both worlds.

Key elements:
- Two distinct panels (clean vs. messy)
- IT admin character bridging both sides
- Left: neat IdP diagram with checkmarks
- Right: browser tabs, messy spreadsheet, faded app icons

Mood: Honest, validating, slightly uncomfortable

---

**Option B: "Living in the Gaps"**

An IT admin has built a workspace inside a crack in a giant pristine corporate diagram. The diagram towers around them like architecture. But in the crack where they sit, it's real: messy sticky notes, laptop with browser tabs, worn CSV printout, small ignored apps floating nearby. The admin looks comfortable - this is where real work happens.

Key elements:
- Large clean diagram as background architecture
- Visible "gap" or crack in the structure
- IT admin settled into the gap, working
- Messy but functional workspace inside the gap

Mood: Empathetic, warm, "we see you"

---

**Option C: "Two Documents"**

Two documents side by side. Left: A clean architecture diagram - perfect boxes labeled IdP, SSO, Apps, all connected with neat lines. Right: The actual working document - a messy spreadsheet with multiple tabs, cells highlighted in red/yellow showing problems, "Last updated: Mar 2023" visible. Browser tabs crammed above. The contrast is stark and immediate.

Key elements:
- Two framed documents, equal size
- Left: minimal IdP architecture diagram
- Right: messy spreadsheet with browser tabs above
- Visible date stamp showing outdated data
- Warning colors on problem cells

Mood: Honest, direct, validating

---

## Concept Selection Guidelines

When presenting options to the user:

1. **Vary the approaches** - Don't give three versions of the same idea
2. **Vary the complexity** - One simpler, one more detailed
3. **Vary the focus** - Different aspects of the blog
4. **All must be concrete** - No vague options
5. **All must include humans** - IT admin character in each

---

## Common Stitchflow Themes → Visual Approaches

| Blog Theme | Visual Approach |
|------------|-----------------|
| Visibility gaps | Visible vs. hidden/shadow areas |
| Before/After | Side-by-side panels |
| Cost/Pricing | Price tags, barriers, access imagery |
| IdP limitations | Partial view, blind spots, incomplete coverage |
| Manual vs. automated | Contrast of effort/ease |
| Inherited chaos | Messy desk, tangled systems, history |
| Solution/relief | Walking toward, breakthrough, arrival |

---

## Final Checklist Before Presenting Options

- [ ] Each option has a clear title
- [ ] Each option describes a concrete scene
- [ ] Each option includes human character(s)
- [ ] Each option lists specific elements
- [ ] Each option has mood descriptors
- [ ] Options are sufficiently different from each other
- [ ] No option is vague or abstract
- [ ] All options relate to the blog's core message

---

*Use this guide to generate consistent, high-quality concept options.*
