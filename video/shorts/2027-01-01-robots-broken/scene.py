import os, sys
sys.path.insert(0, os.environ.get('VOX_ENGINE', os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'vox-engine')))
from kit import *
fm = film(sys.argv, ['fine', 'stay', 'out', 'robots.txt', 'fails', 'missing', 'everything', '404', '500', 'off', 'limits', 'opposite', 'free'],
          'Source: RFC 9309, the robots.txt standard, sections 2.3.1.3 and 2.3.1.4.')
s1, s2, s3, s4, s5, s6 = [s[0] for s in fm.S]; add = fm.add; bot = robot()
hook(fm, 'Site looks', 'fine. It isn\'t.', 104)
add(page(480, 600), 310, C(1) - 10, -.2, anim='fade', dur=.1); bob(fm, bot, 800, C(1), .3); add(stamp('KEEP OUT', 112, rot=-8), 420, C(1) + 30, s1 + 2.6, anim='stamp')
c = C(2)
url = 'yoursite.com/robots.txt'
def typed(t):
    im = Image.new('RGBA', (960, 150), PAPER + (255,)); d = ImageDraw.Draw(im); d.rounded_rectangle([20, 20, 940, 130], 55, fill=(236, 230, 216), outline=INK, width=6)
    n = int(len(url) * cl((t - s2 - .5) / 1.8)); d.text((60, 44), url[:n], font=BOLD(56), fill=INK); return shadowed(im)
add(None, 540, c - 600, s2 + .1, anim='live', fn=typed); bob(fm, bot, 540, c - 260, s2 + 2.4, -1, 1.0)
add(qbubble('May I come in?', 560), 640, c + 60, s2 + 3.6); add(pill('asks this first', fill=ORANGE, size=50), 540, c + 230, s2 + 4.6)
c = C(3); dop, dcl = door(1.0), door(0.0)
add(card(560, 290, lines=[(50, 20, '404', BLACK(200), INK)], rot=-2), 540, c - 620, s3 + .1, anim='drop'); add(pill('file is missing', size=48), 540, c - 420, s3 + 1.2)
add(dop, 460, c - 50, s3 + 2.2, anim='up'); add(stamp('COME IN', 100, rot=-6), 720, c + 180, s3 + 4.2, anim='stamp')
c = C(4)
add(card(560, 290, lines=[(50, 20, '500', BLACK(200), ORANGE)], rot=2), 540, c - 620, s4 + .1, anim='drop'); add(pill('server error', size=48), 540, c - 420, s4 + 1.2)
def shut(t, c=c):
    k = 1 - eio((t - s4 - 3.0) / .7); q = round(k * 8) / 8
    if q not in shut.c: shut.c[q] = door(q)
    return [(shut.c[q], 540 + 90 * q, c - 40, 1, cl((t - s4 - 2.0) * 4), 0)]
shut.c = {}; add(None, 0, 0, s4 + 2.0, anim='custom', fn=shut)
add(padlock(), 480, c - 30, s4 + 4.0, anim='stamp'); add(pill('All off limits', fill=ORANGE, size=78), 540, c + 250, s4 + 5.2)
c = C(5)
for x, n, col, t0 in ((280, '404', INK, .1), (800, '500', ORANGE, .5)):
    add(card(450, 360, lines=[(36, 36, 'robots.txt', MONO(36), MUTE), (36, 120, 'Could not', BLACK(68), INK), (36, 200, 'load', BLACK(68), INK)], rot=-1 if x < 500 else 1), x, c - 510, s5 + t0, anim='left' if x < 500 else 'right')
    add(card(330, 160, lines=[(36, 16, n, BLACK(100), col)], taped=False), x, c - 200, s5 + 2.4 + t0, anim='pop')
add(pill('come in', size=56), 280, c + 10, s5 + 3.6); add(pill('stay out', fill=ORANGE, size=56), 800, c + 10, s5 + 4.0); add(text_img('OPPOSITE ANSWERS', BLACK(82)), 540, c + 200, s5 + 4.6, anim='slam', dur=.25)
c = C(6)
add(card(900, 200, lines=[(44, 56, 'yoursite.com/robots.txt', BOLD(66), INK)], rot=-1), 540, c - 470, s6 + .1, anim='drop'); add(check_card('It loads'), 540, c - 240, s6 + 1.2, anim='left'); add(check_card('It says what you meant'), 540, c - 60, s6 + 2.0, anim='right')
finish(fm, sys.argv)
