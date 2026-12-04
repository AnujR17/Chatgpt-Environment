"""Validate or append explicitly researched public regional checks;no searching or private state."""
import argparse
import json
import re
from datetime import datetime
from pathlib import Path
from urllib.parse import urlparse

ROOT=Path(__file__).resolve().parents[1]
FIELDS={'id','companyId','company','regionGroup','location','roleTracks','classification','checkedAt','originalPublishedAt','publicationNote','summary','limitations','nextAction','nextCheckAt','sources','jobIds','opportunityType'}
KINDS={'advertised','conditional','watchlist','historical','excluded','unresolved'}
TRACKS={'Internship','Junior / fresher','Programme'}

def day(value):
 if not isinstance(value,str):raise ValueError('Dates must be ISO strings.')
 try:return datetime.fromisoformat(value.replace('Z','+00:00')).date()
 except ValueError:raise ValueError('Invalid ISO date: '+value)

def validate(data,job_ids=None):
 if data.get('version')!=1 or not isinstance(data.get('checks'),list):raise ValueError('Expected version1 regional checks.')
 if set(data)-{'version','updatedAt','scope','accessNote','socialAgePolicy','checks'}:raise ValueError('Unsupported top-level fields;public research only.')
 day(data['updatedAt']);ids=set()
 for c in data['checks']:
  if not isinstance(c,dict) or set(c)-FIELDS:raise ValueError('Unsupported check fields;private application data must stay out.')
  if not re.fullmatch(r'[a-zA-Z0-9_.:-]{1,160}',c.get('id','')) or c['id'] in ids:raise ValueError('Missing or duplicate stable check ID.')
  ids.add(c['id'])
  for k in ['company','location','summary','limitations','nextAction']:
   if not isinstance(c.get(k),str) or not c[k].strip():raise ValueError('Missing '+k)
  if c.get('regionGroup') not in {'ahmedabad-gandhinagar','other-locations'}:raise ValueError('Unknown region group.')
  if c.get('classification') not in KINDS:raise ValueError('Unknown evidence classification.')
  if not isinstance(c.get('roleTracks'),list) or not c['roleTracks'] or not set(c['roleTracks'])<=TRACKS:raise ValueError('Unknown research role track.')
  checked=day(c['checkedAt'])
  if c.get('originalPublishedAt') and day(c['originalPublishedAt'])>checked:raise ValueError('Publication cannot follow its research check.')
  if c.get('classification')=='unresolved' and not c.get('nextCheckAt'):raise ValueError('Unresolved checks need a next check date.')
  if c.get('nextCheckAt') and day(c['nextCheckAt'])<checked:raise ValueError('Next check cannot precede this check.')
  if not isinstance(c.get('sources'),list) or not c['sources']:raise ValueError('Every check needs public sources.')
  for source in c['sources']:
   if set(source)-{'url','label','note','checkedAt','publicationDate','publicationNote','access'}:raise ValueError('Unsupported source fields.')
   u=urlparse(source.get('url',''))
   if u.scheme!='https' or not u.hostname or u.username or u.password:raise ValueError('Use a public HTTPS source without credentials.')
   if not source.get('label'):raise ValueError('Sources need labels.')
  if not isinstance(c.get('jobIds',[]),list):raise ValueError('jobIds must be a list.')
  if job_ids is not None and not set(c.get('jobIds',[]))<=job_ids:raise ValueError('Unknown stable feed role ID.')
 return data

def merge(current,patch):
 validate(current);validate(patch)
 by={c['id']:c for c in current['checks']}
 for check in patch['checks']:
  if check['id'] in by and check!=by[check['id']]:raise ValueError('Preserve dated history;use a new check ID for changed evidence.')
  by[check['id']]=check
 result={**(patch if patch['updatedAt']>=current['updatedAt'] else current),'checks':list(by.values())}
 return validate(result)

def main():
 p=argparse.ArgumentParser(description=__doc__);p.add_argument('--input',type=Path,required=True);p.add_argument('--output',type=Path,default=ROOT/'public/data/regional-research.json');p.add_argument('--validate-only',action='store_true');a=p.parse_args()
 jobs={j['id'] for j in json.loads((ROOT/'public/data/jobs.json').read_text())['jobs']}
 patch=validate(json.loads(a.input.read_text()),jobs)
 if a.validate_only:print('Valid public regional checks:',len(patch['checks']));return
 current=json.loads(a.output.read_text()) if a.output.exists() else {**patch,'checks':[]}
 result=validate(merge(current,patch),jobs);a.output.write_text(json.dumps(result,ensure_ascii=False,indent=2)+'\n');print('Retained dated public checks:',len(result['checks']))

if __name__=='__main__':main()
