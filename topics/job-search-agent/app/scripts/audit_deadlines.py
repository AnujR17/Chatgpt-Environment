"""Read-only deadline preflight; never edits feeds or private application stages."""
import argparse
import json
from datetime import date, datetime
from pathlib import Path
from zoneinfo import ZoneInfo


def audit(jobs, today):
    result = {'date': today.isoformat(), 'past': [], 'dueToday': [],
              'limits': 'Structured listed deadlines only. Recheck renewed employer intake before archiving. Posting dates and aggregator validThrough are not application deadlines.'}
    for job in jobs:
        if job.get('status') == 'closed':
            continue
        for field in ['deadline', 'applicationDeadline', 'advertisedDeadline', 'mirrorReportedDeadline']:
            raw = job.get(field)
            value = raw.get('date') if isinstance(raw, dict) else raw
            if not isinstance(value, str):
                continue
            try:
                closing = date.fromisoformat(value)
            except ValueError:
                continue
            if closing > today:
                continue
            item = dict(id=job['id'], company=job['company'], deadline=value, field=field,
                        sourceUrl=raw.get('sourceUrl', job['sourceUrl']) if isinstance(raw, dict) else job['sourceUrl'],
                        mirrorOnly=field == 'mirrorReportedDeadline',
                        nextAction='Check source and any independently renewed intake; preserve records and personal overrides. Do not infer employer closure.')
            result['past' if closing < today else 'dueToday'].append(item)
    return result


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--jobs', type=Path, default=Path(__file__).resolve().parents[1] / 'public/data/jobs.json')
    parser.add_argument('--date', type=date.fromisoformat, default=datetime.now(ZoneInfo('Asia/Kolkata')).date())
    args = parser.parse_args()
    result = audit(json.loads(args.jobs.read_text())['jobs'], args.date)
    print(json.dumps(result, ensure_ascii=False, indent=2))
    return 1 if result['past'] else 0


if __name__ == '__main__':
    raise SystemExit(main())
