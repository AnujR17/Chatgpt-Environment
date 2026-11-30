import sys
import unittest
from copy import deepcopy
from datetime import date
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[1] / 'scripts'))
from audit_deadlines import audit


class DeadlineAuditTests(unittest.TestCase):
    def test_past_today_and_mirror_deadlines_keep_source_limits(self):
        base = dict(company='Synthetic', sourceUrl='https://example.com/role', status='on_hold')
        jobs = [{**base, 'id': 'past', 'applicationDeadline': '2026-11-29'},
                {**base, 'id': 'today', 'advertisedDeadline': '2026-11-30'},
                {**base, 'id': 'mirror', 'mirrorReportedDeadline': {'date': '2026-11-20', 'sourceUrl': 'https://example.com/mirror'}},
                {**base, 'id': 'future', 'deadline': '2026-12-01'}]
        previous = deepcopy(jobs)
        result = audit(jobs, date(2026, 11, 30))
        self.assertEqual([j['id'] for j in result['past']], ['past', 'mirror'])
        self.assertEqual([j['id'] for j in result['dueToday']], ['today'])
        self.assertTrue(result['past'][1]['mirrorOnly'])
        self.assertEqual(result['past'][1]['sourceUrl'], 'https://example.com/mirror')
        self.assertEqual(jobs, previous)

    def test_publication_metadata_and_saved_history_are_not_expiry(self):
        jobs = [dict(id='old', company='Synthetic', sourceUrl='https://example.com/role', status='on_hold', postedAt='2024-01-01', validThrough='2026-11-01'),
                dict(id='archived', company='Synthetic', sourceUrl='https://example.com/old', status='closed', deadline='2026-11-01')]
        self.assertEqual(audit(jobs, date(2026, 11, 30))['past'], [])
