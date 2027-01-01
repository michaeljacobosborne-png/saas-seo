import os, sys
sys.path.insert(0, os.environ.get('VOX_ENGINE', os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'vox-engine')))
from kit import *
fm = film(sys.argv, ['one', 'tag', 'out', 'snippet', 'allowed', 'nosnippet', 'stops', 'max-snippet', 'limits', 'plugin', 'source', 'free'], 'Source: Google Search Central, robots meta tag specifications.')
add = fm.add; bot = robot(); T = lambda i, f: at(fm, i, f)
hook(fm, 'One tag hides', 'your words.', 108)
add(page(480, 600), 290, C(1) - 30, -.2, anim='fade', dur=.1); add(bubble(470, 270, empty=True), 800, C(1) - 130, .4, anim='right'); add(pill('<meta>', fill=ORANGE, size=72), 300, C(1) + 30, T(1, .15)); add(stamp('BLANK', 110, rot=-7), 800, C(1) + 130, T(1, .6), anim='stamp')
c = C(2)
title(fm, 'A SNIPPET', 2, 120)
add(card(940, 420, lines=[(48, 44, 'yoursite.com', BOLD(44), MUTE), (48, 110, 'Your page title', BLACK(76), INK)], rot=0), 540, c - 300, T(2, .2), anim='up')
def snip(t):
    k = eo((t - T(2, .5)) / 1.0); im = Image.new('RGBA', (844, 130), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    for i, w in enumerate((820, 760, 560)): d.rounded_rectangle([0, i * 44, max(4, int(w * k)), i * 44 + 26], 12, fill=ORANGE)
    return [(im, 540, c2 - 190, 1, 1, 0)]
c2 = c; add(None, 0, 0, T(2, .5), anim='custom', fn=snip); add(pill('what Google may show', size=56), 540, c + 60, T(2, .7))
c = C(3)
add(code('YOUR PAGE SOURCE', [('<meta name="robots"', 0), (' content="nosnippet">', 1)]), 540, c - 560, T(3, .05), anim='drop'); add(door(0.0), 470, c - 60, T(3, .4), anim='up'); add(padlock(), 470, c - 50, T(3, .6), anim='stamp'); add(pill('AI Overviews', fill=ORANGE, size=54), 800, c - 200, T(3, .78)); add(pill('AI Mode', fill=ORANGE, size=54), 800, c - 60, T(3, .9))
c = C(4)
add(code('THE SOFTER ONE', [('<meta name="robots"', 0), (' content="max-snippet:50">', 1)]), 540, c - 540, T(4, .05), anim='drop')
def bar(t, c=c):
    k = 1 - .78 * eio((t - T(4, .65)) / .7); im = Image.new('RGBA', (900, 130), (0, 0, 0, 0)); d = ImageDraw.Draw(im); d.rounded_rectangle([4, 4, 895, 125], 24, fill=PAPER, outline=INK, width=8); d.rounded_rectangle([16, 16, 16 + int(868 * k), 113], 16, fill=ORANGE); return [(im, 540, c - 190, 1, 1, 0)]
add(None, 0, 0, T(4, .3), anim='custom', fn=bar); add(text_img('how much they can use', BOLD(64)), 540, c - 30, T(4, .5), anim='fade')
c = C(5)
add(label('MAYBE', 'You chose it', size=100), 540, c - 440, T(5, .05), anim='left'); add(label('OR MAYBE', 'An old plugin did', color=ORANGE, size=84, rot=1), 540, c - 100, T(5, .5), anim='right')
c = C(6); q = 'nosnippet'
def find(t):
    im = Image.new('RGBA', (900, 150), PAPER + (255,)); d = ImageDraw.Draw(im); d.rounded_rectangle([6, 6, 893, 143], 24, outline=ORANGE, width=8); d.text((40, 38), 'Find: ' + q[:int(len(q) * cl((t - T(6, .15)) / 1.2))], font=BOLD(60), fill=INK); return shadowed(im)
add(None, 540, c - 320, T(6, .03), anim='live', fn=find); add(check_card('View page source first', 860), 540, c - 110, T(6, .25), anim='right')
finish(fm, sys.argv)
