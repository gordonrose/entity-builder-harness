#!/usr/bin/env python3
# agentic-artifact:
#   schema: agentic-artifact/v3
#   id: repo.test.helpers.catalog
#   version: 1
#   status: active
#   created_on: "2026-11-27"
#   updated_on: "2026-11-27"
#   layer: 06.shared
#   domain: scripts.catalogue
#   disciplines: [architecture, agentic]
#   kind: script
#   purpose: Prove helper-candidate classification without executing scanned code or writing a report.
#   portability: {class: source-only, targets: []}
#   effects: [read-only]
#   used_by:
#   - id: repo.check-selection.catalog
#     path: scripts/repo/check-selection/checks.yml

from pathlib import Path
import runpy
import unittest

ROOT = Path(__file__).resolve().parents[2]


class HelperCatalogueTests(unittest.TestCase):
    def test_definitions_and_structural_evidence_without_execution_or_report_writes(self):
        catalogue = runpy.run_path(str(ROOT / 'scripts/helpers/catalog.py'))
        snippets, evidence = catalogue['snippets'], catalogue['evidence']
        self.assertEqual(snippets(Path('fixture.py'), 'def checked(value):\n    return value\n'),
                         [('checked', 1, 'def checked(')])
        self.assertEqual(snippets(Path('fixture.ts'), 'export const selected = 1;\n'),
                         [('selected', 1, 'export const selected =')])
        self.assertEqual(snippets(Path('fixture.md'), 'def not_source():\n'), [])
        source = ROOT / 'scripts/shared/fixture.ts'
        found = snippets(source, 'export const selected = 1;\n')
        self.assertEqual(evidence(source, found), ['shared location', 'public export'])
        self.assertEqual(evidence(ROOT / 'scripts/ordinary/fixture.py', [('checked', 1, 'def checked(')]), [])
        self.assertTrue(catalogue['NON_HELPER'].search('scripts/shared/tests/fixture.py'))
        self.assertTrue(catalogue['NON_HELPER'].search('scripts/shared/fixture-smoke.py'))
        self.assertFalse(catalogue['NON_HELPER'].search('scripts/shared/policy.py'))


if __name__ == '__main__':
    unittest.main()
