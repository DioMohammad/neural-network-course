"""Render the signed response of the course's 1-D stencil on the fruit photo."""
from pathlib import Path
from PIL import Image, ImageOps

root = Path(__file__).resolve().parents[1]
folder = root / "assets" / "figures"
source = Image.open(folder / "fruit-inspection.webp").convert("L")
source.thumbnail((440, 250), Image.Resampling.LANCZOS)
width, height = source.size
pixels = source.load()
response = Image.new("RGB", (width - 2, height))
for y in range(height):
    for x in range(width - 2):
        value = pixels[x, y] - pixels[x + 2, y]
        strength = min(1.0, abs(value) / 37.0)
        colour = (97, 60, 218) if value > 0 else (3, 122, 123)
        response.putpixel((x, y), tuple(round(245 + strength * (c - 245)) for c in colour))
tile = Image.new("RGB", (2 * width + 10, height), (255, 255, 255))
tile.paste(ImageOps.colorize(source, "#20243a", "#fbfcff"), (0, 0))
tile.paste(response, (width + 11, 0))
tile.save(folder / "fruit-edge-response.webp", quality=83, method=6)
