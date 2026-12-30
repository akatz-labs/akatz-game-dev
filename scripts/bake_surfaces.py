"""Rebuild Range 04 detail channels from a local MapSynth release build.

Run with uv run scripts/bake_surfaces.py /path/to/Mapsynth [--write].
The default verifies the committed assets without updating them.
"""
# /// script
# requires-python = ">=3.11"
# dependencies = ["pillow==13.0.0"]
# ///
import argparse
import hashlib
import json
from pathlib import Path
import re
import subprocess
from tempfile import TemporaryDirectory

from PIL import Image, ImageStat

RANGE = Path(__file__).resolve().parents[1] / 'range'


def bake(root, temp, preset, seed, size):
    # The preset command reads its seed from the preset file, not --seed.
    text = (root / 'presets' / f'{preset}.preset').read_text()
    text, count = re.subn(r'^seed \d+$', f'seed {seed}', text, flags=re.M)
    if count != 1 or not 0 <= seed < 2**64 or size <= 0:
        raise ValueError(f'Invalid MapSynth recipe for {preset}')
    recipe = temp / 'surface.preset'
    recipe.write_text(text)
    subprocess.run([root / 'target/release/mapsynth', 'preset', recipe,
                    '--size', str(size), '--out', temp], check=True)

    def channel(name):
        path, = temp.glob(f'*_{name}_*.png')
        data = Image.open(path)
        if data.size != (size, size):
            raise ValueError(f'Unexpected resolution for {path.name}')
        return data

    x, y, _ = channel('nor_gl').split()
    tone = channel('diff').convert('L')
    mean = ImageStat.Stat(tone).mean[0]
    # Keep the scan's palette. Centre the detail at half grey so its distant
    # mips do not shift the value. Alpha stays linear and stores roughness.
    tone = tone.point(lambda v: 128 + (v - mean) * 1.6)
    # Retain finer steps for the two normal components. Quantize before
    # lossless packing so the codec cannot mix channels or subsample edges.
    normals = [min(255, round(i / 4) * 4) for i in range(256)]
    values = [min(255, round(i / 8) * 8) for i in range(256)]
    packed = Image.merge('RGBA', (x, y, tone, channel('rough'))).point(
        normals * 2 + values * 2
    )
    output = temp / 'packed.webp'
    packed.save(output, lossless=True, exact=True)
    if Image.open(output).tobytes() != packed.tobytes():
        raise ValueError(f'Channel round trip failed for {preset}')
    return output.read_bytes()


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('mapsynth', type=Path)
    parser.add_argument('--write', action='store_true')
    args = parser.parse_args()
    manifest = RANGE / 'credits.json'
    data = json.loads(manifest.read_text())
    synth = next(row for row in data['range'] if row['id'] == 'mapsynth')
    outputs = {}
    for name, recipe in synth['recipes'].items():
        if Path(name).name != name or not name.endswith('.webp'):
            raise ValueError(f'Invalid detail asset {name}')
        with TemporaryDirectory() as tmp:
            outputs[name] = bake(args.mapsynth.resolve(), Path(tmp), **recipe)
    hashes = {name: hashlib.sha256(blob).hexdigest() for name, blob in outputs.items()}
    if args.write:
        for name, blob in outputs.items():
            (RANGE / 'assets' / name).write_bytes(blob)
        synth['files'] = hashes
        manifest.write_text(json.dumps(data, indent=2, ensure_ascii=False) + '\n')
    elif hashes != synth['files'] or any(
        (RANGE / 'assets' / name).read_bytes() != blob for name, blob in outputs.items()
    ):
        raise SystemExit('Bake differs. Check the source revision and recipes before using --write.')
    print(hashes)


if __name__ == '__main__':
    main()
