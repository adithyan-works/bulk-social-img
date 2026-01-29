# Bulk Social Media Image Generation Project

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

## Session File Structure

Location: `bulk_sessions/active_session.json`

```json
{
  "task": "Description of current task",
  "created": "ISO timestamp",
  "updated": "ISO timestamp",
  "status": "options_generated | selections_made | generating | completed",
  "personality": "company | ceo | cco",
  "platform": "linkedin | twitter | square | all",
  "items": {
    "post_id": {
      "title": "Post title/topic",
      "options": [
        {"num": 1, "concept": "Name", "description": "Full description..."},
        {"num": 2, "concept": "Name", "description": "Full description..."},
        {"num": 3, "concept": "Name", "description": "Full description..."}
      ],
      "selected": null,
      "status": "pending | completed",
      "outputs": {
        "linkedin": null,
        "twitter": null,
        "square": null
      }
    }
  },
  "progress": {
    "total": 0,
    "completed": 0,
    "current": null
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
- Frame border: #ccbaa5 (beige-300)
- Success/Connected: #618d57 (emerald-500)
- Error/Problem: #eb6548 (red-orange-500)
- Data/IdP: #72a5cf (blue-500)
- Warning/Cost: #d66b99 (rose-500)
- Attention: #f07e10 (yellow-500)
- Accent: #9d88cc (violet-500)

### Max 3 Accent Colors Per Image

---

## Image Generation

### Model & Script
**Model:** `gemini-3-pro-image-preview`
**Script:** Use `generate_image.py`

### Supported Sizes
```python
SOCIAL_SIZES = {
    "linkedin": (1200, 627),
    "twitter": (1200, 675),
    "square": (1080, 1080)
}
```

### How to Generate
```python
from generate_image import generate_image

result = generate_image(
    concept_description=prompt,
    post_id="post_01",
    post_name="topic_name",
    size="linkedin"  # or "twitter", "square", "all"
)
```

- Output: `generated_images/`

### Logo Overlay (Required)
Every generated image MUST include the Stitchflow logo:
- **File:** `references/stitchflow-logo.png`
- **Position:** Top-left corner
- **Padding:** 24px from top, 24px from left
- **Size:** Scale proportionally to ~8% of image width (no stretching/warping)
- **Maintain aspect ratio** - never skew or distort the logo

---

## Key Reminders
- NEVER generate content without saving to file first
- NEVER act on selections without reading file first
- ALWAYS update file after each successful operation
- If unsure what was generated -> READ THE FILE
- If user asks to continue -> READ THE FILE
