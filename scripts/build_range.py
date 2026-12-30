"""Build a standalone range and a separate Patch recipe from the pinned assets."""
import hashlib
import json
import shutil
import subprocess
from pathlib import Path
from tempfile import TemporaryDirectory
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo


def copy_assets(source: Path, target: Path):
    manifest = json.loads((source / 'credits.json').read_text())
    licenses = {row['id']: row['license'] for row in manifest['credits']}
    assets = target / 'assets'
    assets.mkdir()
    shutil.copyfile(source / 'assets/sky.webp', assets / 'sky.webp')
    credits = []
    for asset in manifest['assets'] + manifest['range']:
        is_patch = asset['id'] in licenses
        for name, expected in asset['files'].items():
            if Path(name).name != name:
                raise ValueError(f'Invalid asset name {name}')
            data = (source / 'assets' / name).read_bytes()
            if hashlib.sha256(data).hexdigest() != expected:
                raise ValueError(f'Unexpected contents for {name}')
            (assets / name).write_bytes(data)
            if not is_patch:
                continue
            credits.append({
                'files': f'assets/{name}',
                'license': licenses[asset['id']],
                'source': 'https://polyhaven.com/a/' + asset['id'].split(':')[1],
            })
    return credits


def build_range(root: Path, dist: Path, build: Path):
    source = root / 'range'
    with TemporaryDirectory(dir=build) as tmp:
        target = Path(tmp)
        credits = copy_assets(source, target)
        subprocess.run([
            root / 'node_modules/.bin/esbuild', 'range/main.js', '--bundle',
            '--minify', '--format=esm', '--outfile=' + str(target / 'game.js'),
        ], cwd=root, check=True)
        for name in ['range.css', 'index.html', 'credits.json']:
            shutil.copyfile(source / name, target / name)
        shutil.copyfile(root / 'web/media/geist.woff2', target / 'geist.woff2')
        with ZipFile(dist / 'range-04.zip', 'w') as archive:
            for path in sorted(target.rglob('*')):
                if path.is_file():
                    entry = ZipInfo(path.relative_to(target).as_posix())
                    entry.external_attr = 0o100644 << 16
                    archive.writestr(entry, path.read_bytes(), compress_type=ZIP_DEFLATED)
        if (dist / 'range').is_dir():
            shutil.rmtree(dist / 'range')
        shutil.copytree(target, dist / 'range')
    recipe = {'mode': 'browser', 'credits': credits}
    (build / 'range-04.recipe.json').write_text(json.dumps(recipe, indent=2) + '\n')
