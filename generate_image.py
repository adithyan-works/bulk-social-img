#!/usr/bin/env python3
"""
Stitchflow Image Generator using Google Gemini API
Generates editorial illustrations based on prompts with text overlay support
"""

import os
import sys
import base64
from datetime import datetime
from typing import Optional, Dict
from google import genai
from google.genai import types
from dotenv import load_dotenv

# Try importing PIL
try:
    from PIL import Image
    import io
except ImportError:
    Image = None

# =============================================================================
# IMAGE SIZE CONSTANTS - DO NOT CHANGE
# =============================================================================
TARGET_WIDTH = 1376
TARGET_HEIGHT = 768
GEMINI_MODEL = "gemini-3-pro-image-preview"  # ALWAYS use this model

# Logo overlay settings
LOGO_PATH = "references/stitchflow-logo.png"
LOGO_PADDING_TOP = 24
LOGO_PADDING_LEFT = 24
LOGO_WIDTH_PERCENT = 0.08  # 8% of image width


# Load environment variables
load_dotenv()

# Initialize the Gemini client
client = genai.Client(api_key=os.getenv("GEMINI_API_KEY"))


# =============================================================================
# STYLE CONSTANTS - Stitchflow Brand Guidelines
# =============================================================================

STYLE_GUIDELINES = """
STYLE SPECIFICATIONS (Stitchflow Brand):
- Category: Modern Editorial Illustration
- Reference: Google Workspace / Slack blog illustration style
- Line work: Clean vector lines in WARM BROWN (#2d201d) - NEVER pure black
- Fill approach: Flat fills, minimal elements
- Texture: None
- Shading: Minimal flat shading only
- Background: Warm beige (#f7f5f2)
- Frame: Rounded rectangle with thin border (#ccbaa5)

COLOR PALETTE:
- Primary blue: #72a5cf (IdP, positive tech elements)
- Success green: #618d57 (checkmarks, connected, success)
- Warning orange: #eb6548 (X marks, errors, problems)
- Text/lines: #2d201d (warm brown - NOT black)
- Background: #f7f5f2 (warm beige)
- Border: #ccbaa5 (muted tan)
"""

AVOID_CLICHES = """
PATTERNS TO AVOID (unless specifically needed for context):
- Generic "frustrated person with hands on head" for every problem
- Red X vs Green checkmark as the only visual contrast
- Happy "arms crossed" pose for success
- Warning triangles and question marks scattered everywhere as filler
- Robot = good automation, struggling human = bad
- Identical mirrored before/after layouts

INSTEAD, PREFER:
- Specific visual metaphors (broken wire, locked door, bridge gap)
- Show action, not just state (walking across, signal flowing)
- Environmental storytelling (underground = hidden, surface = visible)
- Contextual symbols (broken wire vs flowing signal > X vs checkmark)
- Single powerful image when it works better than two-panel
"""


def add_logo_overlay(image_path: str) -> bool:
    """
    Add Stitchflow logo overlay to an image.

    Args:
        image_path: Path to the image to add logo to

    Returns:
        True if successful, False otherwise
    """
    if Image is None:
        print("PIL not available, skipping logo overlay")
        return False

    if not os.path.exists(LOGO_PATH):
        print(f"Logo file not found: {LOGO_PATH}")
        return False

    try:
        # Open the main image
        img = Image.open(image_path).convert("RGBA")

        # Open the logo
        logo = Image.open(LOGO_PATH).convert("RGBA")

        # Calculate logo size (8% of image width, maintain aspect ratio)
        target_logo_width = int(img.width * LOGO_WIDTH_PERCENT)
        aspect_ratio = logo.height / logo.width
        target_logo_height = int(target_logo_width * aspect_ratio)

        # Resize logo with high quality resampling (no stretching/warping)
        logo = logo.resize((target_logo_width, target_logo_height), Image.LANCZOS)

        # Position: top-left with padding
        position = (LOGO_PADDING_LEFT, LOGO_PADDING_TOP)

        # Paste logo onto image (using logo's alpha channel as mask)
        img.paste(logo, position, logo)

        # Convert back to RGB and save
        img = img.convert("RGB")
        img.save(image_path)

        print(f"Logo overlay added: {target_logo_width}x{target_logo_height}px at ({LOGO_PADDING_LEFT}, {LOGO_PADDING_TOP})")
        return True

    except Exception as e:
        print(f"Error adding logo overlay: {e}")
        import traceback
        traceback.print_exc()
        return False


def generate_image(
    concept_description: str,
    blog_number: str,
    blog_name: str,
    text_overlay: Optional[str] = None,
    title: Optional[str] = None,
    specific_labels: Optional[Dict] = None,
    include_branding: bool = False,
    composition: str = "landscape 16:9"
) -> Optional[str]:
    """
    Generate an editorial illustration using Gemini API.

    Args:
        concept_description: The main visual concept description
        blog_number: Blog number (e.g., "05", "12")
        blog_name: Blog name slug (e.g., "iam-investments")
        text_overlay: Optional text to add at bottom (sentence case)
        title: Optional title to add at top of image
        specific_labels: Dict of specific labels to use (e.g., {"app1": "Non-SCIM app"})
        include_branding: Whether to include Stitchflow logo
        composition: Layout description (default "landscape 16:9")

    Returns:
        Path to generated image, or None if failed
    """

    # Build the prompt
    prompt_parts = []

    # Main instruction
    prompt_parts.append(f"""Generate a modern editorial illustration for a tech blog.

{STYLE_GUIDELINES}

COMPOSITION:
- Layout: {composition}
- Orientation: Landscape
- Spacing: Generous whitespace, not cluttered
""")

    # Title at top if provided
    if title:
        prompt_parts.append(f"""
TITLE (at top of image):
- Add the text "{title}" at the top of the image
- Clean sans-serif font in warm brown (#2d201d)
- Centered, prominent but not overpowering
- Use sentence case
""")

    # Main concept
    prompt_parts.append(f"""
MAIN VISUAL CONCEPT:
{concept_description}
""")

    # Specific labels if provided
    if specific_labels:
        labels_text = "\n".join([f"- {k}: '{v}'" for k, v in specific_labels.items()])
        prompt_parts.append(f"""
SPECIFIC LABELS TO USE:
{labels_text}
- Use these exact labels, in sentence case
""")

    # Text overlay at bottom if provided
    if text_overlay:
        prompt_parts.append(f"""
TEXT OVERLAY (at bottom):
- Reserve approximately 80 pixels at the bottom for text
- Add the text: "{text_overlay}"
- Clean sans-serif font, approximately 30px size
- Warm brown color (#2d201d)
- Centered at bottom
- Sentence case (only capitalize first word and proper nouns)
- This text should be clearly readable and separate from the main illustration
""")

    # Branding if requested
    if include_branding:
        prompt_parts.append("""
BRANDING:
- Include a small Stitchflow logo or shield icon
- Place it in the "solution" or positive section of the image
- Keep it subtle but visible
""")

    # Add anti-cliche guidelines
    prompt_parts.append(AVOID_CLICHES)

    # Final requirements
    prompt_parts.append("""
CRITICAL REQUIREMENTS:
- Clean, professional editorial illustration style
- Warm brown outlines (#2d201d), NEVER pure black
- Warm beige background (#f7f5f2)
- Flat colors only, no gradients or drop shadows
- Minimal visual clutter - every element should serve a purpose
- Text in sentence case (capitalize only first word and proper nouns)
""")

    # Combine all parts
    text_prompt = "\n".join(prompt_parts)

    print(f"Generating image for Blog {blog_number}: {blog_name}")
    print(f"Prompt length: {len(text_prompt)} characters")
    if title:
        print(f"Title: {title}")
    if text_overlay:
        print(f"Text overlay: {text_overlay}")

    try:
        # Generate image using Gemini
        # CRITICAL: Always use GEMINI_MODEL constant - never hardcode model name elsewhere
        response = client.models.generate_content(
            model=GEMINI_MODEL,
            contents=[text_prompt],
            config=types.GenerateContentConfig(
                response_modalities=['image', 'text']
            )
        )

        # Process the response
        print("Processing response...")
        parts = getattr(response, 'parts', None)
        if parts is None:
            parts = response.candidates[0].content.parts

        for part in parts:
            if part.inline_data is not None:
                # Generate filename
                timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
                filename = f"generated_images/blog_{blog_number}_{blog_name}_{timestamp}.png"

                # Create directory if it doesn't exist
                os.makedirs("generated_images", exist_ok=True)

                print(f"Found image data. Mime type: {part.inline_data.mime_type}")

                try:
                    if hasattr(part, 'as_image'):
                        print("Saving via as_image()...")
                        image = part.as_image()
                        image.save(filename)
                    else:
                        print("Saving via manual handling...")
                        data_to_write = part.inline_data.data

                        if isinstance(data_to_write, str):
                            data_to_write = base64.b64decode(data_to_write)

                        with open(filename, "wb") as f:
                            f.write(data_to_write)

                    # Resize to exact target dimensions if needed
                    if Image:
                        img = Image.open(filename)
                        if img.size != (TARGET_WIDTH, TARGET_HEIGHT):
                            print(f"Resizing from {img.size} to ({TARGET_WIDTH}, {TARGET_HEIGHT})")
                            img = img.resize((TARGET_WIDTH, TARGET_HEIGHT), Image.LANCZOS)
                            img.save(filename)

                    # Add logo overlay
                    add_logo_overlay(filename)

                    print(f"Image saved to: {filename}")
                    return filename

                except Exception as e:
                    print(f"Error saving image: {e}")
                    import traceback
                    traceback.print_exc()

            elif part.text is not None:
                print(f"Text response: {part.text}")

        print("No image found in response")
        return None

    except Exception as e:
        print(f"Error generating image: {e}")
        import traceback
        traceback.print_exc()
        return None


def save_prompt_to_file(
    blog_number: str,
    blog_name: str,
    concept: str,
    text_overlay: Optional[str],
    title: Optional[str],
    labels: Optional[Dict],
    output_path: str
):
    """Save the prompt details to a text file for reference."""

    prompt_dir = "prompts"
    os.makedirs(prompt_dir, exist_ok=True)

    filename = f"{prompt_dir}/blog_{blog_number}_{blog_name}.txt"

    content = f"""# Blog {blog_number}: {blog_name}
# Generated: {datetime.now().strftime("%Y-%m-%d %H:%M:%S")}
# Output: {output_path}

## Concept:
{concept}

## Title:
{title or "None"}

## Text Overlay:
{text_overlay or "None"}

## Labels:
{labels or "Default"}

---
"""

    # Append to existing file or create new
    mode = "a" if os.path.exists(filename) else "w"
    with open(filename, mode) as f:
        f.write(content)

    print(f"Prompt saved to: {filename}")


# =============================================================================
# EXAMPLE USAGE
# =============================================================================

if __name__ == "__main__":
    # Example: Generate the IAM Investments / Broken Circuit image

    concept = """
A simple electrical circuit diagram showing the "identity automation gap":

LEFT SIDE - THE SOURCE:
- A box labeled "IdP" (Identity Provider) in blue (#72a5cf)
- This is the power source sending signals

CENTER - THE WIRES:
- 3 wires extend from the IdP to apps on the right
- 2 wires are COMPLETE with signal flowing (small dots/pulses)
- 1 wire is clearly BROKEN with a visible gap and small sparks
- The broken wire is the focal point

RIGHT SIDE - THE APPS:
- 3 app icons (rounded squares)
- 2 connected apps are green (#618d57) with checkmarks
- 1 disconnected app is grayed out with an orange X (#eb6548)

The broken wire represents apps that can't receive the IdP signal - the 30% gap.
"""

    result = generate_image(
        concept_description=concept,
        blog_number="05",
        blog_name="iam-investments",
        title="The identity automation gap",
        text_overlay=None,  # No bottom text for this one
        specific_labels={
            "connected_apps": "Connected app 1, Connected app 2",
            "disconnected_app": "Non-SCIM app"
        },
        include_branding=False
    )

    if result:
        save_prompt_to_file(
            blog_number="05",
            blog_name="iam-investments",
            concept=concept,
            text_overlay=None,
            title="The identity automation gap",
            labels={"disconnected_app": "Non-SCIM app"},
            output_path=result
        )
        print(f"\nSuccess! Image generated: {result}")
    else:
        print("\nFailed to generate image.")
