import os, sys
sys.path.insert(0, os.environ.get('VOX_ENGINE', os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'vox-engine')))
from kit import *
fm = film(sys.argv, ['nothing', 'line', 'break', 'strict', 'parse', 'error', 'whole', 'fail', 'gone', 'testing', 'validator', 'free'], 'Source: RFC 8259, the JSON standard: raw line breaks are not allowed inside a string.')
add = fm.add; bot = robot(); T = lambda i, f: at(fm, i, f)
hook(fm, 'One line break.', 'Schema gone.', 100)
def js(bad): return code('SCHEMA', [('{ "@type": "Organization",', 0), ('  "name": "Acme' if bad else '  "name": "Acme Ltd",', 1)] + ([('Ltd",', 1)] if bad else []) + [('  "logo": "...",', 0), ('  "sameAs": [ ... ] }', 0)], w=920, size=44)
bad = js(1)
add(bad, 540, C(1) - 125, -.2, anim='fade', dur=.1); add(stamp('COUNTS FOR NOTHING', 76, rot=-6), 540, C(1) + 255, T(1, .5), anim='stamp')
c = C(2)
title(fm, 'JSON IS STRICT', 2, 104); add(check_card('Every quote closed', 800), 540, c - 400, T(2, .35), anim='left'); add(check_card('Every comma right', 800), 540, c - 210, T(2, .48), anim='right'); add(stamp('OR IT FAILS', 120, rot=-6), 540, c + 60, T(2, .8), anim='stamp')
c = C(3)
add(bad, 540, c - 380, T(3, .05), anim='left'); add(pill('you: looks fine', size=58), 330, c + 20, T(3, .5)); add(pill('parser: error', fill=ORANGE, size=58), 720, c + 160, T(3, .75))
c = C(4)
for i, (t, x, y) in enumerate((('name', 290, -560), ('logo', 790, -560), ('address', 290, -290), ('profiles', 790, -290))):
    im = card(420, 200, lines=[(44, 50, t, BLACK(80), INK)], rot=1 - 2 * (i % 2)); t0, t1 = T(4, .05 + i * .03), T(4, .3 if i == 0 else .5 + i * .1)
    def fall(t, im=im, x=x, y=y, t0=t0, t1=t1, c=c): k = cl((t - t1) / .7); return [(im, x, c + y + 900 * k * k, back((t - t0) / .4), 1 - cl(k * 1.6 - .6), 30 * k)]
    add(None, 0, 0, t0, anim='custom', fn=fall)
add(stamp('ALL GONE', 130, rot=-6), 540, c - 60, T(4, .9), anim='stamp')
c = C(5)
add(page(540, 680), 340, c - 210, T(5, .03), anim='left'); add(pill('looks fine', size=60), 800, c - 420, T(5, .3)); add(pill('test it', fill=ORANGE, size=72), 800, c - 180, T(5, .75)); 
c = C(6)
add(check_card('Run a schema validator', 860), 540, c - 320, T(6, .08), anim='left'); add(check_card('Fix it, run it again', 860), 540, c - 130, T(6, .25), anim='right')
finish(fm, sys.argv)
