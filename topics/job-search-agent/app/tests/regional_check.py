"""Isolated UI checks;uses only synthetic local state,never a real applicant session."""
import json,os,mimetypes
from pathlib import Path
from urllib.parse import urlparse
from urllib.request import urlopen
from playwright.sync_api import sync_playwright,expect

url=os.getenv('TRACKER_TEST_URL','http://127.0.0.1:5176/')
out=Path(os.getenv('TRACKER_QA_DIR','/tmp/regional-qa'));out.mkdir(parents=True,exist_ok=True)
relay=os.getenv('TRACKER_TEST_RELAY')=='1'
with urlopen(url+'data/regional-research.json') as r:data=json.load(r)
with sync_playwright() as p:
 browser=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox'])
 def routes(context):
  if not relay:return
  cache={}
  def fulfill(route):
   req=route.request
   if req.method not in ['GET','HEAD']:route.abort();return
   key=req.url.split('?')[0]
   if key not in cache:
    with urlopen(req.url,timeout=45) as r:cache[key]=r.read()
   route.fulfill(status=200,content_type=mimetypes.guess_type(urlparse(key).path)[0] or 'text/html',body=cache[key])
  context.route(url.rstrip('/')+'/**',fulfill)
 for width in [1440,1024,850,390,320]:
  context=browser.new_context(viewport={'width':width,'height':1000},timezone_id='America/Los_Angeles');routes(context);page=context.new_page();errors=[];posts=[]
  page.on('pageerror',lambda e:errors.append(str(e)));page.on('request',lambda r:posts.append(r.url) if r.method=='POST' else None)
  page.goto(url+'#regional');expect(page.get_by_role('heading',name='Regional sweeps',exact=True)).to_be_visible();expect(page.locator('.regional-card')).to_have_count(len(data['checks']))
  expect(page.get_by_role('region',name='Gandhinagar & Ahmedabad',exact=True)).to_be_visible();expect(page.get_by_role('region',name='Other locations',exact=True)).to_be_visible()
  expect(page.locator('.regional-dates').first).to_contain_text('4 Dec 2026')
  assert page.evaluate('document.documentElement.scrollWidth<=innerWidth'),f'Regional overflow at{width}'
  page.get_by_label('Research role track',exact=True).select_option('Programme');expect(page.locator('.regional-card')).to_have_count(sum('Programme' in c['roleTracks'] for c in data['checks']));expect(page.locator('.regional-card').filter(has_text='Current Future Interfaces Lab')).to_contain_text('not employment')
  page.get_by_label('Research role track',exact=True).select_option('Junior / fresher');expect(page.locator('.regional-card')).to_have_count(sum('Junior / fresher' in c['roleTracks'] for c in data['checks']))
  page.get_by_label('Research role track',exact=True).select_option('all');page.get_by_label('Research region',exact=True).select_option('ahmedabad-gandhinagar');expect(page.locator('.regional-card')).to_have_count(sum(c['regionGroup']=='ahmedabad-gandhinagar' for c in data['checks']));expect(page.get_by_role('region',name='Other locations',exact=True)).to_have_count(0)
  page.get_by_label('Research check date',exact=True).select_option('2026-12-04');page.get_by_label('Research evidence status',exact=True).select_option('conditional');expect(page.locator('.regional-card')).to_have_count(sum(c['regionGroup']=='ahmedabad-gandhinagar' and c['classification']=='conditional' for c in data['checks']))
  page.get_by_label('Search regional research',exact=True).fill('no-such-regional-company');expect(page.get_by_role('heading',name='No company checks match these filters')).to_be_visible();page.get_by_role('button',name='Reset research filters').click();expect(page.locator('.regional-card')).to_have_count(len(data['checks']))
  town=page.locator('.regional-card').filter(has=page.get_by_role('heading',name='Town Plan Map',exact=True));town.get_by_role('button',name='UI/UX Design Intern — final-year only, at least six months').click();expect(page.get_by_role('dialog')).to_be_visible();expect(page.get_by_role('dialog')).to_contain_text('final-year');page.keyboard.press('Escape')
  page.screenshot(path=str(out/f'regional-{width}.png'));assert not errors,errors;assert not posts,posts;context.close()
 # Blacklist-by-ID must work even when the override contains no employer name.
 context=browser.new_context(viewport={'width':1440,'height':1000});routes(context)
 context.add_init_script("""localStorage.setItem('design-jobs.companies.v1',JSON.stringify({'tcules':{blacklisted:true,blacklistReason:'Synthetic QA only'}}));localStorage.setItem('design-jobs.overrides.v1',JSON.stringify({'linkedin-town-plan-map-uiux-intern-4493891653':{status:'applied',appliedAt:'2026-12-01',notes:'Synthetic private note'},'careers-vytron-uiux-intern-uiux':{status:'applied',notes:'Synthetic saved archived role'}}));""")
 page=context.new_page();page.goto(url+'#regional');expect(page.locator('.regional-card')).to_have_count(len(data['checks'])-sum(c['companyId']=='tcules' for c in data['checks']));expect(page.locator('.regional-card').filter(has_text='Tcules')).to_have_count(0)
 page.get_by_role('button',name='Applications',exact=True).click();expect(page.locator('.role-card').filter(has_text='Town Plan Map')).to_have_count(1);expect(page.locator('.role-card').filter(has_text='Vytron Dynamics')).to_have_count(1)
 state=page.evaluate("JSON.parse(localStorage.getItem('design-jobs.overrides.v1'))");assert state['linkedin-town-plan-map-uiux-intern-4493891653']['notes']=='Synthetic private note';assert state['linkedin-town-plan-map-uiux-intern-4493891653']['appliedAt']=='2026-12-01';assert state['careers-vytron-uiux-intern-uiux']['status']=='applied'
 page.get_by_role('button',name='Regional sweeps',exact=True).click();assert page.url.endswith('#regional');expect(page.locator('.regional-card').filter(has_text='Tcules')).to_have_count(0);context.close()
 # A name-based blacklist created before a public company ID exists must hide every check too.
 context=browser.new_context(viewport={'width':1440,'height':1000});routes(context);context.add_init_script("localStorage.setItem('design-jobs.companies.v1',JSON.stringify({'blocked-tcules':{name:'TCULES',blacklisted:true}}));")
 page=context.new_page();page.goto(url+'#regional');expect(page.locator('.regional-card')).to_have_count(len(data['checks'])-sum(c['companyId']=='tcules' for c in data['checks']));expect(page.locator('.regional-card').filter(has_text='Tcules')).to_have_count(0);context.close();browser.close()
print('PASS:regional deep link,dated regions,independent role/programme filters,older-post waiver,role drawer,1440/1024/850/390/320 layouts,blacklist-by-ID and synthetic saved application history;no submissions.')
