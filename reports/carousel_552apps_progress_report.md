# Carousel Progress Report: 552 SaaS Apps Analysis

**Date:** 2026-01-29
**Status:** Paused - User not satisfied with results
**Task:** Generate 4-slide carousel for "We Analyzed 552 SaaS Apps" post

---

## Summary

Attempted multiple approaches (V1-V5) to generate a consistent 4-slide carousel. While V5 showed significant improvement over earlier versions, the user decided to pause carousel work and focus on single image generation instead.

---

## Carousel Concept: Three Doors Journey

**Visual metaphor:** IT professional in hallway facing 3 doors, each revealing a different SCIM reality.

| Slide | Content | Door State |
|-------|---------|------------|
| 1 | Hook - "552 Apps" | All 3 doors closed |
| 2 | 55% NO SCIM (306 apps) | Door 1 open → brick wall |
| 3 | 43% Paywalled (238 apps) | Door 2 open → toll gate |
| 4 | Solution - Stitchflow | Door 3 open → emerald success |

---

## Version History

### V1-V3: Basic Prompts
- Generated inconsistent results
- Issues: different characters, door designs, perspectives per slide

### V4: Reference Image Chaining
- Added reference_images parameter to generate_image.py
- Used Slide 1 as anchor for Slides 2-4
- **Issues found:**
  - Slide 2: Duplicate character inside doorway
  - Slide 3: Toll booth REPLACED door instead of being behind it
  - Slide 4: 4 doors instead of 3, character front view

### V5: Explicit State + Negative Constraints
- Added hard constraints: "EXACTLY ONE character", "EXACTLY THREE doors"
- Explicit state persistence: described ALL elements in every prompt
- Spatial clarity: "Through the door FRAME we see..."

**V5 Results:**
- ✅ Single character in all slides
- ✅ Three doors maintained
- ✅ Character back view preserved
- ✅ State persistence (brick wall, paywall visible throughout)
- ⚠️ Minor variations in door panel details, character scale

---

## Generated Files (V5)

```
generated_images/blog_552apps_v5_slide1_anchor_20260129_183705.png
generated_images/blog_552apps_v5_slide2_20260129_183817.png
generated_images/blog_552apps_v5_slide3_20260129_183919.png
generated_images/blog_552apps_v5_slide4_20260129_184036.png
```

---

## Code Changes Made

### generate_image.py

1. **Added reference_images parameter:**
```python
def generate_image(
    concept_description: str,
    blog_number: str,
    blog_name: str,
    ...
    reference_images: Optional[list] = None  # NEW
)
```

2. **Logo position changed to TOP-RIGHT:**
```python
LOGO_PADDING_RIGHT = 24  # Changed from LEFT
position = (img.width - target_logo_width - LOGO_PADDING_RIGHT, LOGO_PADDING_TOP)
```

3. **Logo size increased to 12%:**
```python
LOGO_WIDTH_PERCENT = 0.12  # Was 0.08
```

---

## Key Learnings for Carousels

### What Works
1. **Anchor-based chaining** - Always reference Slide 1 for all subsequent slides
2. **Negative constraints** - "EXACTLY ONE", "DO NOT add"
3. **Explicit state persistence** - Describe what carries over from previous slides
4. **Spatial clarity** - "Through the door FRAME we see..." not "behind the door is..."

### What Doesn't Work
1. Relying on Gemini to infer consistency from reference images alone
2. Describing only changes (Gemini forgets constants)
3. Vague spatial language ("behind" = replacement, not visibility through)

### Gemini Limitations for Carousels
- Cannot achieve pixel-perfect consistency
- Interprets "reference" loosely - style/mood more than exact elements
- Each generation is somewhat independent despite references
- Minor variations in character scale, door details, perspective unavoidable

---

## Fallback Option Researched (Not Implemented)

**ControlNet via ComfyUI**
- Would guarantee composition consistency
- Requires switching from Gemini to Stable Diffusion
- Setup: ~60 min (install + model downloads)
- User declined to pursue (would change illustration style)

Full plan documented in: `/Users/adithyan/.claude/plans/breezy-hopping-balloon.md`

---

## Session File

`bulk_sessions/active_session.json` contains:
- All slide prompts (v2 format)
- Character and environment specs
- Output paths for all versions
- Status: completed (V5)

---

## To Resume Later

1. Read this report
2. Review V5 outputs in `generated_images/blog_552apps_v5_*.png`
3. Options:
   - Accept V5 results with minor imperfections
   - Try V6 with even more specific constraints
   - Implement ControlNet fallback (requires model switch)
   - Try different carousel concept (simpler visuals)

---

## User Feedback

User expressed dissatisfaction with carousel results overall. Main concerns:
- Door inconsistencies across slides
- Character/environment variations
- Expectation of pixel-perfect consistency not met

Decision: Pause carousel work, focus on single image generation.
