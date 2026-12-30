"""Build the skill archive, private/static site and portable single-page guide."""
import argparse
import base64
import hashlib
import json
import mimetypes
import re
from html import escape
from pathlib import Path
from string import Template
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

from build_range import build_range

ROOT = Path(__file__).resolve().parents[1]
WEB = ROOT / 'web'
SKILL = ROOT / 'skills' / 'akatz-game-dev'
REF = SKILL / 'references'
DIST = ROOT / 'dist'
BUILD = ROOT / 'build'
ZIP = 'akatz-game-dev.zip'


def zip_skill():
    target = DIST / ZIP
    with ZipFile(target, 'w') as archive:
        for path in sorted(SKILL.rglob('*')):
            if path.is_symlink():
                raise ValueError(f'Symlink in skill: {path}')
            if path.is_file() and path.suffix in {'.md', '.yaml'}:
                entry = ZipInfo(path.relative_to(SKILL.parent).as_posix())
                entry.external_attr = 0o100644 << 16
                archive.writestr(entry, path.read_bytes(), compress_type=ZIP_DEFLATED)
    return hashlib.sha256(target.read_bytes()).hexdigest()


def source_links():
    ledger = (REF / 'sources.md').read_text()
    sources = {}
    for key, label, url, note in re.findall(r'^## ([PRD]\d+)\n\n\[(.+?)\]\((https://[^ )]+)\) — (.+)$', ledger, re.M):
        if key in sources:
            raise ValueError(f'Duplicate source {key}')
        sources[key] = (label, url, note)
    groups = []
    for category, title in [('P', 'Posts, articles and videos'), ('R', 'Repositories'), ('D', 'Documentation and assets')]:
        rows = []
        for key, (label, url, note) in sources.items():
            if key.startswith(category):
                rows.append(f'<li id="{key}"><b>{key}</b><div><a href="{escape(url)}">{escape(label)} ↗</a><p>{escape(note)}</p></div></li>')
        groups.append(f'<details><summary>{title} ({len(rows)})</summary><ul>{"".join(rows)}</ul></details>')
    return sources, ''.join(groups)


def render_topic(path, sources, used):
    text, test, example, citations = re.split(r'\n\n## (?:Playtest|Try asking|References)\n\n', path.read_text().strip())
    heading, lead, *steps = text.split('\n\n')
    links = []
    for key in re.findall(r'sources\.md#(\w+)', citations):
        label, url, _ = sources[key.upper()]
        used.add(key.upper())
        links.append(f'<a href="{escape(url)}">{escape(label)} ↗</a>')
    if not links or not steps:
        raise ValueError(f'Incomplete guide {path}')
    body = ''.join(f'<p>{escape(line)}</p>' for line in steps)
    return f"""<details class="topic" id="{path.parent.name}-{path.stem}">
    <summary>{escape(heading.removeprefix('# '))}</summary>
    <div class="lesson"><strong>{escape(lead)}</strong>{body}
    <h4>Playtest</h4><p>{escape(test)}</p>
    <aside><h4>Try asking</h4><p>{escape(example)}</p><button class="example">Copy prompt</button></aside>
    <div class="links">{' '.join(links)}</div></div></details>"""


def chapters(sources):
    rows = []
    files, used = set(), set()
    cards = json.loads((WEB / 'chapters.json').read_text())
    entry = (SKILL / 'SKILL.md').read_text()
    for i, card in enumerate(cards, 1):
        slug = card['id']
        if f'(references/{slug}/index.md)' not in entry:
            raise ValueError(f'Missing branch {slug}')
        folder = REF / slug
        index = (folder / 'index.md').read_text()
        title, intro, listing = index.split('\n\n', 2)
        title = escape(title.removeprefix('# '))
        intro = escape(intro.removesuffix(' Choose the closest task.'))
        topics = []
        for ref in re.findall(r'\]\(([a-z0-9-]+\.md)\)', listing):
            path = folder / ref
            if path in files:
                raise ValueError(f'Duplicate topic {ref}')
            files.add(path)
            topics.append(render_topic(path, sources, used))
        url = sources[card['source']][1]
        image = card['image']
        extension = 'svg' if (WEB / 'media' / f'{image}.svg').is_file() else 'webp'
        loading = 'src' if i <= 2 else 'data-src'
        demo = ''
        if slug == 'fps':
            demo = ('<div class="play"><a href="range/">Play Range 04 ↗</a>'
                    '<a download href="range-04.zip">Download game ZIP ↓</a></div>')
        rows.append(f"""<article id="{slug}">
        <figure><button class="enlarge" aria-label="View full image for {title}"><img {loading}="media/{image}.{extension}" alt="{escape(card['alt'])}" width="720" height="278" decoding="async"></button>
        <figcaption><a href="{escape(url)}">{escape(card['credit'])} ↗</a></figcaption></figure>
        <details class="chapter"><summary><span class="num">{i:02} ─</span><h3>{title}</h3></summary>
        <div class="topics">{''.join(topics)}</div></details><p class="intro">{intro}</p>{demo}</article>""")
    orphaned = set(REF.glob('*/*.md')) - files - set(REF.glob('*/index.md'))
    if orphaned or used != sources.keys():
        raise ValueError(f'Unlinked files {orphaned}, unused sources {sources.keys() - used}')
    return ''.join(rows), len(rows), len(files)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--github', default='https://github.com/akatz-labs/akatz-game-dev', help='Repository URL to show in the guide')
    args = parser.parse_args()
    if args.github and not re.fullmatch(r'https://github.com/[\w.-]+/[\w.-]+', args.github):
        parser.error('Expected a GitHub owner and repository URL')
    DIST.mkdir(exist_ok=True)
    BUILD.mkdir(exist_ok=True)
    sources, credits = source_links()
    directory, count, guides = chapters(sources)
    build_range(ROOT, DIST, BUILD)
    digest = zip_skill()
    github = f'<a href="{args.github}" class="github">View on GitHub ↗</a>' if args.github else ''
    page = Template((WEB / 'page.html').read_text()).substitute(
        css=(WEB / 'style.css').read_text(), script=(WEB / 'page.js').read_text(),
        directory=directory, credits=credits, chapters=count, guides=guides,
        github=github, digest=digest, archive=ZIP)
    assets = sorted(set(re.findall(r'media/[a-z0-9-]+\.(?:woff2|webp|svg)', page)))
    (DIST / 'media').mkdir(exist_ok=True)
    for asset in assets:
        (DIST / asset).write_bytes((WEB / asset).read_bytes())
    (DIST / 'index.html').write_text(page)
    portable = page.replace('data-mode="hosted"', 'data-mode="portable"')
    portable = portable.replace('href="range', 'href="https://akatz-game-dev.akatz-ai.chatgpt.site/range')
    for asset in [*assets, ZIP]:
        mime = mimetypes.guess_type(asset)[0]
        data = base64.b64encode((DIST / asset).read_bytes()).decode()
        portable = portable.replace(f'"{asset}"', f'"data:{mime};base64,{data}"', 1)
    (BUILD / 'Akatz-Game-Dev.html').write_text(portable)
    print(f'{count} chapters, {guides} guides, {len(sources)} sources. ZIP sha256 {digest}')


if __name__ == '__main__':
    main()
