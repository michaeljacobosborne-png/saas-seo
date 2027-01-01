import os, sys
sys.path.insert(0, os.environ.get('VOX_ENGINE', os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'vox-engine')))
from kit import *
fm = film(sys.argv, ['reddit', 'right', 'half', 'fell', 'ninety', 'four', 'rose', 'eighty', 'six', 'neither', 'which', 'engine'], 'Source: Otterly.AI, 1 Oct 2026. Share of each engine’s citations, Jul to Sep 2026.')
add = fm.add; bot = robot(); T = lambda i, f: at(fm, i, f)
hook(fm, 'Get on Reddit?', 'Then this.', 108)
add(card(700, 440, lines=[(50, 44, 'THE ADVICE', MONO(36), MUTE), (50, 130, 'Get on', BLACK(110), INK), (50, 260, 'Reddit', BLACK(130), ORANGE)], rot=2), 420, C(1) - 90, -.2, anim='fade', dur=.1); bob(fm, bot, 860, C(1) + 130, .3, 1, .8)
said(fm, 'Drupal Association', 'Everyone rushed to Reddit. Then its AI citation share dropped sharply.', 'From SEO to GEO: What Changes, What Doesn\'t. Paraphrased.')
c = C(2)
add(check_card('The lesson: right', 800), 540, c - 380, T(2, .05), anim='left'); add(card(800, 240, lines=[(48, 60, 'Half the story', BLACK(92), ORANGE)], rot=-1), 540, c - 120, T(2, .45), anim='right')
def chart(name, v0, v1, n, col, i, f0, f1):
    c = C(i)
    def fn(t):
        k = eio((t - T(i, f0)) / 1.2); h = int(v0 + (v1 - v0) * k); im = Image.new('RGBA', (900, 620), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
        d.rectangle([330, 610 - h, 570, 610], fill=col, outline=INK, width=8); d.line([(60, 612), (840, 612)], fill=INK, width=10); return shadowed(im)
    add(text_img(name, BLACK(110)), 540, c - 640, T(i, .05), anim='slam', dur=.25); add(None, 540, c - 230, T(i, .1), anim='live', fn=fn); add(pill(n, size=120), 540, c - 330, T(i, f1), anim='stamp'); add(pill('Reddit share of citations', size=52), 540, c + 190, T(i, .2))
chart('ChatGPT', 540, 32, 'DOWN 94%', INK, 3, .5, .8); chart('Perplexity', 270, 502, 'UP 86%', ORANGE, 4, .4, .7)
c = C(5)
add(label('CHATGPT', 'Down 94%', size=92), 540, c - 560, T(5, 0), anim='left'); add(label('PERPLEXITY', 'Up 86%', color=ORANGE, size=92, rot=1), 540, c - 260, T(5, .1), anim='right'); add(stamp('AVERAGE = NEITHER', 84, rot=-5), 540, c + 60, T(5, .5), anim='stamp')
c = C(6)
add(qbubble('Our AI number is up.', 740), 420, c - 400, T(6, .05), anim='left'); add(pill('Which engine?', fill=ORANGE, size=84), 620, c - 120, T(6, .6))
finish(fm, sys.argv, end_at=T(6, 1) + .1)
