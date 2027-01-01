import json, sys, os
sys.path.insert(0, os.environ.get('VOX_ENGINE', os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'vox-engine')))  # folder holding engine.py
from kit import *
# argv: <short folder>/frames  stills|-  part  nparts ; seg.json sits in <short folder>
seg = json.load(open(os.path.join(os.path.dirname(os.path.abspath(sys.argv[1])), 'seg.json')))
RECENT, OLDER, NONE = 72, 17, 50        # freshness band, 139 sites assessed, 12 Nov 2026 run
TOTAL = RECENT + OLDER + NONE
assert TOTAL == 139
fm = Film(seg, {'machine', 'date', 'updated', 'seventy', 'two', 'seventeen', 'fifty', 'nothing', 'free'},
          'Byline study, 139 sites, 12 Nov 2026, engines 2026.16 and 2026.15. Readiness, not visibility.')
s1, s2, s3, s4, s5, s6 = fm.S; add = fm.add

# beat 1: the hook is on screen at frame 0; a robot reads the page and finds nothing
add(card(940, 330, lines=[(46, 40, 'Up to date?', BLACK(120), INK), (46, 180, 'Says who?', BLACK(120), ORANGE)], rot=-2), 540, 400, -0.2, anim='slam', dur=.22)
pg, _ = page_mock(540, 700)
add(shadowed(bordered(pad_img(pg, 10))), 340, 960, -0.2, anim='fade', dur=.1)
bot = robot()
def reader(t):
    k = eo((t - .5) / .6)
    return [(bot, 830 + 500 * (1 - k), 1040 + 10 * math.sin(t * 3), .95, 1, 4 * math.sin(t * 2))]
add(None, 0, 0, .5, anim='custom', fn=reader)
add(pill('No date found', fill=ORANGE, size=46), 800, 770, s1[0] + 3.2, anim='pop')

# beat 2: what a machine looks for
Y2 = 2350
code = Image.new('RGBA', (940, 470), INK + (255,)); d = ImageDraw.Draw(code)
d.text((40, 34), 'PAGE MARKUP', font=MONO(32), fill=ORANGE)
for i, (s, c) in enumerate([('"@type": "Article",', (176, 168, 154)), ('"headline": "...",', (176, 168, 154)),
                            ('"datePublished": "...",', PAPER), ('"dateModified": "..."', PAPER)]):
    d.text((40, 120 + i * 80), s, font=MONO(50), fill=c)
add(shadowed(code), 540, Y2 - 230, s2[0] + .1, anim='drop')
def marker(t):
    k = eo((t - s2[0] - 3.0) / .6)
    w = max(1, int(860 * k)); im = Image.new('RGBA', (w, 160), ORANGE + (95,))
    return [(im, 112 + w / 2, Y2 - 108, 1, 1, 0)]
add(None, 0, 0, s2[0] + 3.0, anim='custom', fn=marker)
add(stamp('THE DATE', 110, rot=-6), 640, Y2 + 200, s2[0] + 4.1, anim='stamp')

# beats 3 to 5: one dot per site, coloured in group by group
Y3 = 3800; COLS, STEP = 14, 64
def grid(t):
    im = Image.new('RGBA', (COLS * STEP, 10 * STEP), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    a = int(RECENT * eo((t - s3[0] - 2.4) / 1.2)); b = int(OLDER * eo((t - s4[0] - .2) / .8)); c = int(NONE * eo((t - s5[0] - .2) / 1.0))
    for i in range(TOTAL):
        x, y = (i % COLS) * STEP + 8, (i // COLS) * STEP + 8; box = [x, y, x + 46, y + 46]
        if i < RECENT: d.ellipse(box, fill=INK if i < a else (214, 206, 190), outline=INK, width=4)
        elif i < RECENT + OLDER: d.ellipse(box, fill=(150, 141, 126) if i - RECENT < b else (214, 206, 190), outline=INK, width=4)
        else: d.ellipse(box, fill=ORANGE if i - RECENT - OLDER < c else (214, 206, 190), outline=INK, width=4)
    return shadowed(im, off=(4, 7), blur=6, op=.25)
add(text_img('139 SITES CHECKED', BLACK(84), fill=INK), 540, Y3 - 600, s3[0] + .1, anim='slam', dur=.25)
add(None, 540, Y3 - 200, s3[0] + .3, anim='live', fn=grid)
def label(n, text, color, t0, t1):
    im = card(900, 190, lines=[(36, 14, str(n), BLACK(130), color), (270, 60, text, BOLD(56), INK)], taped=False, rot=-1)
    def fn(t):
        out = eo((t - t1) / .3) if t1 else 0
        return [(im, 540 - 1100 * out, Y3 + 235, back((t - t0) / .4), 1, 0)]
    add(None, 0, 0, t0, anim='custom', fn=fn)
label(RECENT, 'dated in 90 days', INK, s3[0] + 2.6, s4[0] - .1)
label(OLDER, 'had an older date', MUTE, s4[0] + .3, s5[0] - .1)
label(NONE, 'no usable date', ORANGE, s5[0] + .3, None)

# beat 6: the fix, then the free check
Y6 = 5400
fix, _ = text_page(800, 440, [('h', 'Your page title'), ('p', 1), ('p', 4), ('p', 3)])
add(shadowed(bordered(pad_img(fix, 8))), 540, Y6 - 260, s6[0] + .1, anim='left')
add(pill('Updated: today', fill=ORANGE, size=64), 640, Y6 - 90, s6[0] + 1.6, anim='pop')
add(card(940, 420, lines=[(48, 40, 'Byline.', SERIF(110), INK), (48, 190, 'Free check', BOLD(58), MUTE), (48, 262, 'bylineseo.com/geo-analyzer', BOLD(56), ORANGE)], rot=-1), 540, Y6 + 390, s6[0] + 4.0, anim='up', dur=.55)
fm.CAM = [(0, 960, 1.0), (s2[0] - .2, 960, 1.03), (s2[0] + .5, Y2 + 60, 1.0), (s3[0] - .1, Y2 + 80, 1.04),
          (s3[0] + .6, Y3 + 20, 1.0), (s5[0] + .1, Y3 + 20, 1.02), (s5[0] + .4, Y3 + 60, 1.08), (s6[0] - .1, Y3 + 60, 1.09),
          (s6[0] + .6, Y6 - 40, 1.0), (s6[0] + 3.6, Y6 - 20, 1.03), (s6[0] + 4.5, Y6 + 270, 1.0), (fm.DUR, Y6 + 275, 1.01)]
fm.run(sys.argv)
