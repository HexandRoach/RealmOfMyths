#!/usr/bin/env python3
"""Draws the Realm of Myths icon (pixel art) and writes every size the desktop and Android builds need."""
import os, random
from PIL import Image, ImageDraw

def draw64():
    S = 64
    im = Image.new('RGBA', (S, S), (0, 0, 0, 0))
    px = im.load()
    def lerp(a, b, t): return tuple(int(a[i] + (b[i] - a[i]) * t) for i in range(3))
    for y in range(S):
        c = lerp((58, 28, 106), (14, 8, 32), y / (S - 1))
        for x in range(S): px[x, y] = c + (255,)
    r = random.Random(7)
    for _ in range(26):
        x, y = r.randrange(3, 61), r.randrange(3, 34)
        px[x, y] = (255, 246, 220, 255) if r.random() < .6 else (190, 170, 240, 255)
    d = ImageDraw.Draw(im)
    # moon with soft halo
    for rad, a in ((11, 40), (9, 70)):
        halo = Image.new('RGBA', (S, S), (0, 0, 0, 0)); hd = ImageDraw.Draw(halo)
        hd.ellipse((47 - rad, 15 - rad, 47 + rad, 15 + rad), fill=(255, 238, 190, a)); im.alpha_composite(halo)
    d.ellipse((41, 9, 53, 21), fill=(244, 234, 208, 255))
    for cx, cy in ((44, 12), (49, 16), (46, 18)): d.point((cx, cy), fill=(170, 150, 130, 255))
    # mountains
    d.polygon([(0, 50), (10, 42), (18, 47), (28, 38), (38, 46), (48, 40), (58, 47), (64, 44), (64, 64), (0, 64)], fill=(12, 7, 24, 255))
    # temple ruins on the ridge
    for x in (6, 10, 14): d.rectangle((x, 43, x + 1, 50), fill=(24, 14, 44, 255))
    d.polygon([(4, 43), (11, 39), (18, 43)], fill=(24, 14, 44, 255))
    # portal ring
    for rx, ry, col in ((17, 20, (74, 44, 130)), (15, 18, (150, 100, 220)), (12, 15, (210, 170, 255)), (11, 14, (18, 10, 40))):
        d.ellipse((32 - rx, 34 - ry, 32 + rx, 34 + ry), fill=col + (255,))
    rr = random.Random(3)
    for _ in range(46):
        x, y = rr.randrange(22, 43), rr.randrange(22, 47)
        if ((x - 32) / 10.5) ** 2 + ((y - 34) / 13.5) ** 2 < 1: px[x, y] = (120, 230, 255, 255) if rr.random() < .5 else (170, 120, 255, 255)
    # sword
    d.polygon([(32, 8), (35, 13), (35, 38), (29, 38), (29, 13)], fill=(232, 238, 248, 255))
    d.rectangle((32, 10, 32, 37), fill=(255, 255, 255, 255)); d.rectangle((34, 14, 34, 37), fill=(150, 160, 185, 255))
    d.rectangle((24, 38, 40, 40), fill=(232, 194, 90, 255)); d.rectangle((24, 38, 40, 38), fill=(255, 232, 150, 255))
    d.rectangle((31, 41, 33, 48), fill=(120, 70, 34, 255)); d.rectangle((30, 49, 34, 51), fill=(232, 194, 90, 255))
    # rounded mask and gold rim
    mask = Image.new('L', (S, S), 0); ImageDraw.Draw(mask).rounded_rectangle((0, 0, S - 1, S - 1), radius=13, fill=255)
    rim = Image.new('RGBA', (S, S), (0, 0, 0, 0)); ImageDraw.Draw(rim).rounded_rectangle((0, 0, S - 1, S - 1), radius=13, outline=(232, 194, 90, 255), width=2)
    out = Image.new('RGBA', (S, S), (0, 0, 0, 0)); out.paste(im, (0, 0), mask); out.alpha_composite(rim)
    return out

def save(img, path, size):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    img.resize((size, size), Image.NEAREST).save(path)

if __name__ == '__main__':
    base = draw64()
    save(base, 'desktop/icon.png', 256)
    save(base, 'desktop/build/icon.png', 512)
    big = base.resize((256, 256), Image.NEAREST)
    big.save('desktop/build/icon.ico', sizes=[(16, 16), (24, 24), (32, 32), (48, 48), (64, 64), (128, 128), (256, 256)])
    for name, size in (('mdpi', 48), ('hdpi', 72), ('xhdpi', 96), ('xxhdpi', 144), ('xxxhdpi', 192)):
        save(base, 'res/mipmap-%s/ic_launcher.png' % name, size)
    print('icons written')
