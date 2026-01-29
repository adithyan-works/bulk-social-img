# Social Media Image Specifications

## Supported Dimensions

### LinkedIn
- **Size:** 1200 x 627 pixels
- **Aspect Ratio:** 1.91:1
- **Use Cases:** Link previews, sponsored content, article shares
- **Safe Zone:** Keep key content away from edges (50px margin)

### Twitter/X
- **Size:** 1200 x 675 pixels
- **Aspect Ratio:** 16:9
- **Use Cases:** Tweet images, summary cards
- **Safe Zone:** Keep key content away from edges (50px margin)

### Square (Both Platforms)
- **Size:** 1080 x 1080 pixels
- **Aspect Ratio:** 1:1
- **Use Cases:** Carousel posts, standalone images, Instagram cross-posting
- **Safe Zone:** Keep key content away from edges (80px margin)

---

## Platform-Specific Best Practices

### LinkedIn
- Professional, informative tone
- Data visualizations work well
- Text overlays should be minimal but impactful
- Brand colors should be prominent
- Works best with clear visual hierarchy

### Twitter/X
- Bold, attention-grabbing visuals
- Works in fast-scrolling feed
- High contrast for visibility
- Simpler compositions (viewed on mobile)
- Avoid small text - won't be readable

### Square Format
- Versatile across platforms
- Good for detailed illustrations
- Can include more visual complexity
- Works well for carousel first slides

---

## Typography Guidelines

### Headlines
- Keep short (3-7 words max)
- High contrast against background
- Minimum 48px equivalent at final size

### Body Text
- Avoid if possible (social is visual-first)
- If needed, minimum 24px equivalent
- Maximum 2 lines

### Brand Mark
- Stitchflow logo optional in corner
- Keep subtle, don't overpower content

---

## Color Application for Social

### High-Visibility Posts (Announcements, Features)
- Use brand emerald (#618d57) as primary accent
- Warm beige background (#f7f5f2)
- High contrast elements

### Problem/Pain Point Posts
- Use red-orange (#eb6548) for attention
- Show the "before" state
- IT admin showing frustration

### Solution/Success Posts
- Use emerald (#618d57) prominently
- Show the "after" state
- Satisfied IT admin, green checkmarks

### Data/Insights Posts
- Use blue (#72a5cf) for charts/graphs
- Clean, professional feel
- Minimal decorative elements

---

## File Naming Convention

```
{platform}_{personality}_{topic}_{date}.png

Examples:
linkedin_company_scim-gap_20260127.png
twitter_ceo_it-burnout_20260127.png
square_cco_customer-win_20260127.png
```

---

## Generation Script Usage

```python
# Single size
generate_image(prompt, post_id="01", post_name="topic", size="linkedin")

# All sizes at once
generate_image(prompt, post_id="01", post_name="topic", size="all")
```

Output directory: `generated_images/`
