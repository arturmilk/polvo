"""Draws the app icons from the same shapes as the in-app mascot (js/ui/mascot.js).

Run from the project folder: python tools/make_icons.py
"""
import json
import math
import re
from pathlib import Path

from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parent.parent
MASCOT = (ROOT / 'js/ui/mascot.js').read_text(encoding='utf-8')

BODY, SHADE, SOFT, INK = '#FF6B57', '#E4523D', '#FFC2B5', '#10163A'
OCEAN, ABYSS = '#1D4E89', '#10163A'
ARMS = [(d, int(w)) for d, w in re.findall(r"\['(M[^']+)', (\d+)\]", MASCOT)]
SUCKERS = json.loads(re.search(r'const SUCKERS = (\[.*?\]);', MASCOT).group(1))
HEAD = re.search(r'<path d="(M46 90[^"]+)"', MASCOT).group(1)
MOUTH = 'M89 104q11 11 22 0'
WAVE = 'M0 372C85 330 171 330 256 372S427 414 512 372L512 512L0 512Z'
EYES = ((80, 2, 5), (120, -2, 1))  # eye x, pupil offset, glint offset
SUPERSAMPLE = 4


def rgba(color, alpha=1.0):
    color = color.lstrip('#')
    return tuple(int(color[i:i + 2], 16) for i in (0, 2, 4)) + (round(255 * alpha),)


def path_points(d, steps=160):
    """Flattens the path commands used here (M L C S Q Z, absolute or relative)."""
    tokens = re.findall(r'[A-Za-z]|-?(?:\d+\.?\d*|\.\d+)', d)
    need = {'M': 2, 'L': 2, 'C': 6, 'S': 4, 'Q': 4, 'Z': 0}
    points, i, cmd, last = [], 0, None, None
    x = y = start_x = start_y = 0.0
    while i < len(tokens):
        if tokens[i].isalpha():
            cmd = tokens[i]
            i += 1
        kind, relative = cmd.upper(), cmd.islower()
        nums = [float(t) for t in tokens[i:i + need[kind]]]
        i += need[kind]
        if relative:
            nums = [n + (x if j % 2 == 0 else y) for j, n in enumerate(nums)]
        if kind == 'Z':
            points.append((start_x, start_y))
            x, y = start_x, start_y
        elif kind in 'ML':
            x, y = nums
            points.append((x, y))
            last = None
            if kind == 'M':
                start_x, start_y = x, y
                cmd = 'l' if relative else 'L'
        else:
            p0 = (x, y)
            if kind == 'C':
                c1, c2, p3 = nums[0:2], nums[2:4], nums[4:6]
            elif kind == 'S':
                c1 = [2 * x - last[0], 2 * y - last[1]] if last else p0
                c2, p3 = nums[0:2], nums[2:4]
            else:  # Q, raised to a cubic
                q, p3 = nums[0:2], nums[2:4]
                c1 = [p0[k] + 2 / 3 * (q[k] - p0[k]) for k in range(2)]
                c2 = [p3[k] + 2 / 3 * (q[k] - p3[k]) for k in range(2)]
            for step in range(1, steps + 1):
                t = step / steps
                u = 1 - t
                points.append(tuple(
                    u ** 3 * p0[k] + 3 * u * u * t * c1[k] + 3 * u * t * t * c2[k] + t ** 3 * p3[k] for k in range(2)
                ))
            x, y = p3
            last = None if kind == 'Q' else c2
    return points


def render(size, scale, rounded):
    big = size * SUPERSAMPLE
    k = big / 512
    img = Image.new('RGB', (big, big), rgba(OCEAN)[:3])
    draw = ImageDraw.Draw(img, 'RGBA')

    def to_px(point):  # mascot units to pixels, mascot centred on the canvas
        return ((256 + (point[0] - 100) * scale) * k, (262 + (point[1] - 107) * scale) * k)

    def dot(center, radius, color):
        cx, cy = to_px(center)
        r = radius * scale * k
        draw.ellipse([cx - r, cy - r, cx + r, cy + r], fill=rgba(color))

    def oval(center, rx, ry, color, alpha=1.0, angle=0):
        a = math.radians(angle)
        points = []
        for step in range(180):
            t = math.tau * step / 180
            px, py = rx * math.cos(t), ry * math.sin(t)
            points.append(to_px((center[0] + px * math.cos(a) - py * math.sin(a), center[1] + px * math.sin(a) + py * math.cos(a))))
        draw.polygon(points, fill=rgba(color, alpha))

    def stroke(d, width, color):
        for point in path_points(d, 220):
            dot(point, width / 2, color)

    draw.polygon([(x * k, y * k) for x, y in path_points(WAVE)], fill=rgba(ABYSS))
    for d, width in ARMS:
        stroke(d, width, BODY)
    for x, y in SUCKERS:
        dot((x, y), 2.6, SOFT)
    draw.polygon([to_px(p) for p in path_points(HEAD)], fill=rgba(BODY))
    oval((72, 50), 13, 8, '#FFFFFF', 0.38, -35)
    dot((131, 48), 5, SHADE)
    dot((141, 61), 3, SHADE)
    oval((63, 104), 8, 5, SHADE, 0.6)
    oval((137, 104), 8, 5, SHADE, 0.6)
    for cx, pupil, glint in EYES:
        oval((cx, 82), 15, 17, '#FFFFFF')
        dot((cx + pupil, 85), 8, INK)
        dot((cx + glint, 81), 3, '#FFFFFF')
    stroke(MOUTH, 4, INK)

    img = img.convert('RGBA')
    if rounded:
        mask = Image.new('L', img.size, 0)
        ImageDraw.Draw(mask).rounded_rectangle([0, 0, big - 1, big - 1], radius=round(big * 0.22), fill=255)
        img.putalpha(mask)
    return img.resize((size, size), Image.LANCZOS)


def svg():
    arms = ''.join(f'<path d="{d}" fill="none" stroke="{BODY}" stroke-width="{w}" stroke-linecap="round"/>' for d, w in ARMS)
    suckers = ''.join(f'<circle cx="{x}" cy="{y}" r="2.6" fill="{SOFT}"/>' for x, y in SUCKERS)
    eyes = ''.join(
        f'<ellipse cx="{cx}" cy="82" rx="15" ry="17" fill="#fff"/><circle cx="{cx + pupil}" cy="85" r="8" fill="{INK}"/>'
        f'<circle cx="{cx + glint}" cy="81" r="3" fill="#fff"/>'
        for cx, pupil, glint in EYES
    )
    return (
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">'
        '<clipPath id="c"><rect width="512" height="512" rx="112"/></clipPath><g clip-path="url(#c)">'
        f'<rect width="512" height="512" fill="{OCEAN}"/><path d="{WAVE}" fill="{ABYSS}"/>'
        '<g transform="translate(256 262) scale(2.4) translate(-100 -107)">'
        f'{arms}{suckers}<path d="{HEAD}" fill="{BODY}"/>'
        '<ellipse cx="72" cy="50" rx="13" ry="8" transform="rotate(-35 72 50)" fill="#fff" opacity=".38"/>'
        f'<circle cx="131" cy="48" r="5" fill="{SHADE}"/><circle cx="141" cy="61" r="3" fill="{SHADE}"/>'
        f'<ellipse cx="63" cy="104" rx="8" ry="5" fill="{SHADE}" opacity=".6"/>'
        f'<ellipse cx="137" cy="104" rx="8" ry="5" fill="{SHADE}" opacity=".6"/>'
        f'{eyes}<path d="{MOUTH}" fill="none" stroke="{INK}" stroke-width="4" stroke-linecap="round"/>'
        '</g></g></svg>\n'
    )


if __name__ == '__main__':
    out = ROOT / 'icons'
    out.mkdir(exist_ok=True)
    (out / 'icon.svg').write_text(svg(), encoding='utf-8')
    render(192, 2.4, rounded=True).save(out / 'icon-192.png', optimize=True)
    render(512, 2.4, rounded=True).save(out / 'icon-512.png', optimize=True)
    # Android crops maskable icons to its own shape: keep the octopus inside the central 80%.
    render(512, 2.05, rounded=False).save(out / 'maskable-512.png', optimize=True)
    print(f'{len(ARMS)} braços; ícones em {out}')
