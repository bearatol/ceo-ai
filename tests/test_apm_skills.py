"""Public APM layout and read-only checks, without an APM dependency."""
import hashlib
import json
import os
from pathlib import Path
import shutil
import subprocess
import sys
import tempfile
import unittest

ROOT = Path(__file__).resolve().parents[1]
SKILLS = ROOT / '.apm/skills'
NAMES = {'ceo-ai', 'ceo-ai-writer', 'ceo-ai-security', 'ceo-ai-debugger',
         'ceo-ai-user-review', 'ceo-ai-evals'}


class ApmSkillsTests(unittest.TestCase):
    def test_apm_exposes_the_complete_set_with_unique_names(self):
        self.assertEqual({p.parent.name for p in SKILLS.glob('*/SKILL.md')}, NAMES)
        for name in NAMES:
            entry = (SKILLS / name / 'SKILL.md').read_bytes()
            self.assertTrue(entry.startswith(f'---\nname: {name}\n'.encode()))
        self.assertEqual([p for p in SKILLS.glob('ceo-ai-*/**/*') if p.suffix in {'.py', '.sh'}], [])

    def check_cli(self, *args, status=0):
        result = subprocess.run([sys.executable, '-B', str(ROOT / 'scripts/apm_skills.py'), *args],
                                text=True, capture_output=True, timeout=15)
        self.assertEqual(result.returncode, status, result.stdout + result.stderr)

    def test_package_check_rejects_an_extra_skill_or_modified_companion(self):
        with tempfile.TemporaryDirectory() as folder:
            root = Path(folder).resolve()
            for name in ('.apm', 'modules', 'scripts'):
                shutil.copytree(ROOT / name, root / name)
            shutil.copyfile(ROOT / 'VERSION', root / 'VERSION')
            cmd = [sys.executable, '-B', str(root / 'scripts/apm_skills.py')]
            subprocess.run(cmd, check=True, capture_output=True, timeout=15)
            extra = root / '.apm/skills/extra/SKILL.md'
            extra.parent.mkdir()
            extra.write_bytes(b'unknown skill')
            result = subprocess.run(cmd, capture_output=True, timeout=15)
            self.assertIn(b'APM package differs', result.stderr)
            extra.unlink()
            extra.parent.rmdir()
            (root / '.apm/skills/ceo-ai-debugger/SKILL.md').write_bytes(b'local edits')
            result = subprocess.run(cmd, capture_output=True, timeout=15)
            self.assertIn(b'APM package differs', result.stderr)

    def test_export_matches_package_and_never_replaces_existing_content(self):
        with tempfile.TemporaryDirectory() as folder:
            out = Path(folder).resolve() / 'companions'
            self.check_cli('--export', out)
            self.assertEqual({p.name for p in out.iterdir()}, NAMES - {'ceo-ai'})
            for file in out.rglob('*'):
                if file.is_file():
                    self.assertEqual(file.read_bytes(), (SKILLS / file.relative_to(out)).read_bytes())
            entry = out / 'ceo-ai-writer/SKILL.md'
            entry.write_bytes(b'local edit')
            self.check_cli('--export', out, status=1)
            self.assertEqual(entry.read_bytes(), b'local edit')

    def test_installed_check_rejects_rehashed_local_core(self):
        with tempfile.TemporaryDirectory() as folder:
            dest = Path(folder).resolve() / 'skills'
            shutil.copytree(SKILLS, dest)
            entry = dest / 'ceo-ai/SKILL.md'
            entry.write_bytes(entry.read_bytes() + b'\nLocal change\n')
            manifest = dest / 'ceo-ai/bundle.json'
            data = json.loads(manifest.read_bytes())
            data['files']['SKILL.md'] = hashlib.sha256(entry.read_bytes()).hexdigest()
            manifest.write_text(json.dumps(data), encoding='utf-8')
            self.check_cli('--installed', dest, status=1)

    def test_preflight_and_installed_check_preserve_unmanaged_and_edited_files(self):
        with tempfile.TemporaryDirectory() as folder:
            dest = Path(folder).resolve() / 'skills'
            self.check_cli('--preflight', dest)
            self.assertFalse(dest.exists())
            dest.mkdir()
            other = dest / 'writer'
            other.write_bytes(b'other skill')
            self.check_cli('--preflight', dest)
            writer = dest / 'ceo-ai-writer'
            writer.mkdir()
            self.check_cli('--preflight', dest, status=1)
            self.assertTrue(writer.is_dir())
            writer.rmdir()
            shutil.copytree(SKILLS, dest, dirs_exist_ok=True)
            self.check_cli('--installed', dest)
            entry = writer / 'references/skills/writer-style.md'
            entry.write_bytes(b'local edit')
            self.check_cli('--installed', dest, status=1)
            self.assertEqual(entry.read_bytes(), b'local edit')
            self.assertEqual(other.read_bytes(), b'other skill')
            shutil.rmtree(writer)
            self.check_cli('--installed', dest, status=1)

    @unittest.skipUnless(os.name == 'posix', 'Symlink fixture requires POSIX')
    def test_refuse_redirected_destination(self):
        with tempfile.TemporaryDirectory() as folder:
            root = Path(folder).resolve()
            sentinel = root / 'sentinel'
            sentinel.mkdir()
            dest = root / 'skills'
            dest.mkdir()
            (dest / 'ceo-ai-security').symlink_to(sentinel, target_is_directory=True)
            self.check_cli('--preflight', dest, status=1)
            self.assertEqual(list(sentinel.iterdir()), [])
