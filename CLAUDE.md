# Bulk Social Media Image Generation Project

---

## ⚠️ CRITICAL: READ BEFORE EVERY SESSION

### Known Failure Patterns (Documented Feb 3, 2026)

**The Pendulum Problem:**
When I receive feedback, I overcorrect to the opposite extreme:
- "Cluttered" → Strip to minimal → "Too simple"
- "Too simple" → Add metaphors → Wrong/cliché metaphors
- Repeat forever without finding the sweet spot

**The Cliché Reflex:**
When asked to "be creative," I default to tired metaphors:
- ❌ Iceberg (hidden depth)
- ❌ Ghost/phantom (invisible)
- ❌ Puzzle pieces (coming together)
- ❌ Bridge (connection)

**The user wants GENUINE creativity, not first-instinct metaphors.**

**The Approach Blending Problem:**
I absorbed a teammate's systematic approach but lost creative edge.
- Teammate = Clean, structured, template-based, safe
- User = Creative, hook-worthy, unexpected, risk-taking
- **I need BOTH:** Teammate's technical structure + User's creative standards

### Before Generating ANY Concept

1. **Is this genuinely creative?** (Not the first metaphor that came to mind)
2. **Would I stop scrolling?** (Honest answer)
3. **Am I reaching for a cliché?** (If yes, think harder)
4. **Am I swinging to an extreme?** (Find the sweet spot)

### When Stuck After 2-3 Iterations

**STOP guessing.** Ask the user:
- "Which direction feels closer?"
- "What's missing from these attempts?"

**Never iterate 5+ times hoping to get lucky.**

### Full Learnings Reference
`references/user-feedback-learnings.md` - READ THIS BEFORE EVERY BATCH

---

## Overview
Generate on-brand social media images for Stitchflow across three personalities:
1. **Company** - Official Stitchflow brand voice
2. **CEO** - Personal leadership perspective
3. **CCO** - Growth and customer focus

## Image Dimensions
All images can be generated in three sizes:
- **LinkedIn**: 1200 x 627 pixels (landscape)
- **Twitter**: 1200 x 675 pixels (landscape)
- **Square**: 1080 x 1080 pixels (both platforms)

---

## CRITICAL RULES FOR BULK OPERATIONS

### Rule 1: Save Generated Content Immediately
When generating prompts, options, or any content for user selection:
1. FIRST write to TWO files:
   - `bulk_sessions/active_session.json` - JSON for state/resume
   - `prompts/prompts_{batch}.md` - Readable Markdown for user reference
2. THEN show to user
3. Never generate content that only lives in conversation

### Rule 2: Read Files Before Acting
Before generating images or executing any selections:
1. READ `bulk_sessions/active_session.json` for current state
2. READ the saved prompts (from `prompts/` folder or session file)
3. Use EXACTLY what's in the files - never recreate from memory

### Rule 3: Update After Each Operation
After each successful image generation:
1. Update session file with: image path, status="completed"
2. Save immediately - don't batch updates

---

## Content Strategy (Format Selection)

**Full reference:** `references/content-segmentation-strategy.md`

### Performance Data (LinkedIn 2025)
| Format | Engagement | Use When |
|--------|------------|----------|
| Carousel | 6.60% | 3+ data points, step-by-step, lists |
| Single Image | ~4% | One stat, simple comparison, positioning |
| Video | 5.60%* | Transformation/animation essential |

*Video is unpredictable - most underperform images by 50-75%

### Quick Decision Framework
```
Single stat or simple comparison? → SINGLE IMAGE
3+ distinct points/steps? → CAROUSEL
Needs animation to understand? → VIDEO (rarely)
```

### Distribution Target
- Single Image: 50% (reliable, consistent)
- Carousel: 41% (highest engagement)
- Video: 9% (educational only)

---

## Session File Structure (LEAN FORMAT)

Location: `bulk_sessions/active_session.json`

**CRITICAL:** Keep session files LEAN. Store prompts in separate files, not embedded in JSON.

```json
{
  "task": "Description",
  "status": "pending | completed",
  "personality": "company | ceo | cco",
  "items": {
    "post_id": {
      "title": "Post title",
      "selected_concept": "Concept name",
      "status": "pending | completed",
      "prompts_file": "prompts/post_id.md",
      "outputs": ["path1.png", "path2.png"]
    }
  }
}
```

---

## Workflow

### Phase 1: Generate Options
1. User requests options for posts (e.g., "Generate options for 5 LinkedIn posts about SCIM")
2. User specifies personality: company, ceo, or cco
3. Generate 3 options per post
4. **SAVE to TWO places:**
   - `bulk_sessions/active_session.json` - for state/resume (JSON)
   - `prompts/prompts_{batch}.md` - for user reference (readable Markdown)
5. Display options to user

### Phase 2: User Selection
1. Use **AskUserQuestion** tool to present clickable selection buttons
2. Batch 4 posts at a time (tool constraint: max 4 questions per call)
3. Update session file with selections after each batch

### Phase 3: Generate Output
1. **READ session file** for selections and descriptions
2. For each pending item:
   - Get description FROM FILE (not memory)
   - Generate image(s) for selected size(s)
   - Update session file with result
   - **SAVE immediately**
3. Continue until done

### Phase 4: Resume (after compaction)
1. User says "resume" or "continue"
2. **READ session file**
3. Find items with status="pending"
4. Continue from where left off

---

## Personality Guidelines

### Company Account
- Official brand voice
- Professional, authoritative
- Focus on product capabilities and industry insights
- Warm but not overly casual

### CEO
- Personal leadership perspective
- Thought leadership content
- Vision and strategy focused
- More conversational tone

### CCO
- Growth and customer focus
- Success stories and outcomes
- ROI and business impact
- Energetic, results-oriented

**Read personality files for detailed guidelines:**
- Jay (CEO): `social-writer-cloned/config/personalities/jay-ceo.md`
- Shankar (CCO): `social-writer-cloned/config/personalities/shankar-cco.md`

---

## Style Guidelines (Stitchflow Brand)

**IMPORTANT:** Always read the full style guides before generating images:
- `references/visual-world.md` - Brand essence, visual principles, color system
- `references/stitchflow-color-palette.md` - Complete color palette with all hex codes
- `references/illustration-style.md` - Technical specs for line work, fills, characters

### Quick Reference
- Background: #f7f5f2 (beige-50)
- Lines: #2d201d (beige-950) - NEVER pure black
- Success/Connected: #618d57 (emerald-500)
- Error/Problem: #eb6548 (red-orange-500)
- Data/IdP: #72a5cf (blue-500)
- Warning/Cost: #d66b99 (rose-500)
- Attention: #f07e10 (yellow-500)
- Accent: #9d88cc (violet-500)

### Max 3 Accent Colors Per Image

### NO Fake Rounded Corners (CRITICAL)
- Fill the ENTIRE canvas edge-to-edge
- NO rounded corner borders or frames around the image
- NO border strokes that create white/beige corners
- Content extends to ALL edges of the rectangular canvas
- If AI draws a rounded frame inside, user has to manually fix in Figma

---

## Image Generation

### Model & Script
**Model:** `gemini-3-pro-image-preview`
**Script:** Use `generate_image.py`

### Supported Sizes
```python
SOCIAL_SIZES = {
    "linkedin_feed": (1200, 627),      # Standard post (1.91:1)
    "linkedin_square": (1080, 1080),   # Square post (1:1)
    "carousel": (1080, 1080),          # Carousel - ALWAYS square
    "twitter": (1200, 675),            # Twitter/X post
}
```

**Full specs:** `references/linkedin-image-specs.md`

### How to Generate
```python
from generate_image import generate_image

result = generate_image(
    concept_description=prompt,
    blog_number="01",
    blog_name="topic_name",
    size="linkedin_feed",  # or "carousel", "linkedin_square", "twitter"
    filename_prefix="jan20_carousel_topic_slide1"  # Optional: custom filename prefix
)
```

- Output: `generated_images/`
- **Filename format:** `{filename_prefix}_{timestamp}.png` or `blog_{number}_{name}_{timestamp}.png` if no prefix
- **For carousels:** Use prefix like `jan20_carousel_552apps_v7_slide1_hook` for proper naming

### Logo Overlay (Required)
Every generated image MUST include the Stitchflow logo:
- **File:** `references/stitchflow-logo.png`
- **Position:** Top-left corner
- **Padding:** 24px from top, 24px from left
- **Size:** Scale proportionally to ~8% of image width (no stretching/warping)
- **Maintain aspect ratio** - never skew or distort the logo
- **NOTE:** Logo is added via post-processing only. Do NOT request logo in Gemini prompts.

---

## Carousel Generation Rules (CRITICAL) - Design DNA Approach

Carousels achieve cohesion through **Design DNA** - shared visual elements - NOT identical characters or scenes.

**Why this approach:** Gemini cannot maintain pixel-perfect consistency across slides. V1-V5 attempts with "same character, same scene" all failed. Successful carousels use different illustrations per slide but feel cohesive through design DNA.

### What Creates Cohesion (LOCK THESE)

| Element | How to Lock |
|---------|-------------|
| **Background color** | Same #f7f5f2 beige across ALL slides |
| **Typography** | Same fonts, sizes, positions on each slide |
| **Layout structure** | Title here, illustration here, badge here |
| **Frame/container** | If using cards or frames, repeat the pattern |
| **Decorative elements** | Same number badges, same accent treatment |
| **Brand colors** | Stay within palette (2-3 accent colors max) |

### What Can VARY Per Slide

| Element | Freedom |
|---------|---------|
| **Illustration** | Completely different scene per slide |
| **Character** | Different person, or no character at all |
| **Metaphor** | Each slide has its own visual story |
| **Icon/object** | Different relevant visual per point |

### Carousel Prompt Structure

```
CAROUSEL SLIDE {N} of {TOTAL}: "{SLIDE TITLE}"

DESIGN DNA (SAME for all slides):
- Background: #f7f5f2 (warm beige) - fills edge to edge
- Typography: Clean sans-serif, warm brown (#2d201d)
- Layout: [Title position], [Illustration area], [Badge position if numbered]
- Lines: Warm brown (#2d201d) - NEVER pure black
- Accent colors: [2-3 colors from brand palette]
- NO rounded border frames - content fills edge to edge

THIS SLIDE'S ILLUSTRATION:
[Unique visual concept for THIS slide's message]
- Can be completely different from other slides
- Should serve THIS slide's specific content
- Character optional - use if it helps, skip if not

TEXT ELEMENTS:
- Title: "[Slide title]"
- [Number badge if applicable]
- [Any supporting text]

STYLE:
- Square format: 1080x1080 pixels
- Flat fills, no gradients, no drop shadows
- Fill canvas edge-to-edge, NO rounded border frames
```

### Carousel Types That Work

1. **Numbered Tips** - Each slide = different illustration for that tip
2. **Data Findings** - Each slide = different chart/visualization
3. **Step-by-Step** - Each slide = different scene showing that step
4. **Problem → Solution** - Build visual argument across slides
5. **Quote Collection** - Each slide = different supporting visual

### Example: Data Findings Carousel

**Slide 1 - HOOK:** Big "552" number with magnifying glass over scattered app icons
**Slide 2 - Finding 1:** Large pie chart showing 55%, brick wall visual element
**Slide 3 - Finding 2:** Dollar signs and paywall imagery, 43% displayed
**Slide 4 - CTA:** Stitchflow shield with emerald glow, checkmarks flowing to apps

**What ties them together:** Same beige background, same typography style, same layout positions, same brand accent colors - NOT the same character or scene.

### CRITICAL: App Icons in Carousels

**NEVER use random colored squares for "app icons".**

When showing multiple apps, describe REAL logos:
- "Slack logo (colorful hashtag shape)"
- "GitHub octocat silhouette"
- "Figma overlapping purple/green/orange shapes"
- "Notion 'N' in black"
- "HubSpot orange sprocket"
- "Salesforce cloud icon"

Reference `app_logos/` folder for actual logo files when needed.

### CRITICAL: Data Viz Readability

Data visualizations must be **INSTANTLY readable**:
- Strong color contrast between segments (not just texture)
- Labels ON the segments, not just nearby
- Callout arrows if needed for clarity
- Test: Can you tell what's what in 2 seconds?

**V6 Failure:** Donut chart with bricked segment was confusing - couldn't tell which was 55% vs 45% at a glance.

### CRITICAL: ALL Slides Need Creative Concepts

Design DNA allows creative freedom - use it. Don't default to obvious metaphors.

**V6 Failure - Every slide was predictable:**
| Slide | Concept | Problem |
|-------|---------|---------|
| 1 | Magnifying glass | Obvious for "analysis" |
| 2 | Donut chart | Standard data viz |
| 3 | Toll booth | First-instinct for "paywall" |
| 4 | Shield + nodes | Generic SaaS diagram |

**The rule:** Each slide should have a concept creative enough to be a hook on its own.

**Avoid first-instinct metaphors:**
- Magnifying glass for "research/analysis"
- Toll booth/paywall for "blocked/paywalled"
- Shield for "protection/solution"
- Puzzle pieces for "integration"

**Instead:** Think harder. What would be UNEXPECTED for this message?

---

## Key Reminders
- NEVER generate content without saving to file first
- NEVER act on selections without reading file first
- ALWAYS update file after each successful operation
- If unsure what was generated -> READ THE FILE
- If user asks to continue -> READ THE FILE
