"""tools/make_hero_frames.py: video → hero frame sequence (skipped when ffmpeg is not installed)."""
import json
import shutil
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SCRIPT = ROOT / 'tools' / 'make_hero_frames.py'


@unittest.skipUnless(shutil.which('ffmpeg') and shutil.which('ffprobe'), 'ffmpeg not installed')
class HeroFramesTests(unittest.TestCase):
    def run_script(self, *args):
        return subprocess.run([sys.executable, str(SCRIPT), *map(str, args)], capture_output=True, text=True, encoding='utf-8', timeout=300)

    def test_builds_both_variants_and_manifest(self):
        with tempfile.TemporaryDirectory() as tmp:
            tmp = Path(tmp)
            video = tmp / 'clip.mp4'
            subprocess.run(['ffmpeg', '-hide_banner', '-loglevel', 'error', '-f', 'lavfi', '-i', 'testsrc2=size=640x360:rate=24:duration=2',
                            '-pix_fmt', 'yuv420p', str(video)], check=True, timeout=120)
            out = tmp / 'factory'
            result = self.run_script(video, '--frames', '20', '--width', '480', '--bounds', '0', '.2', '.4', '.8', '1', '--out', out)
            self.assertEqual(result.returncode, 0, result.stderr)
            manifest = json.loads((out / 'manifest.json').read_text(encoding='utf-8'))
            self.assertEqual(manifest['status'], 'ready')
            self.assertEqual(manifest['frameCount'], 20)
            self.assertEqual(manifest['bounds'], [0, .2, .4, .8, 1])
            for variant in ('desktop', 'mobile'):
                self.assertEqual(len(list((out / variant).glob('frame-*.webp'))), 20)
            self.assertTrue((out / 'desktop' / 'frame-0001.webp').read_bytes()[8:12] == b'WEBP')

    def test_refuses_to_replace_unrelated_folder(self):
        with tempfile.TemporaryDirectory() as tmp:
            tmp = Path(tmp)
            (tmp / 'keep.txt').write_text('important', encoding='utf-8')
            video = tmp / 'clip.mp4'
            video.write_bytes(b'not used')
            result = self.run_script(video, '--out', tmp)
            self.assertNotEqual(result.returncode, 0)
            self.assertIn('Refusing', result.stderr)
            self.assertTrue((tmp / 'keep.txt').exists())


if __name__ == '__main__':
    unittest.main()
