"""Generates the original dish illustrations, app icons and mock menu JSON.
Run from the project root: python3 tools/generate-assets.py  (icons need Pillow)."""
import json, math, random
from pathlib import Path
from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parent.parent / 'src' / 'assets'

def c(x, y, r, fill, extra=''):
    return f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{r:.0f}" fill="{fill}" {extra}/>'

def ring(n, radius, cx=200, cy=150, offset=0.0):
    for i in range(n):
        a = offset + 2 * math.pi * i / n
        yield cx + radius * math.cos(a), cy + radius * math.sin(a)

def scatter(n, radius, size, fill, cx=200, cy=150):
    out = ''
    for _ in range(n):
        a, d = random.random() * 6.283, math.sqrt(random.random()) * radius
        out += c(cx + d * math.cos(a), cy + d * math.sin(a), size, fill)
    return out

def plate(rim='#ffffff', inner='#f4efe8'):
    return c(204, 160, 122, '#000', 'opacity=".10"') + c(200, 150, 122, rim) + c(200, 150, 101, inner)

def momo(color, sauce):
    s = plate()
    for x, y in list(ring(6, 65, offset=.3)):
        s += f'<g transform="translate({x:.0f} {y:.0f})">' + c(0, 0, 31, color, 'stroke="#d9b98a" stroke-width="3"')
        for px, py in ring(6, 17, 0, 0):
            s += f'<path d="M0 0Q{px*.3:.0f} {py:.0f} {px:.0f} {py:.0f}" stroke="#d9b98a" stroke-width="3" fill="none"/>'
        s += c(0, 0, 5, '#d9b98a') + '</g>'
    return s + c(200, 150, 27, '#fff') + c(200, 150, 21, sauce)

def soup(broth, extra):
    s = plate('#33414f', broth)
    return s + extra()

def noodles(base, strand):
    s = plate() + c(200, 150, 82, base)
    for _ in range(48):
        x, y = 200 + random.uniform(-58, 58), 150 + random.uniform(-52, 52)
        s += f'<path d="M{x-22:.0f} {y:.0f}q14 {random.randint(-24,24)} 28 0t24 {random.randint(-8,8)}" stroke="{strand}" stroke-width="5" stroke-linecap="round" fill="none"/>'
    return s + scatter(16, 62, 7, '#4f9a44') + scatter(12, 62, 6, '#e8742c') + scatter(8, 55, 8, '#a9552f')

def rice(base, grain, bits):
    s = plate() + c(200, 150, 84, base) + scatter(420, 80, 3, grain)
    for col, n in bits:
        s += scatter(n, 66, 8, col)
    return s

def pizza(toppings):
    s = c(206, 160, 124, '#000', 'opacity=".12"') + c(200, 150, 124, '#d99a45') + c(200, 150, 108, '#c8402b') + c(200, 150, 100, '#f6cb5b')
    for col, size, n in toppings:
        for x, y in list(ring(n, 66, offset=size)) + list(ring(max(n // 2, 3), 28, offset=size * 2)):
            s += c(x, y, size, col)
    for a in range(0, 180, 45):
        s += f'<line x1="72" y1="150" x2="328" y2="150" stroke="#b9772f" stroke-width="2" transform="rotate({a} 200 150)"/>'
    return s

def burger(patty):
    return ('<ellipse cx="200" cy="258" rx="128" ry="14" fill="#000" opacity=".14"/>'
            '<rect x="88" y="208" width="224" height="42" rx="20" fill="#dd9a46"/>'
            f'<rect x="80" y="172" width="240" height="40" rx="19" fill="{patty}"/>'
            '<path d="M90 162h220l-30 30-30-22-40 26-42-26-44 22z" fill="#ffc83d"/>'
            '<path d="M78 156q20-18 40 0t41 0 41 0 41 0 41 0 40 0v14H78z" fill="#5ea843"/>'
            '<rect x="90" y="136" width="220" height="18" rx="9" fill="#d8432f"/>'
            '<path d="M84 136C84 28 316 28 316 136z" fill="#e8a552"/>'
            + ''.join(f'<ellipse cx="{x}" cy="{y}" rx="6" ry="3" fill="#fff3d6"/>' for x, y in [(150,82),(188,66),(226,74),(258,100),(170,106),(212,98),(130,112)]))

def fries():
    s = '<ellipse cx="200" cy="262" rx="100" ry="12" fill="#000" opacity=".14"/>'
    for i in range(22):
        x = 128 + i * 6.6
        s += f'<rect x="{x:.0f}" y="{random.randint(38,92)}" width="13" height="130" rx="3" fill="{["#f6c445","#eeb32e","#fbd35f"][i%3]}" transform="rotate({random.randint(-13,13)} {x:.0f} 170)"/>'
    return s + '<path d="M112 140q88 44 176 0l-24 122H136z" fill="#d8432f"/>' + c(200, 212, 24, '#fff')

def wings():
    s = plate()
    for x, y in [(160,120),(240,116),(150,190),(232,186),(198,148)]:
        s += f'<g transform="translate({x} {y}) rotate({random.randint(-50,50)})"><rect x="20" y="-6" width="34" height="12" rx="6" fill="#f7ecd9"/><ellipse rx="36" ry="25" fill="#b5491f"/><ellipse cx="-6" cy="-7" rx="20" ry="10" fill="#d4652c"/></g>'
    return s + scatter(30, 75, 2, '#fff3d6')

def skewers():
    s = plate()
    for dy in (-42, 6, 54):
        s += f'<line x1="92" y1="{150+dy}" x2="312" y2="{138+dy}" stroke="#9b7447" stroke-width="5"/>'
        for i, col in enumerate(['#f0a63a','#4f9a44','#f0a63a','#b8435e','#f0a63a']):
            s += f'<rect x="{118+i*33}" y="{130+dy-i*2}" width="29" height="34" rx="7" fill="{col}"/>'
    return s

def brownie():
    return (plate() + '<path d="M128 130l78-34 70 34-72 36z" fill="#6b3a22"/><path d="M128 130l76 36v50l-76-36z" fill="#4a2616"/>'
            '<path d="M276 130l-72 36v50l72-36z" fill="#58301c"/>' + c(204, 118, 32, '#fdf3d8') + '<path d="M180 108q24 30 50 4" stroke="#3b1d0f" stroke-width="6" fill="none"/>')

def jamun():
    s = plate('#c9d2da', '#c9d2da') + c(200, 150, 96, '#e9a63c')
    for x, y in [(168,122),(232,122),(168,180),(232,180)]:
        s += c(x, y, 31, '#7a3315') + c(x-9, y-10, 8, '#b5642f')
    return s + scatter(18, 70, 3, '#8fc46b')

def glass(liquid, foam, garnish):
    return ('<ellipse cx="200" cy="270" rx="74" ry="11" fill="#000" opacity=".14"/>'
            '<line x1="222" y1="24" x2="196" y2="150" stroke="#d8432f" stroke-width="10" stroke-linecap="round"/>'
            '<path d="M132 70h136l-18 192q-2 8-10 8h-80q-8 0-10-8z" fill="#fff" opacity=".85"/>'
            f'<path d="M139 98h122l-15 160h-92z" fill="{liquid}"/><ellipse cx="200" cy="98" rx="61" ry="11" fill="{foam}"/>'
            + c(266, 76, 27, garnish) + c(266, 76, 19, '#fff', 'opacity=".45"'))

def mug():
    return ('<ellipse cx="200" cy="258" rx="130" ry="18" fill="#000" opacity=".12"/><ellipse cx="200" cy="245" rx="120" ry="22" fill="#fff"/>'
            '<path d="M258 126q62-4 46 46-10 30-58 30" stroke="#fff" stroke-width="18" fill="none"/>'
            '<path d="M126 108h148v80q-4 56-74 56t-74-56z" fill="#fff"/><ellipse cx="200" cy="108" rx="74" ry="20" fill="#e9e2d8"/>'
            '<ellipse cx="200" cy="110" rx="63" ry="15" fill="#a9683a"/><path d="M200 118q-34-12-14-16t14 6q-6-10 14-6t-14 16" fill="#f3dcc0"/>'
            '<path d="M172 82q-18-22 0-42M210 80q-18-22 0-42" stroke="#b9a999" stroke-width="7" stroke-linecap="round" fill="none"/>')

ART = {
    'steam-momo': (lambda: momo('#f9ecd2', '#d8432f'), '#ffe3c2'),
    'jhol-momo': (lambda: soup('#e07a2f', lambda: ''.join(c(x, y, 27, '#f9ecd2', 'stroke="#d9b98a" stroke-width="4"') + c(x, y, 6, '#d9b98a') for x, y in ring(5, 55)) + scatter(30, 80, 3, '#4f9a44')), '#ffd9c4'),
    'fried-momo': (lambda: momo('#e9b45c', '#8fbf4d'), '#fdeab8'),
    'margherita': (lambda: pizza([('#fdf6e3', 17, 6), ('#3f8f3f', 9, 8)]), '#dcefd2'),
    'pepperoni': (lambda: pizza([('#b3261e', 17, 8)]), '#ffd9d2'),
    'veggie-pizza': (lambda: pizza([('#3f8f3f', 11, 7), ('#3b2a45', 8, 9), ('#e8742c', 7, 6)]), '#e4f0d4'),
    'chicken-burger': (lambda: burger('#c9752f'), '#ffe4b8'),
    'veg-burger': (lambda: burger('#8a6b2e'), '#e3efcd'),
    'chowmein': (lambda: noodles('#d9a54a', '#f2cd6f'), '#ffe8c7'),
    'thukpa': (lambda: soup('#c9772f', lambda: ''.join(f'<path d="M{130+i*4} {100+i*9}q35 30 70 0t60 6" stroke="#f4d98e" stroke-width="6" fill="none"/>' for i in range(10)) + scatter(18, 66, 9, '#4f9a44') + scatter(10, 60, 10, '#a9552f')), '#fbe0cc'),
    'biryani': (lambda: rice('#e6a53a', '#fbe7a6', [('#a9552f', 9), ('#4f9a44', 8), ('#fff', 4)]), '#fde7b0'),
    'fried-rice': (lambda: rice('#e9d9a8', '#fffaf0', [('#4f9a44', 14), ('#e8742c', 14), ('#f6cb3b', 10)]), '#e8efd0'),
    'paneer-tikka': (skewers, '#ffe2c6'),
    'wings': (wings, '#ffdccc'),
    'fries': (fries, '#fff0bd'),
    'brownie': (brownie, '#f1e0d3'),
    'gulab-jamun': (jamun, '#f8e3c4'),
    'mango-lassi': (lambda: glass('#f7b32b', '#ffd977', '#f08a24'), '#fff0c4'),
    'lemon-soda': (lambda: glass('#cfe86a', '#eef7b8', '#9ccc3c'), '#e9f5cf'),
    'coffee': (mug, '#eadfd3'),
}
for name, (draw, bg) in ART.items():
    random.seed(name)
    (ROOT / 'food' / f'{name}.svg').write_text(
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice"><rect width="400" height="300" fill="{bg}"/>{draw()}</svg>')

SIZE = lambda extra: [{'id': 'regular', 'name': 'Regular', 'price': 0}, {'id': 'large', 'name': 'Large', 'price': extra}]
PIZZA_X = [{'id': 'cheese', 'name': 'Extra cheese', 'price': 90}, {'id': 'olives', 'name': 'Olives', 'price': 60}, {'id': 'jalapeno', 'name': 'Jalapeños', 'price': 50}]
BURGER_X = [{'id': 'cheese', 'name': 'Cheese slice', 'price': 50}, {'id': 'egg', 'name': 'Fried egg', 'price': 60}]
MOMO_X = [{'id': 'achar', 'name': 'Extra achar', 'price': 30}, {'id': 'soup', 'name': 'Side soup', 'price': 60}]

def item(i, cat, name, price, desc, veg, rating, mins, popular=False, sizes=None, addons=None, spicy=False):
    return dict(id=i, categoryId=cat, name=name, price=price, description=desc, image=f'assets/food/{i}.svg', veg=veg, spicy=spicy,
                rating=rating, prepMinutes=mins, popular=popular, sizes=sizes or [], addons=addons or [])

menu = {
    'categories': [
        {'id': 'momo', 'name': 'Momo', 'image': 'assets/food/steam-momo.svg'},
        {'id': 'pizza', 'name': 'Pizza', 'image': 'assets/food/pepperoni.svg'},
        {'id': 'burgers', 'name': 'Burgers', 'image': 'assets/food/chicken-burger.svg'},
        {'id': 'mains', 'name': 'Noodles & Rice', 'image': 'assets/food/chowmein.svg'},
        {'id': 'starters', 'name': 'Starters', 'image': 'assets/food/fries.svg'},
        {'id': 'desserts', 'name': 'Desserts', 'image': 'assets/food/brownie.svg'},
        {'id': 'drinks', 'name': 'Drinks', 'image': 'assets/food/mango-lassi.svg'},
    ],
    'items': [
        item('steam-momo', 'momo', 'Chicken Steam Momo', 220, 'Ten hand-folded dumplings with minced chicken, served with tomato-sesame achar.', False, 4.8, 15, True, addons=MOMO_X),
        item('jhol-momo', 'momo', 'Jhol Momo', 250, 'Chicken momo in a warm, tangy sesame and tomato broth.', False, 4.7, 18, True, addons=MOMO_X, spicy=True),
        item('fried-momo', 'momo', 'Veg Fried Momo', 200, 'Crisp golden dumplings filled with cabbage, carrot and paneer.', True, 4.5, 16, addons=MOMO_X),
        item('margherita', 'pizza', 'Margherita', 420, 'Tomato, mozzarella and fresh basil on a thin hand-stretched base.', True, 4.6, 20, sizes=SIZE(220), addons=PIZZA_X),
        item('pepperoni', 'pizza', 'Chicken Pepperoni', 540, 'Loaded with chicken pepperoni and a double layer of mozzarella.', False, 4.8, 22, True, SIZE(260), PIZZA_X),
        item('veggie-pizza', 'pizza', 'Garden Veggie', 480, 'Capsicum, onion, olives and mushroom with herbed tomato sauce.', True, 4.4, 22, sizes=SIZE(230), addons=PIZZA_X),
        item('chicken-burger', 'burgers', 'Crispy Chicken Burger', 350, 'Crunchy chicken thigh, cheddar, lettuce and house mayo in a toasted bun.', False, 4.7, 15, True, addons=BURGER_X),
        item('veg-burger', 'burgers', 'Veggie Crunch Burger', 290, 'Spiced potato-pea patty with fresh salad and mint mayo.', True, 4.3, 14, addons=BURGER_X),
        item('chowmein', 'mains', 'Chicken Chowmein', 230, 'Wok-tossed noodles with chicken and crunchy vegetables.', False, 4.5, 14, spicy=True),
        item('thukpa', 'mains', 'Himalayan Thukpa', 260, 'Hearty noodle soup with chicken, greens and warming spices.', False, 4.6, 18),
        item('biryani', 'mains', 'Chicken Biryani', 390, 'Fragrant basmati layered with spiced chicken, served with raita.', False, 4.8, 25, True, spicy=True),
        item('fried-rice', 'mains', 'Veg Fried Rice', 220, 'Smoky fried rice with seasonal vegetables and spring onion.', True, 4.3, 14),
        item('paneer-tikka', 'starters', 'Paneer Tikka', 340, 'Char-grilled paneer, peppers and onion in a yoghurt marinade.', True, 4.6, 20, spicy=True),
        item('wings', 'starters', 'Smoky Chicken Wings', 380, 'Six wings glazed in a sticky smoked chilli sauce.', False, 4.7, 20, spicy=True),
        item('fries', 'starters', 'Masala Fries', 180, 'Crisp fries dusted with our house masala.', True, 4.4, 10),
        item('brownie', 'desserts', 'Brownie with Ice Cream', 260, 'Warm chocolate brownie topped with vanilla ice cream.', True, 4.8, 8, True),
        item('gulab-jamun', 'desserts', 'Gulab Jamun', 150, 'Four soft milk dumplings soaked in cardamom syrup.', True, 4.6, 5),
        item('mango-lassi', 'drinks', 'Mango Lassi', 170, 'Thick yoghurt drink blended with ripe mango.', True, 4.7, 5),
        item('lemon-soda', 'drinks', 'Fresh Lemon Soda', 120, 'Sweet, salted or mixed — tell us in the note.', True, 4.4, 4),
        item('coffee', 'drinks', 'Café Latte', 180, 'Double shot of Himalayan arabica with steamed milk.', True, 4.5, 6),
    ],
}
(ROOT / 'data' / 'menu.json').write_text(json.dumps(menu, indent=2, ensure_ascii=False))

# App icons: a bowl with steam (content kept inside the maskable safe zone)
big = Image.new('RGB', (1024, 1024), '#e8552d')
d = ImageDraw.Draw(big)
d.pieslice((232, 262, 792, 822), 0, 180, fill='#ffffff')
d.rounded_rectangle((212, 516, 812, 574), 29, fill='#ffffff')
for x in (382, 512, 642):
    pts = [(x + 26 * math.sin(t / 30 * 2 * math.pi), 250 + t * 7) for t in range(31)]
    d.line(pts, fill='#ffd9a0', width=36, joint='curve')
for s in (72, 96, 128, 144, 152, 192, 384, 512):
    big.resize((s, s), Image.LANCZOS).save(ROOT / 'icons' / f'icon-{s}x{s}.png')
big.resize((64, 64), Image.LANCZOS).save(ROOT.parent / 'favicon.ico')
