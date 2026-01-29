# Prompt Template

The exact JSON structure for Google Image API prompts.

---

## JSON Structure

```json
{
  "prompt": {
    "overview": "",
    "style": {
      "category": "",
      "reference_style": "",
      "line_work": {
        "color": "",
        "weight": "",
        "quality": ""
      },
      "fill_approach": "",
      "texture": "",
      "shading": "",
      "background": ""
    },
    "composition": {
      "layout": "",
      "orientation": "",
      "spacing": "",
      "frames": ""
    },
    "subject": {},
    "mood": "",
    "critical_characteristics": [],
    "critical_avoid": []
  },
  "output_specifications": {
    "aspect_ratio": "",
    "format": "",
    "background_color": ""
  }
}
```

---

## Field Definitions

### prompt.overview
Single sentence describing what the image shows and referencing the style.

**Example**: "A modern Google-style editorial illustration showing an IT admin viewing a circular radar display where 70% is visible and 30% is in shadow, revealing hidden risks."

---

### prompt.style

| Field | Value | Notes |
|-------|-------|-------|
| category | `"Modern Editorial Illustration"` | Always this for now |
| reference_style | `"Google Workspace / Slack blog illustration style"` | Always this |
| line_work.color | `"#2d201d"` | Always warm brown |
| line_work.weight | `"Medium, consistent stroke"` | Standard |
| line_work.quality | `"Clean vector lines"` | Standard |
| fill_approach | `"Flat fills inside shapes and characters"` | Always this |
| texture | `"None"` | Always none |
| shading | `"Minimal flat shading only"` | Standard |
| background | `"#f7f5f2"` | Always beige-50 |

---

### prompt.composition

| Field | Description | Examples |
|-------|-------------|----------|
| layout | How the scene is arranged | "Two framed panels side by side", "Single scene with central focus", "Three connected panels" |
| orientation | Aspect ratio description | "Landscape 16:9" |
| spacing | Density description | "Balanced but visually dense", "Generous whitespace", "Tight panels with clear separation" |
| frames | Frame styling | "Rounded rectangle frames with thin border using #ccbaa5" |

---

### prompt.subject

This varies based on the concept. Structure it by scene/panel/element.

**For single scene**:
```json
"subject": {
  "main_scene": {
    "description": "One sentence describing the scene",
    "elements": [
      "Element 1",
      "Element 2",
      "Human character and their action"
    ],
    "color_usage": {
      "accent": "#hex",
      "usage": "Where and why"
    }
  }
}
```

**For multi-panel**:
```json
"subject": {
  "panel_1": {
    "title": "Panel Title",
    "description": "Scene description",
    "elements": [],
    "color_usage": {}
  },
  "panel_2": {
    "title": "Panel Title",
    "description": "Scene description",
    "elements": [],
    "color_usage": {}
  }
}
```

**Always include human character details**:
```json
"human_character": {
  "description": "IT admin figure doing X",
  "pose": "Standing, pointing, seated, etc.",
  "clothing_colors": "Shirt in #72a5cf, pants in #7b7481"
}
```

---

### prompt.mood

2-3 adjectives describing the emotional quality.

**Examples**:
- "Warm, clear, and informative"
- "Empathetic, validating, honest"
- "Triumphant, empowering, practical"
- "Honest, direct, slightly uncomfortable"

---

### prompt.critical_characteristics

Array of must-have elements. Always include:

```json
"critical_characteristics": [
  "Human characters included",
  "Flat color fills",
  "Warm beige background",
  "Stitchflow brand-aligned palette only",
  "Modern SaaS editorial illustration style"
]
```

Add scene-specific requirements:
- "Clear visual distinction between X and Y"
- "Same character appears in all panels"
- "Price contrast visible"
- "Three distinct icons representing three problems"

---

### prompt.critical_avoid

Array of things to exclude. Always include:

```json
"critical_avoid": [
  "Pure black lines",
  "Cold greys or blues outside brand palette",
  "Neon or saturated colors",
  "Harsh contrast",
  "Overly playful or cartoonish styling"
]
```

Add scene-specific exclusions:
- "Robots or automation imagery replacing humans"
- "Too many elements - keep focused"
- "Horror or scary imagery"

---

### output_specifications

| Field | Value |
|-------|-------|
| aspect_ratio | `"16:9"` |
| format | `"PNG"` |
| background_color | `"#f7f5f2"` |

---

## Complete Example

```json
{
  "prompt": {
    "overview": "A modern Google-style editorial illustration comparing an ideal IT architecture with the messy operational reality, shown as two framed panels side by side. Includes simplified human characters interacting with the systems.",
    
    "style": {
      "category": "Modern Editorial Illustration",
      "reference_style": "Google Workspace / Slack blog illustration style",
      "line_work": {
        "color": "#2d201d",
        "weight": "Medium, consistent stroke",
        "quality": "Clean vector lines"
      },
      "fill_approach": "Flat fills inside shapes and characters",
      "texture": "None",
      "shading": "Minimal flat shading only",
      "background": "#f7f5f2"
    },
    
    "composition": {
      "layout": "Two framed panels side by side",
      "orientation": "Landscape 16:9",
      "spacing": "Balanced but visually dense",
      "frames": "Rounded rectangle frames with thin borders using #ccbaa5"
    },
    
    "subject": {
      "left_frame": {
        "title": "The Auditor Diagram",
        "description": "An idealized identity architecture diagram with people calmly reviewing it",
        "elements": [
          "IdP box with user and shield icon",
          "Three app boxes below",
          "Users box at the bottom",
          "Straight connecting lines",
          "Two illustrated people seated and discussing, holding a tablet"
        ],
        "color_usage": {
          "accent": "#72a5cf",
          "application": "Soft blue accent on IdP area representing trust and clarity"
        }
      },
      "right_frame": {
        "title": "The Real Spreadsheet",
        "description": "A cluttered spreadsheet UI showing operational confusion with stressed people",
        "elements": [
          "Browser window with tab bar showing many tabs",
          "Spreadsheet grid with columns Name, Email, Apps, Status",
          "Warning icons and question marks in cells",
          "Visible text: 'Last updated: Mar 2023'",
          "Multiple sheet tabs at the bottom",
          "Two illustrated people looking stressed while reviewing a laptop"
        ],
        "color_usage": {
          "accents": [
            {
              "color": "#eb6548",
              "usage": "Error and warning emphasis on problem cells"
            },
            {
              "color": "#f07e10",
              "usage": "Attention highlight on outdated timestamp"
            }
          ]
        }
      }
    },
    
    "mood": "Warm, clean, and trustworthy. Calm and confident on the left, visibly messy and human on the right.",
    
    "critical_characteristics": [
      "Human characters included in both panels",
      "Flat color fills",
      "Warm beige background",
      "Stitchflow brand-aligned palette only",
      "Modern SaaS editorial illustration style",
      "Clear contrast between ideal (left) and reality (right)"
    ],
    
    "critical_avoid": [
      "Pure black lines",
      "Cold greys or blues outside brand palette",
      "Neon or saturated colors",
      "Harsh contrast",
      "Overly playful or cartoonish styling"
    ]
  },
  
  "output_specifications": {
    "aspect_ratio": "16:9",
    "format": "PNG",
    "background_color": "#f7f5f2"
  }
}
```

---

## Checklist Before Finalizing Prompt

- [ ] Overview is one clear sentence
- [ ] Style fields are all filled with standard values
- [ ] Composition matches the concept
- [ ] Subject includes all key elements from chosen concept
- [ ] Human characters are specified with clothing colors
- [ ] Color usage specifies hex codes and applications
- [ ] Mood matches the blog's emotional tone
- [ ] Critical characteristics include all requirements
- [ ] Critical avoid includes all exclusions
- [ ] Output specifications are complete

---

*Use this template for all Editorial Illustration prompts.*
