"""Render icon PNGs (16/32/48/128) from the same geometry as icon.svg.
Usage: python3 assets/icons/generate.py   (requires Pillow)"""
from pathlib import Path
from PIL import Image, ImageDraw

S = 2048  # supersample canvas, geometry scaled from the 1024 SVG
k = S / 1024
out = Path(__file__).parent

def render():
    # vertical gradient background
    top, bot = (79, 139, 255), (29, 78, 216)
    bg = Image.new("RGBA", (S, S))
    px = ImageDraw.Draw(bg)
    for y in range(S):
        t = y / (S - 1)
        px.line([(0, y), (S, y)], fill=tuple(round(a + (b - a) * t) for a, b in zip(top, bot)) + (255,))
    mask = Image.new("L", (S, S), 0)
    ImageDraw.Draw(mask).rounded_rectangle([0, 0, S - 1, S - 1], radius=228 * k, fill=255)
    img = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    img.paste(bg, (0, 0), mask)
    d = ImageDraw.Draw(img)
    r, w = 300 * k, 60 * k
    c = 512 * k
    d.ellipse([c - r - w / 2, c - r - w / 2, c + r + w / 2, c + r + w / 2], fill="white")
    d.ellipse([c - r + w / 2, c - r + w / 2, c + r - w / 2, c + r - w / 2], fill=(0, 0, 0, 0))
    # punch the ring's inside back to the gradient
    inner = Image.new("L", (S, S), 0)
    ImageDraw.Draw(inner).ellipse([c - r + w / 2, c - r + w / 2, c + r - w / 2, c + r - w / 2], fill=255)
    img.paste(bg, (0, 0), inner)
    # play triangle (rounded via stroke)
    tri = [(446 * k, 372 * k), (446 * k, 652 * k), (690 * k, 512 * k)]
    d = ImageDraw.Draw(img)
    d.polygon(tri, fill="white")
    d.line(tri + [tri[0]], fill="white", width=int(28 * k), joint="curve")
    for x, y in tri:
        d.ellipse([x - 14 * k, y - 14 * k, x + 14 * k, y + 14 * k], fill="white")
    return img

img = render()
for size in (16, 32, 48, 128):
    img.resize((size, size), Image.LANCZOS).save(out / f"icon-{size}.png")
print("done")
