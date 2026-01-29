#!/usr/bin/env python3
"""
Stitchflow Image Editor using Google Gemini API
Edits/retouches generated images based on text instructions
"""

import os
import sys
import base64
from datetime import datetime
from google import genai
from google.genai import types
from dotenv import load_dotenv

# Try importing PIL
try:
    from PIL import Image
    import io
except ImportError:
    Image = None

# Load environment variables
load_dotenv()

# Initialize the Gemini client
client = genai.Client(api_key=os.getenv("GEMINI_API_KEY"))


def load_image_as_base64(image_path: str) -> tuple[str, str]:
    """Load an image file and return as base64 with mime type."""
    with open(image_path, "rb") as f:
        image_data = f.read()

    # Determine mime type from extension
    ext = os.path.splitext(image_path)[1].lower()
    mime_types = {
        ".png": "image/png",
        ".jpg": "image/jpeg",
        ".jpeg": "image/jpeg",
        ".webp": "image/webp",
        ".gif": "image/gif"
    }
    mime_type = mime_types.get(ext, "image/png")

    return base64.b64encode(image_data).decode("utf-8"), mime_type


def edit_image(image_path: str, edit_instructions: str, output_suffix: str = "edited") -> str | None:
    """
    Edit an image using Gemini's image editing capabilities.

    Args:
        image_path: Path to the source image
        edit_instructions: Natural language instructions for the edit
        output_suffix: Suffix to add to output filename

    Returns:
        Path to the edited image, or None if failed
    """

    if not os.path.exists(image_path):
        print(f"Error: Image not found at {image_path}")
        return None

    print(f"Loading image: {image_path}")
    image_b64, mime_type = load_image_as_base64(image_path)

    # Construct the edit prompt
    edit_prompt = f"""You are an expert image editor. Edit this image according to the following instructions:

{edit_instructions}

IMPORTANT GUIDELINES:
- Maintain the overall style and aesthetic of the original image
- Keep the warm beige background (#f7f5f2) and warm brown line work (#2d201d)
- Preserve the editorial illustration style
- Make clean, precise edits
- If removing elements, fill the space naturally with the background
- If adding text, use clean sans-serif font in warm brown color
- Use sentence case for any text (capitalize only first word and proper nouns)

Please generate the edited version of this image."""

    print(f"Sending edit request to Gemini...")
    print(f"Instructions: {edit_instructions}")

    try:
        # Create the image part for the request
        image_part = types.Part.from_bytes(
            data=base64.b64decode(image_b64),
            mime_type=mime_type
        )

        # Generate edited image
        response = client.models.generate_content(
            model="gemini-3-pro-image-preview",
            contents=[
                image_part,
                edit_prompt
            ],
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
                # Generate output filename
                base_name = os.path.splitext(os.path.basename(image_path))[0]
                timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
                output_dir = os.path.dirname(image_path) or "generated_images"
                os.makedirs(output_dir, exist_ok=True)

                output_filename = f"{output_dir}/{base_name}_{output_suffix}_{timestamp}.png"

                print(f"Found edited image. Mime type: {part.inline_data.mime_type}")

                try:
                    if hasattr(part, 'as_image'):
                        print("Using part.as_image()...")
                        image = part.as_image()
                        image.save(output_filename)
                    else:
                        print("Manual data handling...")
                        data_to_write = part.inline_data.data

                        if isinstance(data_to_write, str):
                            data_to_write = base64.b64decode(data_to_write)

                        with open(output_filename, "wb") as f:
                            f.write(data_to_write)

                    print(f"Edited image saved to: {output_filename}")
                    return output_filename

                except Exception as e:
                    print(f"Error saving image: {e}")
                    import traceback
                    traceback.print_exc()

            elif part.text is not None:
                print(f"Text response: {part.text}")

        print("No image found in response")
        return None

    except Exception as e:
        print(f"Error during edit: {e}")
        import traceback
        traceback.print_exc()
        return None


def batch_edit(image_path: str, edits: list[str]) -> list[str]:
    """
    Apply multiple sequential edits to an image.

    Args:
        image_path: Path to the source image
        edits: List of edit instructions to apply sequentially

    Returns:
        List of paths to edited images (one per edit)
    """
    results = []
    current_image = image_path

    for i, edit in enumerate(edits, 1):
        print(f"\n--- Edit {i}/{len(edits)} ---")
        result = edit_image(current_image, edit, output_suffix=f"edit{i}")
        if result:
            results.append(result)
            current_image = result  # Use edited image for next edit
        else:
            print(f"Edit {i} failed, stopping batch")
            break

    return results


# Common edit presets
EDIT_PRESETS = {
    "remove_clutter": "Remove all warning triangles, question marks, and scattered icons that don't directly contribute to the main message. Keep only essential elements.",

    "add_title": lambda title: f"Add a title at the top of the image that says '{title}' in clean sans-serif font, warm brown color (#2d201d), centered.",

    "add_bottom_text": lambda text: f"Add text at the bottom of the image in a clean text area that says '{text}' in ~30px sans-serif font, warm brown color (#2d201d), sentence case.",

    "change_label": lambda old, new: f"Change the text label '{old}' to '{new}' while keeping the same style and position.",

    "add_logo": "Add a small Stitchflow logo/shield icon in the solution/success section of the image.",

    "simplify": "Simplify the image by removing redundant elements. Keep only the core visual metaphor and essential labels.",

    "fix_text_case": "Change all text labels to sentence case (only capitalize first word and proper nouns)."
}


if __name__ == "__main__":
    if len(sys.argv) < 3:
        print("Usage: python edit_image.py <image_path> <edit_instructions>")
        print("\nExample:")
        print('  python edit_image.py generated_images/blog_05.png "Remove the clock icon and change Connected App to Non-SCIM app"')
        print("\nAvailable presets:")
        for preset, desc in EDIT_PRESETS.items():
            if callable(desc):
                print(f"  {preset}(arg) - Function preset")
            else:
                print(f"  {preset} - {desc[:50]}...")
        sys.exit(1)

    image_path = sys.argv[1]
    edit_instructions = " ".join(sys.argv[2:])

    result = edit_image(image_path, edit_instructions)

    if result:
        print(f"\nSuccess! Edited image: {result}")
    else:
        print("\nFailed to edit image.")
