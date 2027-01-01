import os, sys
sys.path.insert(0, os.environ.get('VOX_ENGINE', os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'vox-engine')))
from kit import *
fm = film(sys.argv, ['three', 'claudebot', 'claude-searchbot', 'claude-user', 'train', 'search', 'asks', 'names', 'free'], 'Source: Anthropic support, how site owners can block its crawlers.')
add = fm.add; bot = robot(); T = lambda i, f: at(fm, i, f)
hook(fm, 'Claude has', 'three bots.', 124)
for i in range(3): bob(fm, bot, 210 + i * 330, C(1) - 60, -.2 if i == 0 else .2 + i * .25, 1 - 2 * (i % 2), .78)
add(pill('not one', fill=ORANGE, size=76), 540, C(1) + 230, T(1, .25))
def job(i, head, name, what):
    c = C(i); add(text_img(head, BLACK(120)), 540, c - 610, T(i, .05), anim='slam', dur=.25); bob(fm, bot, 540, c - 360, T(i, .1), 1 - 2 * (i % 2), .9); add(label('NAME IN ROBOTS.TXT', name, size=80), 540, c - 60, T(i, .25), anim='left'); add(pill(what, fill=ORANGE, size=58), 540, c + 170, T(i, .6))
job(2, 'JOB ONE', 'ClaudeBot', 'collects training pages'); job(3, 'JOB TWO', 'Claude-SearchBot', 'indexes for search'); job(4, 'JOB THREE', 'Claude-User', 'visits when someone asks')
c = C(5)
add(code('ROBOTS.TXT', [('User-agent: ClaudeBot', 1), ('Disallow: /', 1), ('', 0), ('User-agent: Claude-SearchBot', 0), ('Allow: /', 0), ('', 0), ('User-agent: Claude-User', 0), ('Allow: /', 0)]), 540, c - 330, T(5, .1), anim='drop'); add(pill('training: no', fill=ORANGE, size=58), 300, c + 160, T(5, .6)); add(pill('the rest: yes', size=58), 760, c + 160, T(5, .8))
c = C(6)
add(check_card('Read your robots.txt', 800), 540, c - 320, T(6, .05), anim='left'); add(check_card('Look for all three names', 860), 540, c - 130, T(6, .25), anim='right')
finish(fm, sys.argv)
