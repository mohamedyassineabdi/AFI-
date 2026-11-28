"""Turn a video into the homepage hero's scroll-driven frame sequence.

Usage (from the project root):
    py -3.12 tools/make_hero_frames.py path/to/factory.mp4
    py -3.12 tools/make_hero_frames.py clip.mp4 --start 0.5 --end 9.5 --mobile-focus 0.65

Writes redesign/public/animation/factory/{desktop,mobile}/frame-0001.webp ... and manifest.json.
The homepage switches from the drawn placeholder to these frames on the next reload.
Requires ffmpeg and ffprobe on PATH (e.g. `winget install Gyan.FFmpeg`).
"""
import argparse
import json
import shutil
import subprocess
import sys
import tempfile
import time
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DEFAULT_OUT = ROOT / 'redesign' / 'public' / 'animation' / 'factory'
DEFAULT_BOUNDS = [0, 0.18, 0.4, 0.78, 1]


def tool(name):
    path = shutil.which(name)
    if not path:
        sys.exit(f'{name} not found on PATH. Install ffmpeg (for example: winget install Gyan.FFmpeg).')
    return path


def probe(ffprobe, video):
    result = subprocess.run([ffprobe, '-v', 'error', '-select_streams', 'v:0',
                             '-show_entries', 'stream=width,height:format=duration', '-of', 'json', str(video)],
                            capture_output=True, text=True, check=False)
    if result.returncode != 0:
        sys.exit('Cannot read the video: ' + result.stderr.strip())
    info = json.loads(result.stdout)
    stream = (info.get('streams') or [{}])[0]
    width, height = int(stream.get('width') or 0), int(stream.get('height') or 0)
    duration = float((info.get('format') or {}).get('duration') or 0)
    if not width or not height or duration <= 0:
        sys.exit('The file has no usable video stream.')
    return width, height, duration


def extract(ffmpeg, video, start, end, frames, filters, quality, target):
    target.mkdir(parents=True)
    fps = frames / (end - start)
    command = [ffmpeg, '-hide_banner', '-loglevel', 'error', '-ss', f'{start:.3f}', '-to', f'{end:.3f}', '-i', str(video),
               '-vf', f'fps={fps:.6f},{filters}', '-frames:v', str(frames), '-an',
               '-c:v', 'libwebp', '-quality', str(quality), '-compression_level', '6', str(target / 'frame-%04d.webp')]
    result = subprocess.run(command, capture_output=True, text=True, check=False)
    if result.returncode != 0:
        sys.exit('ffmpeg failed: ' + result.stderr.strip())
    return len(list(target.glob('frame-*.webp')))


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument('video', type=Path)
    parser.add_argument('--frames', type=int, default=150, help='number of frames (default 150)')
    parser.add_argument('--start', type=float, default=0.0, help='first second to use (trim intros)')
    parser.add_argument('--end', type=float, help='last second to use (default: end of video)')
    parser.add_argument('--width', type=int, default=1600, help='maximum desktop frame width; smaller videos are never upscaled (default 1600)')
    parser.add_argument('--mobile-focus', type=float, default=0.62,
                        help='horizontal centre of the portrait crop, 0 = left edge, 1 = right edge (default 0.62)')
    parser.add_argument('--quality', type=int, default=70, help='WebP quality 1-100 (default 70)')
    parser.add_argument('--bounds', type=float, nargs=5, metavar='B', default=DEFAULT_BOUNDS,
                        help='scroll progress where the stages land/plan/construction/factory start, plus 1 '
                             '(default 0 0.18 0.4 0.78 1); match them to when each stage happens in your video')
    parser.add_argument('--out', type=Path, default=DEFAULT_OUT)
    args = parser.parse_args()

    if not args.video.is_file():
        sys.exit(f'Video not found: {args.video}')
    if not 10 <= args.frames <= 600:
        sys.exit('--frames must be between 10 and 600')
    if not 0 <= args.mobile_focus <= 1 or not 1 <= args.quality <= 100 or not 320 <= args.width <= 3840:
        sys.exit('--mobile-focus must be 0-1, --quality 1-100 and --width 320-3840')
    if args.bounds[0] != 0 or args.bounds[-1] != 1 or any(b <= a for a, b in zip(args.bounds, args.bounds[1:])):
        sys.exit('--bounds must start at 0, end at 1 and increase')

    if args.out.exists() and any(args.out.iterdir()) and not (args.out / 'manifest.json').is_file():
        sys.exit(f'Refusing to replace {args.out}: it is not empty and has no manifest.json from a previous run.')

    ffmpeg, ffprobe = tool('ffmpeg'), tool('ffprobe')
    width, height, duration = probe(ffprobe, args.video)
    end = duration if args.end is None else min(args.end, duration)
    if not 0 <= args.start < end:
        sys.exit(f'Invalid range: --start {args.start} / --end {end:.2f} (video lasts {duration:.2f} s)')
    if (end - args.start) * 24 < args.frames:
        print(f'Note: the clip is short for {args.frames} frames; some frames will repeat.')

    with tempfile.TemporaryDirectory(dir=args.out.parent if args.out.parent.exists() else None) as tmp:
        staging = Path(tmp) / 'factory'
        print(f'Extracting {args.frames} frames from {args.video.name} ({width}x{height}, {args.start:.1f}-{end:.1f} s)...')
        desktop = extract(ffmpeg, args.video, args.start, end, args.frames,
                          f"scale='min({args.width},iw)':-2:flags=lanczos", args.quality, staging / 'desktop')
        # Portrait 9:16 crop for phones; --mobile-focus picks which part of the scene stays visible.
        mobile = extract(ffmpeg, args.video, args.start, end, args.frames,
                         f"crop='min(iw,ih*9/16)':ih:'(iw-min(iw,ih*9/16))*{args.mobile_focus}':0,scale='min(720,iw)':-2:flags=lanczos",
                         args.quality, staging / 'mobile')
        count = min(desktop, mobile)
        if count < 2:
            sys.exit('ffmpeg produced no frames; check --start/--end.')
        for variant in ('desktop', 'mobile'):  # keep both variants the same length
            for extra in sorted((staging / variant).glob('frame-*.webp'))[count:]:
                extra.unlink()
        manifest = {'status': 'ready', 'frameCount': count, 'format': 'webp', 'variants': ['desktop', 'mobile'],
                    'sourceWidth': width, 'sourceHeight': height, 'bounds': args.bounds,
                    'version': int(time.time()), 'source': args.video.name}
        (staging / 'manifest.json').write_text(json.dumps(manifest, indent=2), encoding='utf-8')
        # Replace the previous sequence only once the new one is complete.
        if args.out.exists():
            shutil.rmtree(args.out)
        args.out.parent.mkdir(parents=True, exist_ok=True)
        shutil.move(str(staging), str(args.out))

    size = sum(p.stat().st_size for p in args.out.rglob('*.webp')) / 1e6
    print(f'Done: {count} frames per variant, {size:.1f} MB, in {args.out}')
    print('Reload http://127.0.0.1:8002/ to see the new hero.')


if __name__ == '__main__':
    main()
