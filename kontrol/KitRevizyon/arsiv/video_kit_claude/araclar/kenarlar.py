"""Dört kenardaki kesintisiz koyu şeritleri tara. Kasıtlı son kararmayı hariç tut."""
import json
import subprocess
import sys

import numpy as np


def scan(path):
    info = json.loads(subprocess.check_output([
        'ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries',
        'stream=width,height,nb_frames,r_frame_rate', '-of', 'json', path
    ]))['streams'][0]
    w, h = info['width'], info['height']
    num, den = map(int, info['r_frame_rate'].split('/'))
    fps, total = num / den, int(info['nb_frames'])
    # Dış 48 pikseli ayrı al. Kenardan içeri geçerken görülen düz, karanlık
    # şeridi yumuşak gölge ve reklamın altındaki doğal kararmadan ayır.
    filt = (f'extractplanes=y,split=4[a][b][c][d];'
            f'[a]crop={w}:48:0:0,pad={h}:48[t];'
            f'[b]crop={w}:48:0:{h-48},vflip,pad={h}:48[bm];'
            f'[c]crop=48:{h}:0:0,transpose=1[l];'
            f'[d]crop=48:{h}:{w-48}:0,transpose=2[r];'
            '[t][bm][l][r]vstack=inputs=4')
    hits = [[], [], [], []]
    n = 0
    with subprocess.Popen(['ffmpeg','-v','error','-i',path,'-an','-vf',filt,
                           '-vsync','0','-pix_fmt','gray','-f','rawvideo','-'],
                          stdout=subprocess.PIPE) as proc:
        while True:
            frame = proc.stdout.read(4*48*h)
            if not frame:
                break
            edges = np.frombuffer(frame,np.uint8).reshape(4,48,h)
            for i, width in enumerate((w,w,h,h)):
                edge = edges[i,:,:width]
                if edge[0].mean() > 34:
                    continue
                levels = edge.mean(axis=1)
                dark = levels[0] < 19 and levels[0] + 3 < levels.max()
                seam = levels[0] < 34 and edge[0].std() < 4 and np.diff(levels).max() > 6
                if (dark or seam) and n < total - .3*fps:
                    hits[i].append(n)
            n += 1
        if proc.wait() or n != total:
            raise RuntimeError(f'Video eksik okundu ({n}/{total})')
    print(f'{path} / {n} kare / {w}x{h} / {fps:g} fps')
    for name, rows in zip(('ust','alt','sol','sag'), hits):
        print(name, len(rows), 'kare', f'ilk {rows[0]/fps:.2f} sn' if rows else '')
    return any(hits)


if __name__ == '__main__':
    sys.exit(int(any([scan(path) for path in sys.argv[1:]])))
