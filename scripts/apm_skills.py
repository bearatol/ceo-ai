#!/usr/bin/env python3
"""Check the full APM distribution or export its companions into a new directory."""
import argparse
from pathlib import Path
import sys

sys.dont_write_bytecode = True
from install import package, require, safe_path, tree, write_tree
from plugins import ROOT, expected, publication_paths

COMPANIONS = ('writer', 'security', 'debugger', 'user-review', 'evals')


def companions(root):
    plugin = expected(root)
    require(set(plugin) == publication_paths('ceo-ai'), 'Unexpected plugin layout')
    result = {}
    for skill in COMPANIONS:
        prefix = f'skills/{skill}/'
        files = {path[len(prefix):]: data for path, data in plugin.items() if path.startswith(prefix)}
        require(all(p == 'LICENSE' or p.endswith('.md') for p in files), 'Unexpected APM resource')
        name = 'ceo-ai-' + skill
        header = f'---\nname: {skill}\n'.encode()
        require(files['SKILL.md'].startswith(header), 'Unexpected skill identity: ' + skill)
        files['SKILL.md'] = f'---\nname: {name}\n'.encode() + files['SKILL.md'][len(header):]
        result[name] = files
    return result


def check(root=ROOT, *, installed=None, preflight=None):
    core, _ = package(root / '.apm/skills/ceo-ai')
    skills = {'ceo-ai': core, **companions(root)}
    files = {f'skills/{name}/{path}': data for name, entries in skills.items()
             for path, data in entries.items()}
    require(tree(root / '.apm') == files, 'APM package differs from reviewed sources')
    # Never enumerate unrelated skills in a shared user or project directory.
    for name, entries in skills.items():
        if preflight is not None:
            path = safe_path(preflight / name)
            require(not path.exists(), 'Existing skill, check ownership before installing: ' + str(path))
        if installed is not None:
            require(tree(installed / name) == entries, 'Installed APM skill differs: ' + name)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    mode = parser.add_mutually_exclusive_group()
    mode.add_argument('--export', type=Path, help='New directory for generated companion skills')
    mode.add_argument('--preflight', type=Path, help='Skills directory for a fresh installation')
    mode.add_argument('--installed', type=Path, help='Skills directory to compare with this checkout')
    args = parser.parse_args()
    try:
        if args.export:
            files = companions(ROOT)
            target = safe_path(args.export)
            target.mkdir()
            for name, entries in files.items():
                write_tree(target / name, entries)
            print('Exported APM companions to', target)
            return
        check(installed=args.installed, preflight=args.preflight)
    except (OSError, ValueError, KeyError, TypeError) as exc:
        parser.exit(1, 'error: ' + str(exc) + '\n')
    print('APM check passed')


if __name__ == '__main__':
    main()
