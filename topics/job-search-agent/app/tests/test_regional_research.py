import copy,sys,unittest
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parents[1]/'scripts'))
from regional_research import validate,merge

def fixture():
 return dict(version=1,updatedAt='2026-12-04',socialAgePolicy={'maxAgeDays':None},checks=[dict(id='regional-example-1',companyId='example',company='Example',regionGroup='ahmedabad-gandhinagar',location='Ahmedabad',roleTracks=['Internship'],classification='unresolved',checkedAt='2026-12-04',originalPublishedAt='2026-09-01',summary='Older source retained.',limitations='Current intake unknown.',nextAction='Verify current employer cohort.',nextCheckAt='2026-12-05',jobIds=['stable-role'],sources=[dict(url='https://example.com/careers',label='Employer')])])

class RegionalResearchTests(unittest.TestCase):
 def test_older_original_survives_scoped_age_waiver(self):self.assertEqual(validate(fixture(),{'stable-role'})['checks'][0]['originalPublishedAt'],'2026-09-01')
 def test_private_application_fields_rejected(self):
  d=fixture();d['checks'][0]['appliedAt']='2026-12-03'
  with self.assertRaises(ValueError):validate(d)
 def test_nonpublic_source_rejected(self):
  for url in ['javascript:alert(1)','file:///tmp/private','https://user:password@example.com/']:
   d=fixture();d['checks'][0]['sources'][0]['url']=url
   with self.assertRaises(ValueError):validate(d)
 def test_unknown_role_and_missing_next_check_rejected(self):
  with self.assertRaises(ValueError):validate(fixture(),set())
  d=fixture();d['checks'][0].pop('nextCheckAt')
  with self.assertRaises(ValueError):validate(d)
 def test_append_retains_history_and_rejects_silent_overwrite(self):
  old=fixture();new=copy.deepcopy(old);new['updatedAt']='2026-12-05';new['checks'][0].update(id='regional-example-2',checkedAt='2026-12-05',nextCheckAt='2026-12-06',summary='New evidence.')
  result=merge(old,new);self.assertEqual(result['checks'][0],old['checks'][0]);self.assertEqual(len(result['checks']),2)
  bad=copy.deepcopy(old);bad['checks'][0]['summary']='Silently changed.'
  with self.assertRaises(ValueError):merge(old,bad)

if __name__=='__main__':unittest.main()
