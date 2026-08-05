"""
Gera imagens placeholder coloridas (com a paleta da marca Super Kids) para
todas as fotos usadas no site. Basta rodar `python3 scripts/generate-placeholders.py`
e depois substituir os arquivos gerados em /public/images pelas fotos reais
do salão, mantendo os MESMOS NOMES DE ARQUIVO (ou atualizando lib/config.ts).
"""
from PIL import Image, ImageDraw, ImageFont
import os
import math

BASE = os.path.join(os.path.dirname(__file__), "..", "public", "images")
os.makedirs(BASE, exist_ok=True)
os.makedirs(os.path.join(BASE, "equipe"), exist_ok=True)

BLUE = (45, 169, 255)
BLUE_DARK = (20, 137, 222)
YELLOW = (255, 211, 42)
RED = (255, 59, 48)
WHITE = (255, 255, 255)
INK = (23, 59, 82)

def font(size):
    paths = [
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
        "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
    ]
    for p in paths:
        if os.path.exists(p):
            return ImageFont.truetype(p, size)
    return ImageFont.load_default()

def gradient_bg(w, h, c1, c2):
    img = Image.new("RGB", (w, h), c1)
    draw = ImageDraw.Draw(img)
    for y in range(h):
        t = y / h
        r = int(c1[0] + (c2[0] - c1[0]) * t)
        g = int(c1[1] + (c2[1] - c1[1]) * t)
        b = int(c1[2] + (c2[2] - c1[2]) * t)
        draw.line([(0, y), (w, y)], fill=(r, g, b))
    return img

def add_confetti(draw, w, h, seed_shapes=24):
    import random
    random.seed(42)
    colors = [WHITE, YELLOW, RED]
    for _ in range(seed_shapes):
        x = random.randint(0, w)
        y = random.randint(0, h)
        r = random.randint(6, 16)
        color = random.choice(colors)
        shape = random.choice(["circle", "star", "rect"])
        if shape == "circle":
            draw.ellipse([x - r, y - r, x + r, y + r], fill=color)
        elif shape == "rect":
            draw.rectangle([x - r, y - r, x + r, y + r], fill=color)
        else:
            pts = []
            for i in range(10):
                angle = math.pi / 5 * i
                rad = r if i % 2 == 0 else r / 2.2
                pts.append((x + rad * math.sin(angle), y - rad * math.cos(angle)))
            draw.polygon(pts, fill=color)

def make_placeholder(filename, w, h, label, c1=BLUE, c2=BLUE_DARK, confetti=True):
    img = gradient_bg(w, h, c1, c2)
    draw = ImageDraw.Draw(img)
    if confetti:
        add_confetti(draw, w, h)
    f = font(max(20, w // 18))
    f_small = font(max(14, w // 34))
    text = label
    bbox = draw.textbbox((0, 0), text, font=f)
    tw, th = bbox[2] - bbox[0], bbox[3] - bbox[1]
    draw.text(((w - tw) / 2, (h - th) / 2 - 10), text, fill=WHITE, font=f)
    sub = "Substitua por foto real"
    bbox2 = draw.textbbox((0, 0), sub, font=f_small)
    sw, sh = bbox2[2] - bbox2[0], bbox2[3] - bbox2[1]
    draw.text(((w - sw) / 2, (h - th) / 2 + th + 6), sub, fill=(255, 255, 255, 200), font=f_small)
    img.save(os.path.join(BASE, filename), quality=85)
    print("gerado:", filename)

# Hero
make_placeholder("hero-salao.jpg", 1600, 1000, "Super Kids Salão Infantil", BLUE, BLUE_DARK)
# OG image
make_placeholder("og-cover.jpg", 1200, 630, "Super Kids Salão Infantil", BLUE, RED)
# Galeria
gallery_colors = [
    (BLUE, BLUE_DARK), (RED, (200, 40, 35)), (YELLOW, (230, 180, 20)),
    (BLUE_DARK, INK), (BLUE, RED), (YELLOW, RED),
]
for i in range(1, 7):
    c1, c2 = gallery_colors[(i - 1) % len(gallery_colors)]
    make_placeholder(f"galeria-{i}.jpg", 900, 700, f"Espaço Super Kids {i}", c1, c2)
# Cartão fidelidade
make_placeholder("cartao-fidelidade.jpg", 1000, 640, "Cartão Fidelidade", YELLOW, RED, confetti=True)
# Equipe
for slug, name in [("tio-ed", "Tio Ed"), ("tio-augusto", "Tio Augusto"), ("tio-ale", "Tio Alê")]:
    make_placeholder(f"equipe/{slug}.jpg", 600, 700, name, BLUE, RED)

print("Todas as imagens placeholder foram geradas em /public/images")
