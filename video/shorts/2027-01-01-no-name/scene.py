import os, sys
sys.path.insert(0, os.environ.get('VOX_ENGINE', os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'vox-engine')))
from kit import *
fm = film(sys.argv, ['quote', 'name', 'out', 'one', 'paragraph', 'seventy', 'eight', 'fourteen', 'we', 'our', 'us', 'anyone', 'claim', 'free'],
          'Byline study, 148 sites, 12 Nov 2026, engines 2026.16 and 2026.15. Readiness, not visibility.')
s1, s2, s3, s4, s5, s6 = [s[0] for s in fm.S]; add = fm.add
hook(fm, 'Quoted by AI.', 'Not named.', 108)
pg, blocks = page_mock(480, 680); add(shadowed(bordered(pad_img(pg, 10))), 290, C(1) - 10, -.2, anim='fade', dur=.1); add(bubble(480, 270), 810, C(1) - 200, .5, anim='right')
b0, b1 = blocks[2]; piece = shadowed(bordered(pad_img(pg.crop((26, b0, 454, b1)).convert('RGBA'), 8), 7))
def fly(t):
    k = eio((t - 1.5) / 1.2); return [(piece, 290 + 520 * k, (C(1) - 350 + (b0 + b1) / 2) * (1 - k) + (C(1) - 200) * k - 120 * math.sin(k * math.pi), 1, 1, -6 * math.sin(k * math.pi))]
add(None, 0, 0, 1.5, anim='custom', fn=fly); add(pill('Source: ?', fill=ORANGE, size=60), 810, C(1) + 50, s1 + 3.0)
c = C(2)
para = text_page(840, 330, [('p', 6)])[0]; add(shadowed(bordered(pad_img(para, 8))), 540, c - 230, s2 + .1, anim='up')
def gone(txt, x, y, tin, tout, dx):
    im = pill(txt, size=54)
    add(None, 0, 0, tin, anim='custom', fn=lambda t: [(im, x + dx * 1000 * eio((t - tout) / .6), y, back((t - tin) / .4), 1, 25 * dx * eio((t - tout) / .6))])
gone('Logo', 230, c - 560, s2 + .2, s2 + 3.5, -1); gone('Menu', 500, c - 560, s2 + .3, s2 + 4.6, 1); gone('Page title', 810, c - 560, s2 + .4, s2 + 5.6, 1)
add(stamp('WHO IS THIS?', 104, rot=-6), 540, c + 130, s2 + 7.9, anim='stamp')
c = C(3)
add(text_img('148 SITES CHECKED', BLACK(84)), 540, c - 660, s3 + .1, anim='slam', dur=.25); dots(fm, 148, [(78, INK, s3 + 1.8, 1.4), (14, ORANGE, s4 + .2, .8)], 540, c - 270, s3 + .3, step=54)
a, b = big('78', 'name themselves often', INK, 940), big('14+', 'name in no section', ORANGE, 940)
add(None, 0, 0, s3 + 2.2, anim='custom', fn=lambda t, c=c: [(a, 540 - 1100 * eo((t - s4 + .1) / .3), c + 170, back((t - s3 - 2.2) / .4), 1, 0)]); add(b, 540, c + 170, s4 + .3, anim='right')
c = C(5)
for i, (w, x, y, r) in enumerate((('We', 290, -500, -4), ('Our', 760, -400, 3), ('Us', 400, -150, -2))): add(card(430, 260, lines=[(50, 20, w, BLACK(170), INK)], rot=r), x, c + y, s5 + .5 + i * .55, anim='drop')
add(stamp('COULD BE ANYONE', 84, rot=-5), 540, c + 170, s5 + 5.0, anim='stamp')
c = C(6); old, new = pill('We', size=66), pill('Your name', fill=ORANGE, size=66)
add(card(900, 420, lines=[(60, 250, 'cut setup to one day.', BOLD(72), INK)], rot=0), 540, c - 330, s6 + .1, anim='up')
add(None, 0, 0, s6 + .4, anim='custom', fn=lambda t: [(old, 240, c - 380 - 500 * eio((t - s6 - 1.3) / .5), 1, 1 - cl((t - s6 - 1.5) / .3), 20 * eio((t - s6 - 1.3) / .5))] + ([(new, 360, c - 380, back((t - s6 - 1.6) / .4), 1, 0)] if t > s6 + 1.6 else []))
finish(fm, sys.argv, same=(4,))
