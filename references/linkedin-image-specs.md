# LinkedIn Image Specifications (2026)

Quick reference for LinkedIn image sizes and requirements.

---

## Single Image Posts

| Type | Size | Aspect Ratio | Use Case |
|------|------|--------------|----------|
| **LinkedIn Feed** | 1200 x 627 | 1.91:1 | Standard landscape posts |
| **LinkedIn Square** | 1080 x 1080 | 1:1 | Alternative feed format |

---

## Carousel Posts

| Size | Aspect Ratio | Notes |
|------|--------------|-------|
| **1080 x 1080** | 1:1 | **Primary - use this** |
| 1080 x 1350 | 4:5 | Portrait alternative |

**Important:** LinkedIn carousels are ALWAYS square (1:1). Never use landscape for carousels.

---

## Safe Zones

### Carousel Safe Zone
```
+------------------1080px------------------+
|                                          |
|  80px   +-------880px-------+    80px    |
|         |                   |            |
|         |   SAFE CONTENT    |            |
|         |       AREA        |            |
|         |                   |            |
|         +-------------------+            |
|                                          |
+------------------------------------------+
```

- **Total size:** 1080 x 1080 px
- **Safe content area:** 880 x 880 px (central)
- **Edge padding:** 80px minimum on all sides
- **Logo/CTA buffer:** 60px from edges

### Single Image Safe Zone (1200 x 627)
- **Top/bottom padding:** 40px minimum
- **Left/right padding:** 60px minimum
- **Logo area:** Top-left, 24px from edges

---

## File Requirements

| Property | Requirement |
|----------|-------------|
| **Format** | PNG preferred, JPG acceptable |
| **Max file size** | 10MB per image |
| **Carousel slides** | 3-10 optimal (LinkedIn allows up to 20) |
| **Color space** | sRGB |

---

## Logo Overlay Position

For Stitchflow images:
- **Position:** Top-left corner
- **Padding:** 24px from top, 24px from left
- **Size:** 8% of image width (maintain aspect ratio)

---

## Code Reference

```python
SOCIAL_SIZES = {
    "linkedin_feed": (1200, 627),      # Standard post (1.91:1)
    "linkedin_square": (1080, 1080),   # Square post (1:1)
    "carousel": (1080, 1080),          # Carousel - ALWAYS square
    "twitter": (1200, 675),            # Twitter/X post
}
```

Usage:
```python
generate_image(
    concept_description=prompt,
    blog_number="01",
    blog_name="topic",
    size="carousel"  # For carousel slides
)
```

---

## Quick Decision

| Content Type | Size to Use |
|--------------|-------------|
| Single stat, simple visual | `linkedin_feed` (1200x627) |
| Carousel slide | `carousel` (1080x1080) |
| Square post | `linkedin_square` (1080x1080) |

---

*Last updated: 2026-01-29*
