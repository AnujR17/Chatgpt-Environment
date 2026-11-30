import {MAX_BACKUP_BYTES,validateBackup} from './model.js';

// Imported reports stay in this browser. They never change the public feed.
export function mergeApplicationUpdate({feed,custom,overrides},payload) {
  if (!payload || payload.kind!=='private-application-update' || payload.version!==1 ||
      typeof payload.id!=='string' || !payload.id || typeof payload.recordedAt!=='string' ||
      Number.isNaN(Date.parse(payload.recordedAt)) || !Array.isArray(payload.roleIds) ||
      payload.roleIds.length>500 || JSON.stringify(payload).length>MAX_BACKUP_BYTES) {
    throw Error('Choose a valid private application update.');
  }
  const incoming=payload.custom || [];
  validateBackup({version:1,custom:incoming,overrides:{}});
  if (new Set(incoming.map(job=>job.id)).size!==incoming.length) throw Error('Private role IDs must be unique.');
  const existingIds=new Set([...feed,...custom].map(job=>job.id));
  if (incoming.some(job=>feed.some(existing=>existing.id===job.id))) throw Error('A private role cannot replace a public role.');
  const nextCustom=[...custom,...incoming.filter(job=>!existingIds.has(job.id))];
  const jobs=new Map([...feed,...nextCustom].map(job=>[job.id,job]));
  const ids=[...new Set([...payload.roleIds,...incoming.map(job=>job.id)])];
  if (!ids.length || ids.some(id=>typeof id!=='string' || ['__proto__','constructor','prototype'].includes(id) || !jobs.has(id))) throw Error('An application update references a missing role. Load the current board before importing it.');
  const nextOverrides={...overrides};
  for (const id of ids) {
    const previous=overrides[id] || {};
    const events=previous.events || jobs.get(id).events || [];
    if (!Array.isArray(events)) throw Error('Saved application history is invalid; export a backup before importing.');
    const status=previous.status || (custom.find(job=>job.id===id)?.status);
    const preserveStage=['assessment','interview','offer','closed'].includes(status);
    const alreadyRecorded=events.some(event=>event.reportId===payload.id);
    nextOverrides[id]={...previous,status:preserveStage?status:'applied',
      events:alreadyRecorded?events:[...events,{at:payload.recordedAt,reportId:payload.id,
        label:'Application reported; exact submission date not supplied'}]};
    // Deliberately do not set appliedAt from the report/import date.
  }
  return {custom:nextCustom,overrides:nextOverrides,count:ids.length};
}
