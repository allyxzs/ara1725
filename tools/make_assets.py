#!/usr/bin/env python3
"""Generate print.png and demo.gif (PIL only, offline, deterministic)."""
import math, os
from PIL import Image, ImageDraw, ImageFont
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
ACCENT = "#34d399"; ACCENT2 = "#facc15"; BG = "#04140e"; TITLE = 'ARA 1725 · Padel Tactics Board'; SUB = 'Glass court walls'; CARDS = [('POINTS WON', '69%'), ('BOTH AT NET', '75%'), ('WALL PLAY', '67%')]; HERO = "glass"
def font(size, bold=False):
    p = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf" if bold else "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"
    return ImageFont.truetype(p, size) if os.path.exists(p) else ImageFont.load_default()
def hx(c): return tuple(int(c[i:i+2], 16) for i in (1, 3, 5))
def frame(t=0.0):
    W, H = 1200, 750
    img = Image.new("RGB", (W, H), hx(BG)); d = ImageDraw.Draw(img, "RGBA")
    for y in range(H):
        f = y / H; d.line([(0, y), (W, y)], fill=tuple(int(hx(BG)[i] + 26 * f) for i in range(3)))
    d.ellipse([-200, -240, 440, 300], fill=hx(ACCENT) + (52,))
    d.ellipse([840, 430, 1380, 920], fill=hx(ACCENT2) + (42,))
    d.rounded_rectangle([48, 36, 620, 92], 28, fill=(255, 255, 255, 18), outline=(255, 255, 255, 45))
    d.text((72, 50), TITLE, font=font(25, True), fill=(240, 248, 255))
    for i, lab in enumerate(["EN", "PT", "ES"]):
        x = 930 + i * 72
        d.rounded_rectangle([x, 36, x + 60, 92], 28, fill=hx(ACCENT) if i == 0 else (255, 255, 255, 20))
        d.text((x + 16, 52), lab, font=font(20, True), fill=(8, 12, 16) if i == 0 else (225, 240, 250))
    d.text((52, 118), SUB, font=font(30, True), fill=(242, 250, 255))
    d.rounded_rectangle([48, 180, 700, 690], 32, fill=(255, 255, 255, 15), outline=hx(ACCENT) + (140,), width=2)
    hero(d, t)
    for i, (lab, val) in enumerate(CARDS):
        y = 180 + i * 132
        d.rounded_rectangle([732, y, 1152, y + 112], 28, fill=(255, 255, 255, 17), outline=(255, 255, 255, 45))
        d.text((762, y + 18), lab, font=font(19, True), fill=hx(ACCENT))
        d.text((762, y + 48), val, font=font(38, True), fill=(255, 255, 255))
    d.rounded_rectangle([732, 576, 1152, 690], 28, fill=hx(ACCENT) + (36,), outline=hx(ACCENT) + (150,))
    d.text((762, 600), "127.0.0.1 · EN / PT / ES", font=font(23, True), fill=(240, 250, 255))
    d.text((762, 640), "local · private · offline", font=font(20), fill=(205, 225, 240))
    return img
def hero(d, t):
    # glass padel court, net, lob arc
    d.rounded_rectangle([100, 260, 650, 640], 20, fill=(52, 211, 153, 36), outline=(236, 253, 245, 235), width=5)
    d.rectangle([100, 260, 238, 640], fill=(34, 211, 238, 46))
    d.rectangle([512, 260, 650, 640], fill=(34, 211, 238, 46))
    for x in (238, 512):
        d.line([(x, 260), (x, 640)], fill=(34, 211, 238, 210), width=4)
    d.rectangle([368, 248, 382, 652], fill=hx(ACCENT2))
    pts = [(150 + i * 11, 580 - int(300 * math.sin(i / 44 * math.pi)) - int(12 * t)) for i in range(45)]
    for i in range(0, 44, 2):
        d.line([pts[i], pts[i + 1]], fill=hx(ACCENT2), width=6)
    bx, by = pts[-1]
    d.ellipse([bx - 16, by - 16, bx + 16, by + 16], fill=(217, 249, 157), outline=(54, 83, 20), width=4)
    for (x, y, c) in [(320, 360, ACCENT), (320, 540, ACCENT), (440, 360, "#f472b6"), (545, 540, "#f472b6")]:
        d.ellipse([x - 22, y - 22, x + 22, y + 22], fill=hx(c))
    d.text((122, 288), "GLASS", font=font(22, True), fill=(159, 216, 187))
    d.text((540, 288), "GLASS", font=font(22, True), fill=(159, 216, 187))

def main():
    os.makedirs(os.path.join(ROOT, "assets"), exist_ok=True)
    frame(0.35).save(os.path.join(ROOT, "assets", "print.png"))
    frames = [frame(i / 11) for i in range(12)]
    frames[0].save(os.path.join(ROOT, "assets", "demo.gif"), save_all=True, append_images=frames[1:], duration=140, loop=0)
    print("assets ok")
if __name__ == "__main__": main()
