# Shared helpers for batch Shorts: loads seg.json, fixes captions, sets the camera and the closing card.
from engine import *
import engine
engine.WORLD_H = 12600                          # room between beats, so no beat shows at the edge of another
_bg = engine.make_bg
engine.make_bg = lambda: _bg(((120, 'r'), (2100, 'l'), (3500, 'r'), (5100, 'l'), (6500, 'r'), (8100, 'l'), (9300, 'r'), (10800, 'l')))
class Film(engine.Film):
    def cam(self, t):               # zoom in a touch so the sideways sway never passes the paper's edge
        y, z = super().cam(t); return y, z * 1.014
    def scaled(self, img, s):       # keep the source image with its copy, so a reused id never returns an old frame
        k = (id(img), round(s, 3)); hit = self.scale_cache.get(k)
        if hit and hit[0] is img: return hit[1]
        if len(self.scale_cache) > 120: self.scale_cache.clear()
        out = img.resize((max(1, int(img.width * s)), max(1, int(img.height * s))), Image.BICUBIC)
        self.scale_cache[k] = (img, out); return out
WRITTEN = [('twenty twenty three', '2023'), ('Chat G P T dot com', 'chatgpt.com'), ('Chat G P T User', 'ChatGPT-User'), ('Claude Search Bot', 'Claude-SearchBot'), ('Claude Bot', 'ClaudeBot'), ('Claude User', 'Claude-User'),
           ('no index', 'noindex'), ('No index', 'noindex'), ('last mod', 'lastmod'), ('F A Q', 'FAQ'), ('Chat G P T', 'ChatGPT'), ('L L M S dot txt', 'llms.txt'), ('Google Extended', 'Google-Extended'), ('no snippet', 'nosnippet'), ('max snippet', 'max-snippet'),
           ('Jason', 'JSON'), ('Spark Toro', 'SparkToro'), ('Open AI ', 'OpenAI '), ('O A I Search Bot', 'OAI-SearchBot'), ('G P T Bot', 'GPTBot'), ('Open AI.', 'OpenAI.'), ('robots dot txt', 'robots.txt'),
           ('a four oh four', 'a 404'), ('a five hundred.', 'a 500.'), ('a hundred and thirty nine', '139'), ('a hundred and forty eight', '148'),
           ('a hundred and thirty eight', '138')]
SHIFT = 0                                       # 1 when a clip slot sits between beats 1 and 2
def C(i): return 960 + 1500 * (i - 1 + (SHIFT if i > 1 else 0))          # camera centre of beat i; keep art between C-800 and C+330
def film(argv, keys, src):
    seg = json.load(open(os.path.join(os.path.dirname(os.path.abspath(argv[1])), 'seg.json'), encoding='utf-8'))
    global SHIFT; SHIFT = 1 if 'clip' in seg else 0
    for a, b in WRITTEN: seg['text'] = [t.replace(a, b) for t in seg['text']]
    fm = Film(seg, {k.lower() for k in keys}, src); fm.CLIP = seg.get('clip'); assert fm.SRC.width <= 1000, 'source line is too wide'
    return fm
def hook(fm, a, b, size=112):
    w = int(max(BLACK(size).getlength(a), BLACK(size).getlength(b))) + 100
    fm.add(card(w, 330, lines=[(48, 40, a, BLACK(size), INK), (48, 178, b, BLACK(size), ORANGE)], rot=-2), 540, C(1) - 560, -0.2, anim='slam', dur=.22)
def code(title, lines, w=940, size=46):
    im = Image.new('RGBA', (w, 130 + 76 * len(lines)), INK + (255,)); d = ImageDraw.Draw(im)
    d.text((40, 32), title, font=MONO(30), fill=ORANGE)
    for i, (s, hot) in enumerate(lines): d.text((40, 104 + 76 * i), s, font=MONO(size), fill=PAPER if hot else (176, 168, 154))
    return shadowed(im)
def big(n, text, color=ORANGE, w=900, size=150):
    nw = int(BLACK(size).getlength(n))
    return card(w, 220, lines=[(40, 18, n, BLACK(size), color), (40 + nw + 36, 80, text, BOLD(52), INK)], taped=False, rot=-1)
def page(w=480, h=620): return shadowed(bordered(pad_img(page_mock(w, h)[0], 10)))
def blank(w=480, h=620):
    im = Image.new('RGBA', (w, h), PAPER + (255,)); d = ImageDraw.Draw(im); d.rectangle([0, 0, w, 56], fill=(226, 219, 204))
    for i, c in enumerate([(205, 90, 70), (230, 180, 60), (120, 170, 90)]): d.ellipse([20 + i * 34, 18, 40 + i * 34, 38], fill=c)
    return shadowed(bordered(pad_img(grain(im, 5), 10)))
def bob(fm, img, x, y, t0, side=1, s=.9):
    def fn(t):
        k = eo((t - t0) / .6); return [(img, x + side * 800 * (1 - k), y + 10 * math.sin(t * 3), s, 1, 4 * math.sin(t * 2))]
    fm.add(None, 0, 0, t0, anim='custom', fn=fn)
def dots(fm, total, groups, x, y, t0, cols=14, step=60):
    """groups: [(count, colour, start time, seconds)]; the rest stay pale."""
    rows = -(-total // cols)
    def fn(t):
        im = Image.new('RGBA', (cols * step, rows * step), (0, 0, 0, 0)); d = ImageDraw.Draw(im); fill = []
        for n, c, a, dd in groups: k = int(n * eo((t - a) / dd)) if t > a else 0; fill += [c] * k + [None] * (n - k)
        for i in range(total):
            q = ((i % cols) * step + 8, (i // cols) * step + 8); c = fill[i] if i < len(fill) else None
            d.ellipse([q[0], q[1], q[0] + step - 18, q[1] + step - 18], fill=c or (214, 206, 190), outline=INK, width=4)
        return shadowed(im, off=(4, 7), blur=6, op=.25)
    fm.add(None, x, y, t0, anim='live', fn=fn)
def finish(fm, argv, same=(), end_at=None):
    """Glide from beat to beat, then drop to the free-check card. same: beats that stay on the beat before."""
    S = fm.S; y = [C(1)]
    for i in range(2, 7): y.append(y[-1] if i in same else C(i))
    t_end = end_at or S[5][0] + (S[5][1] - S[5][0]) * .5; yc = y[5] + 1200
    fm.add(card(940, 420, lines=[(48, 40, 'Byline.', SERIF(110), INK), (48, 190, 'Free check', BOLD(58), MUTE), (48, 262, 'bylineseo.com/geo-analyzer', BOLD(56), ORANGE)], rot=-1), 540, yc, t_end + .1, anim='up', dur=.55)
    k = [(0, y[0], 1.0)]
    if fm.CLIP: k += [(fm.CLIP[0] - .1, y[0] + 10, 1.03), (fm.CLIP[0] + .5, 2460, 1.0)]; y[0] = 2460
    for i in range(1, 6): k += [(S[i][0] - .2, y[i - 1] + 10, 1.03), (S[i][0] + .5, y[i], 1.0 if y[i] != y[i - 1] else 1.05)]
    fm.CAM = k + [(t_end - .1, y[5] + 10, 1.02), (t_end + .7, yc - 60, 1.0), (fm.DUR, yc - 55, 1.01)]
    fm.run(argv)

def at(fm, i, f): a, b = fm.S[i - 1]; return a + (b - a) * f    # moment f (0 to 1) of beat i's own voice line
def label(head, text, w=900, color=INK, size=72, rot=-1):
    return card(w, 250, lines=[(44, 34, head, MONO(34), ORANGE), (44, 105, text, BLACK(size), color)], rot=rot)
def title(fm, text, i, size=92, y=-640): fm.add(text_img(text, BLACK(size)), 540, C(i) + y, at(fm, i, 0) + .1, anim='slam', dur=.25)

def said(fm, channel, text, credit):
    """The clip slot as a paper card: what the speaker argued, in our words, with the channel credited."""
    t0 = fm.CLIP[0]; f = BLACK(76); lines = ['']
    for w in text.split():
        if f.getlength(lines[-1] + ' ' + w) > 820: lines.append(w)
        else: lines[-1] = (lines[-1] + ' ' + w).strip()
    h = 190 + 92 * len(lines)
    im = card(960, h, lines=[(56, 44, 'THEIR POINT, IN OUR WORDS', MONO(32), ORANGE)] + [(56, 112 + 92 * i, l, f, INK) for i, l in enumerate(lines)], rot=-1)
    fm.add(im, 540, 2460 - 300, t0 + .15, anim='drop'); fm.add(pill(channel, fill=ORANGE, size=54), 540, 2460 - 300 + h / 2 + 70, t0 + .7)
    rows = ['']
    for w in credit.split():
        if MED(30).getlength(rows[-1] + ' ' + w) > 900: rows.append(w)
        else: rows[-1] = (rows[-1] + ' ' + w).strip()
    for i, r in enumerate(rows): fm.add(text_img(r, MED(30), fill=MUTE), 540, 2460 - 300 + h / 2 + 150 + 42 * i, t0 + .9, anim='fade')

def bubble(w=560, h=300, empty=False):
    """engine's answer bubble, with lines that fit its width; empty leaves the words out."""
    im = Image.new('RGBA', (w, h + 50), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    d.rounded_rectangle([0, 0, w, h], 34, fill=INK); d.polygon([(80, h - 2), (150, h - 2), (70, h + 48)], fill=INK)
    d.text((36, 28), 'AI ANSWER', font=MONO(30), fill=ORANGE)
    if not empty:
        for i, f in enumerate((.96, .88, .98, .6)):
            if 92 + i * 40 + 18 < h - 20: d.rounded_rectangle([36, 92 + i * 40, 36 + int((w - 72) * f), 110 + i * 40], 9, fill=(120, 114, 106))
    return shadowed(im)

_cap = Film.caption_img
def _fit(self, words):
    im = _cap(self, words)
    if im.width > 960: im = im.resize((960, int(im.height * 960 / im.width)), Image.LANCZOS)     # long captions shrink to keep a margin
    return im
Film.caption_img = _fit
