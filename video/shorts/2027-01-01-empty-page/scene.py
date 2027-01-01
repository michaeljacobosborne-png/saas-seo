import os, sys
sys.path.insert(0, os.environ.get('VOX_ENGINE', os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'vox-engine')))
from kit import *
fm = film(sys.argv, ['great', 'empty', 'first', 'words', 'blank', 'shell', 'script', 'three', "couldn't", 'ten', 'seconds', 'source', 'free'],
          'Byline study, 148 sites, 12 Nov 2026, engines 2026.16 and 2026.15. Readiness, not visibility.')
s1, s2, s3, s4, s5, s6 = [s[0] for s in fm.S]; add = fm.add; bot = robot(); pg, bl = page(), blank()
hook(fm, 'Great page.', 'Or empty?')
add(pg, 285, C(1) - 30, -.2, anim='fade', dur=.1); add(bl, 800, C(1) - 30, .5, anim='right'); add(pill('you', size=50), 285, C(1) + 310, .9); add(pill('a crawler', fill=ORANGE, size=50), 800, C(1) + 310, s1 + 2.2)
bob(fm, bot, 800, C(1) + 20, s1 + 2.6, 1, .7)
c = C(2)
add(code('WHAT YOUR SERVER SENDS', [('<body>', 0), ('  <h1>Your words</h1>', 1), ('</body>', 0)]), 540, c - 560, s2 + .3, anim='left')
add(code('OR THIS', [('<body>', 0), ('  <div></div>', 1), ('  <script src="app.js">', 1), ('</body>', 0)]), 540, c - 130, s2 + 3.6, anim='right')
add(stamp('NO WORDS', 104, rot=-6), 600, c + 190, s2 + 5.6, anim='stamp')
c = C(3); src = page_mock(480, 620)[0]; emp = page_mock(480, 620)[0]; ImageDraw.Draw(emp).rectangle([0, 56, 480, 620], fill=PAPER)
def fill(t):
    h = int(56 + 564 * eio((t - s3 - .9) / 1.6)); im = emp.copy(); im.paste(src.crop((0, 0, 480, h)), (0, 0)); return shadowed(bordered(pad_img(im, 10)))
add(text_img('SCRIPT RUNS?', BLACK(100)), 540, c - 660, s3 + .1, anim='slam', dur=.25)
add(None, 285, c - 230, s3 + .2, anim='live', fn=fill); add(bl, 800, c - 230, s3 + .4, anim='right'); bob(fm, bot, 800, c - 180, s3 + 3.0, 1, .75)
add(pill('browser: yes', size=48), 285, c + 140, s3 + 1.6); add(pill('crawler: no', fill=ORANGE, size=48), 800, c + 140, s3 + 3.8)
c = C(4)
add(text_img('148 SITES CHECKED', BLACK(84)), 540, c - 660, s4 + .1, anim='slam', dur=.25); dots(fm, 148, [(3, ORANGE, s4 + 1.6, .5)], 540, c - 310, s4 + .3, step=50)
add(big('3', 'empty before the script'), 540, c + 90, s4 + 1.8, anim='left'); add(stamp('NO SCORE', 100, rot=-5), 600, c + 270, s4 + 6.6, anim='stamp')
c = C(5)
add(card(940, 180, lines=[(44, 40, 'View page source', BLACK(84), INK)], rot=-1), 540, c - 640, s5 + .1, anim='drop')
add(code('PAGE SOURCE', [('<html>', 0), ('<head> ... </head>', 0), ('<body>', 0), ('  ?', 1), ('</body>', 0)]), 540, c - 270, s5 + .8, anim='up')
q = 'Your first sentence'
def find(t):
    im = Image.new('RGBA', (900, 140), PAPER + (255,)); d = ImageDraw.Draw(im); d.rounded_rectangle([6, 6, 893, 133], 24, outline=ORANGE, width=8)
    d.text((40, 36), 'Find: ' + q[:int(len(q) * cl((t - s5 - 2.6) / 1.5))], font=BOLD(56), fill=INK); return shadowed(im)
add(None, 540, c + 120, s5 + 2.3, anim='live', fn=find); add(stamp('10 SECONDS', 80, rot=-5), 760, c + 270, s5 + 4.2, anim='stamp')
c = C(6)
add(check_card('Sentence found: good'), 540, c - 430, s6 + .2, anim='left'); add(big('0', 'matches: may go unseen', w=940, size=130), 540, c - 200, s6 + 1.0, anim='right')
finish(fm, sys.argv)
