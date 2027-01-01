import os, sys
sys.path.insert(0, os.environ.get('VOX_ENGINE', os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'vox-engine')))
from kit import *
fm = film(sys.argv, ['label', 'tag', 'chatgpt.com', 'analytics', 'search', 'clicks', 'never', 'free'], 'Source: OpenAI help, Publishers and Developers FAQ.')
add = fm.add; bot = robot(); T = lambda i, f: at(fm, i, f)
hook(fm, 'ChatGPT labels', 'your visitors.', 108)
bob(fm, bot, 300, C(1) - 120, -.2, 1, 1.0); add(card(460, 300, lines=[(40, 36, 'VISITOR', MONO(38), MUTE), (40, 100, 'from', BOLD(50), INK), (40, 170, 'ChatGPT', BLACK(84), ORANGE)], rot=2), 780, C(1) - 110, .3, anim='right'); add(pill('did you know?', size=60), 540, C(1) + 200, T(1, .6))
c = C(2)
add(code('THE LINK THEY CLICK', [('yoursite.com/guide', 0), ('?utm_source=chatgpt.com', 1)], w=960), 540, c - 430, T(2, .15), anim='drop'); add(pill('the tag', fill=ORANGE, size=76), 540, c - 130, T(2, .65)); add(page(360, 300), 540, c + 130, T(2, .4), anim='up')
c = C(3)
title(fm, 'IN YOUR ANALYTICS', 3, 84)
for i, (t, w) in enumerate((('google', 720), ('direct', 520), ('chatgpt.com', 240))):
    b = Image.new('RGBA', (w, 90), (ORANGE if i == 2 else INK) + (255,)); y = c - 400 + i * 220; im = text_img(t, BOLD(54)); add(im, 90 + im.width / 2, y - 78, T(3, .1 + i * .15), anim='fade'); add(shadowed(b), 90 + w / 2, y, T(3, .15 + i * .15), anim='left')
add(pill('example', size=44), 870, c + 180, T(3, .2))
c = C(4); q = 'chatgpt.com'
def find(t):
    im = Image.new('RGBA', (900, 150), PAPER + (255,)); d = ImageDraw.Draw(im); d.rounded_rectangle([6, 6, 893, 143], 24, outline=ORANGE, width=8); d.text((40, 38), 'Find: ' + q[:int(len(q) * cl((t - T(4, .35)) / 1.2))], font=BOLD(60), fill=INK); return shadowed(im)
add(text_img('TRAFFIC SOURCES', BLACK(96)), 540, c - 560, T(4, .05), anim='slam', dur=.25); add(None, 540, c - 320, T(4, .15), anim='live', fn=find); add(stamp("THAT'S IT", 130, rot=-6), 540, c - 20, T(4, .8), anim='stamp')
c = C(5)
add(label('COUNTED', 'Clicked your link', size=84), 540, c - 440, T(5, .05), anim='left'); add(label('NOT COUNTED', 'Only saw your name', color=ORANGE, size=80, rot=1), 540, c - 120, T(5, .45), anim='right')
c = C(6)
add(check_card('Check your sources today', 880), 540, c - 260, T(6, .03), anim='left')
finish(fm, sys.argv)
