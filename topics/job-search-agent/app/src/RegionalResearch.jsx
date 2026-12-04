import React, {useEffect,useMemo,useState} from 'react';
import {ArrowUpRight,CalendarDays,MapPin,RefreshCw,Search} from 'lucide-react';
import {dateLabel,isCompanyBlocked,safeUrl,stipend} from './model';

const LABELS={conditional:'Conditional opportunity',advertised:'Advertised opening',watchlist:'Company watchlist',historical:'Historical evidence',excluded:'Outside current criteria',unresolved:'Needs verification'};
const REGIONS=[['ahmedabad-gandhinagar','Gandhinagar & Ahmedabad'],['other-locations','Other locations']];
const researchDate=value=>dateLabel(value?.slice(0,10));

export function visibleRegionalChecks(checks,companies,{region='all',track='all',status='all',date='all',search='',companyOverrides={}}={}){
 const query=search.trim().toLowerCase();
 return checks.filter(check=>!companyOverrides[check.companyId]?.blacklisted&&!isCompanyBlocked({companyId:check.companyId,company:check.company},companies)&&
  (region==='all'||check.regionGroup===region)&&(track==='all'||check.roleTracks?.includes(track))&&
  (status==='all'||check.classification===status)&&(date==='all'||check.checkedAt?.slice(0,10)===date)&&
  (!query||`${check.company} ${check.location} ${check.summary}`.toLowerCase().includes(query)))
  .sort((a,b)=>(b.checkedAt||'').localeCompare(a.checkedAt||'')||a.company.localeCompare(b.company));
}

function SourceLink({source}){const url=safeUrl(source.url);return url?<a href={url} target="_blank" rel="noopener noreferrer">{source.label}<ArrowUpRight size={13}/></a>:null;}

export default function RegionalResearch({companies,companyOverrides,jobs,feedJobs,onOpenRole}){
 const [data,setData]=useState(null),[error,setError]=useState(''),[loading,setLoading]=useState(true);
 const [region,setRegion]=useState('all'),[track,setTrack]=useState('all'),[status,setStatus]=useState('all'),[date,setDate]=useState('all'),[search,setSearch]=useState('');
 async function load(){setLoading(true);setError('');try{const r=await fetch('/data/regional-research.json',{cache:'no-store'});if(!r.ok)throw Error('Regional research could not be loaded.');const value=await r.json();if(!Array.isArray(value.checks))throw Error('Regional research is unavailable.');setData(value);}catch(e){setError(e.message);}finally{setLoading(false);}}
 useEffect(()=>{load();},[]);
 const visible=useMemo(()=>visibleRegionalChecks(data?.checks||[],companies,{region,track,status,date,search,companyOverrides}),[data,companies,companyOverrides,region,track,status,date,search]);
 const dates=[...new Set((data?.checks||[]).map(c=>c.checkedAt?.slice(0,10)).filter(Boolean))].sort().reverse();
 const byId=new Map(jobs.map(j=>[j.id,j])),publicById=new Map(feedJobs.map(j=>[j.id,j]));
 const sections=REGIONS.map(([id,title])=>({id,title,checks:visible.filter(c=>c.regionGroup===id)})).filter(s=>s.checks.length);
 function reset(){setRegion('all');setTrack('all');setStatus('all');setDate('all');setSearch('');}
 return <div className="regional-research">
  <div className="regional-intro"><div><strong>Dated company and hiring checks</strong><p>Internships and junior roles are researched separately. Each check keeps its sources, dates and limits. A company watchlist entry is not an open vacancy.</p><p>Internships: Gujarat and remote India ₹10,000/month minimum, ₹15,000+ preferred; other eligible cities ₹15,000/month minimum. Junior salary keeps its advertised units.</p></div><button className="button secondary" onClick={load} disabled={loading}><RefreshCw size={15}/>Reload research</button></div>
  {data&&<p className="regional-updated">Research updated <time dateTime={data.updatedAt}>{researchDate(data.updatedAt)}</time> · {data.accessNote}</p>}
  <div className="filter-panel regional-filters">
   <label className="search-field"><Search size={18}/><input aria-label="Search regional research" placeholder="Search company or city" value={search} onChange={e=>setSearch(e.target.value)}/></label>
   <select aria-label="Research region" value={region} onChange={e=>setRegion(e.target.value)}><option value="all">Both regions</option>{REGIONS.map(([id,title])=><option value={id} key={id}>{title}</option>)}</select>
   <select aria-label="Research role track" value={track} onChange={e=>setTrack(e.target.value)}><option value="all">All role tracks</option><option value="Internship">Internships</option><option value="Junior / fresher">Junior / fresher</option><option value="Programme">Other early-career programmes</option></select>
   <select aria-label="Research evidence status" value={status} onChange={e=>setStatus(e.target.value)}><option value="all">All evidence</option>{Object.entries(LABELS).map(([id,label])=><option key={id} value={id}>{label}</option>)}</select>
   <select aria-label="Research check date" value={date} onChange={e=>setDate(e.target.value)}><option value="all">All check dates</option>{dates.map(d=><option value={d} key={d}>{dateLabel(d)}</option>)}</select>
  </div>
  {error&&<div role="alert" className="error-banner">{error}<button onClick={load}>Try again</button></div>}
  {loading&&!data?<p role="status">Loading regional research…</p>:!visible.length&&!error?<div className="large-empty"><h2>No company checks match these filters</h2><button className="button secondary" onClick={reset}>Reset research filters</button></div>:sections.map(section=><section className="regional-section" key={section.id} aria-label={section.title}>
   <div className="regional-section-heading"><h2>{section.title}</h2><span>{section.checks.length} dated checks</span></div>
   <div className="regional-grid">{section.checks.map(check=><article className="regional-card" key={check.id}>
    <div className="regional-card-top"><h3>{check.company}</h3><span className={`pill regional-status-${check.classification}`}>{LABELS[check.classification]||'Needs verification'}</span></div>
    <p className="regional-location"><MapPin size={15}/>{check.location}</p>
    <div className="regional-dates"><span><CalendarDays size={14}/>Checked <time dateTime={check.checkedAt}>{researchDate(check.checkedAt)}</time></span><span>Original publication: {check.originalPublishedAt?<time dateTime={check.originalPublishedAt}>{researchDate(check.originalPublishedAt)}</time>:'not verified'}</span></div>
    {check.publicationNote&&<p className="regional-date-note">{check.publicationNote}</p>}
    <p>{check.summary}</p>
    <div className="regional-tracks">{check.opportunityType&&<span className="pill">{check.opportunityType}</span>}{(check.roleTracks||[]).filter(t=>t!=='Programme'&&t!==check.opportunityType).map(t=><span className="pill" key={t}>{t==='Internship'?'Internships':t}</span>)}</div>
    {(check.jobIds||[]).map(id=>{const j=byId.get(id),publicJob=publicById.get(id);return j&&publicJob?<div className="regional-linked-role" key={id}><button className="text-button" onClick={()=>onOpenRole(id)}>{publicJob.title}<ArrowUpRight size={14}/></button><span>{stipend(publicJob)}{publicJob.advertisedCompensation?.label?` · ${publicJob.advertisedCompensation.label}`:''} · {publicJob.status==='closed'?'Archived research':'Review current intake and terms'}</span></div>:null;})}
    {check.limitations&&<p className="regional-limits"><strong>Check before acting:</strong> {check.limitations}</p>}
    {check.nextAction&&<p className="regional-next"><strong>Next action:</strong> {check.nextAction}</p>}
    {check.nextCheckAt&&<p className="regional-recheck">Next research check: <time dateTime={check.nextCheckAt}>{researchDate(check.nextCheckAt)}</time></p>}
    <div className="regional-sources">{(check.sources||[]).map((source,i)=><div key={source.url+'-'+i}><SourceLink source={source}/>{source.note&&<small>{source.note}</small>}</div>)}</div>
   </article>)}</div>
  </section>)}
  <p className="page-footnote">This regional sweep accepts older and undated posts. Check dates do not renew publication dates,deadlines or cohorts. Your browser’s company blacklist applies here;saved applications remain in Applications.</p>
 </div>;
}
