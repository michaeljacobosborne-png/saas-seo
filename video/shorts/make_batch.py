"""Render a batch of Shorts and put the finished videos, with their listings, in READY TO UPLOAD.
Usage: python make_batch.py <batch.json> <byline-video folder> [folder name ...]
Each Short needs shorts/<folder>/takes/beat_01..06.wav in byline-video and <folder>/scene.py beside this file."""
import json, os, re, shutil, subprocess, sys
from pathlib import Path
here = Path(__file__).resolve().parent
batch, base, only = json.load(open(sys.argv[1], encoding='utf-8')), Path(sys.argv[2]), sys.argv[3:]
eng = base / 'vox-engine'; env = {**os.environ, 'VOX_ENGINE': str(eng)}
shutil.copy(here / 'kit.py', eng / 'kit.py')
ready = base / 'READY TO UPLOAD' / batch['name']; ready.mkdir(parents=True, exist_ok=True)
run = lambda *a: subprocess.run([str(x) for x in a], check=True, env=env, stdout=subprocess.DEVNULL, stderr=subprocess.PIPE, text=True)
probe = lambda f, e: subprocess.run(['ffprobe', '-v', 'error', '-show_entries', e, '-of', 'csv=p=0', str(f)], capture_output=True, text=True).stdout.split()
for n, s in enumerate(batch['shorts'], batch['first_number']):
    if only and s['folder'] not in only: continue
    d = base / 'shorts' / s['folder']; d.mkdir(parents=True, exist_ok=True)
    if len(list((d / 'takes').glob('beat_0*.wav'))) != 6: print('SKIPPED, needs six takes:', s['folder']); continue
    for f in ('script.json', 'scene.py'): shutil.copy(here / s['folder'] / f, d / f)
    shutil.rmtree(d / 'frames', ignore_errors=True)
    try:
        run(sys.executable, eng / 'assemble_vo.py', d / 'takes', d)
        if s.get('clip_gap'): run(sys.executable, here / 'clip_gap.py', d, s['clip_gap'])
        run(sys.executable, eng / 'render_all.py', d / 'scene.py', d, 4)
        run(sys.executable, eng / 'music.py', d); run(sys.executable, eng / 'mix_encode.py', d)
    except subprocess.CalledProcessError as e: print('FAILED', s['folder'], (e.stderr or '')[-800:]); continue
    shutil.rmtree(d / 'frames', ignore_errors=True)
    name = f"{n:02d} - {re.sub(r'[<>:/|?*]', '', s['title']).replace(chr(34), '').replace(chr(92), '').strip('. ')}.mp4"
    for old in ready.glob(f'{n:02d} - *.mp4'): old.unlink()
    shutil.copy(d / 'out.mp4', ready / name)
    (d / 'listing.json').write_text(json.dumps({**s, 'file': name}, indent=1, ensure_ascii=False), encoding='utf-8')
    print('OK', name, *probe(d / 'out.mp4', 'format=duration'), 's', *probe(d / 'out.mp4', 'stream=width,height'))
