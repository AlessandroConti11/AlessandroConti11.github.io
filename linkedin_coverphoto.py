#!/usr/bin/env python3
"""
Generate a LinkedIn cover photo in the Ubuntu terminal style.

You'll need Pillow:     pip install pillow
Usage:                  python3 cover.py
"""

from PIL import Image, ImageDraw, ImageFont


USER = "ale@conti"
PATH = "~"
OUTPUT = "linkedin_coverphoto.png"

# (“cmd”, text)  command preceded by the prompt
# (“out”, text)  normal response
# (“dir”, text)  response colored like the folders
LINES = [
    ("cmd", "whoami"),
    ("out", "Alessandro Conti - Cybersecurity Consultant"),
    ("cmd", "ls interests/"),
    ("dir", "cybersecurity/  operating_systems/  open_source/"),
    ("cmd", "cat website.txt"),
    ("out", "https://alessandroconti11.github.io/"),
]
FONT_SIZE = 26


PAGE = "#14101a"
TERMINAL = "#300a24"
TITLE_BAR = "#3a3a3a"
TITLE_TEXT = "#eeeeee"
BUTTON = "#5a5a5a"
CLOSE = "#e95420"
GREEN = "#8ae234"
BLUE = "#729fcf"
WHITE = "#ffffff"
CURSOR = "#dddddd"

WIDTH, HEIGHT = 1584, 396 # LinkedIn cover photo format
WIN_X, WIN_Y = 560, 30 
WIN_W, WIN_H = 970, 336
BAR_H = 40
SCALE = 3


def load_font(size, bold=False):
    names = (["UbuntuMono-B.ttf", "UbuntuMono-Bold.ttf", "DejaVuSansMono-Bold.ttf", "consolab.ttf"]
             if bold else
             ["UbuntuMono-R.ttf", "UbuntuMono-Regular.ttf", "DejaVuSansMono.ttf", "consola.ttf"])
    names.append("Menlo.ttc")

    for name in names:
        try:
            font = ImageFont.truetype(name, size * SCALE)
            print("Font:", name)
            return font
        except OSError:
            pass
    raise SystemExit("No monospaced font found: install Ubuntu Mono.")


def main():
    image = Image.new("RGB", (WIDTH * SCALE, HEIGHT * SCALE), PAGE)
    draw = ImageDraw.Draw(image)
    regular = load_font(FONT_SIZE)
    bold = load_font(FONT_SIZE, bold=True)
    title = load_font(19, bold=True)

    def s(*values):
        return [v * SCALE for v in values]

    # Window and Title Bar (Rounded Corners at the Top Only)
    draw.rounded_rectangle(s(WIN_X, WIN_Y, WIN_X + WIN_W, WIN_Y + WIN_H), 10 * SCALE,
                           fill=TERMINAL, corners=(True, True, False, False))
    draw.rounded_rectangle(s(WIN_X, WIN_Y, WIN_X + WIN_W, WIN_Y + BAR_H), 10 * SCALE,
                           fill=TITLE_BAR, corners=(True, True, False, False))
    middle = WIN_Y + BAR_H / 2
    draw.text(s(WIN_X + WIN_W / 2, middle), f"{USER}: {PATH}", font=title, fill=TITLE_TEXT, anchor="mm")

    # Buttons: Minimize, Maximize, Close
    for i, kind in enumerate(["min", "max", "close"]):
        x = WIN_X + WIN_W - 104 + i * 34
        draw.ellipse(s(x, middle - 12, x + 24, middle + 12), fill=CLOSE if kind == "close" else BUTTON)
        cx, w = x + 12, 2 * SCALE
        if kind == "min":
            draw.line(s(cx - 5, middle, cx + 5, middle), fill=WHITE, width=w)
        elif kind == "max":
            draw.rectangle(s(cx - 5, middle - 5, cx + 5, middle + 5), outline=WHITE, width=w)
        else:
            draw.line(s(cx - 4, middle - 4, cx + 4, middle + 4), fill=WHITE, width=w)
            draw.line(s(cx - 4, middle + 4, cx + 4, middle - 4), fill=WHITE, width=w)

    # Terminal text
    left = (WIN_X + 20) * SCALE
    step = FONT_SIZE * 1.5 * SCALE
    y = (WIN_Y + BAR_H + 16) * SCALE + step / 2

    def write(x, text, color, font=regular):
        draw.text((x, y), text, font=font, fill=color, anchor="lm")
        return x + draw.textlength(text, font=font)

    def prompt():
        x = write(left, USER, GREEN, bold)
        x = write(x, ":", WHITE)
        x = write(x, PATH, BLUE, bold)
        return write(x, "$ ", WHITE)

    for kind, text in LINES:
        if kind == "cmd":
            end = write(prompt(), text, WHITE)
        else:
            end = write(left, text, BLUE if kind == "dir" else WHITE, bold if kind == "dir" else regular)
        if end > (WIN_X + WIN_W - 10) * SCALE:
            print("Warning: line is too long:", text)
        y += step

    # Last prompt with the cursor
    x = prompt()
    half = FONT_SIZE * SCALE / 2
    draw.rectangle([x, y - half, x + 15 * SCALE, y + half], fill=CURSOR)
    if y + half > (WIN_Y + WIN_H) * SCALE:
        print("Warning: Too many lines, delete one or reduce the FONT_SIZE.")

    image.resize((WIDTH, HEIGHT), Image.LANCZOS).save(OUTPUT)
    print("Created", OUTPUT)


if __name__ == "__main__":
    main()
