import test from 'node:test';
import assert from 'node:assert/strict';
import {mergeApplicationUpdate} from '../src/applicationUpdates.js';
const report={kind:'private-application-update',version:1,id:'synthetic-report',recordedAt:'2026-11-30T10:00:00Z',roleIds:['one','two']};
const feed=[{id:'one',company:'Example A',title:'Intern',status:'closed'},{id:'two',company:'Example B',title:'Intern'}];
test('application reports preserve notes, actual dates, advanced stages and archived feed history',()=>{
 const overrides={one:{notes:'Keep this',dueDate:'2026-12-03',privateField:{value:true}},two:{status:'interview',notes:'Panel',appliedAt:'2026-11-20',events:[{label:'Interview booked'}]}};
 const state={feed,custom:[],overrides};const result=mergeApplicationUpdate(state,report);
 assert.equal(result.overrides.one.status,'applied');assert.equal(result.overrides.one.notes,'Keep this');assert.equal(result.overrides.one.appliedAt,undefined);
 assert.equal(result.overrides.one.dueDate,'2026-12-03');assert.deepEqual(result.overrides.one.privateField,{value:true});
 assert.equal(result.overrides.two.status,'interview');assert.equal(result.overrides.two.appliedAt,'2026-11-20');assert.equal(result.overrides.two.events.length,2);
 assert.equal(overrides.one.status,undefined);assert.equal(overrides.two.events.length,1);assert.equal(feed[0].status,'closed');
 const again=mergeApplicationUpdate({...state,...result},report);assert.deepEqual(again,result);
});
test('unspecified private submissions remain private custom records without invented application dates',()=>{
 const custom={id:'private-example',company:'Example C',title:'CV submission — role unspecified',roleType:'Other',status:'applied',appliedAt:''};
 const patch={...report,roleIds:[],custom:[custom]};const state={feed,custom:[],overrides:{}};
 const once=mergeApplicationUpdate(state,patch);assert.equal(once.custom.length,1);assert.equal(once.custom[0].appliedAt,'');assert.equal(once.overrides[custom.id].status,'applied');
 assert.equal(mergeApplicationUpdate({...state,...once},patch).custom.length,1);
 assert.equal(feed.length,2);assert.throws(()=>mergeApplicationUpdate(state,{...report,roleIds:['missing']}),/missing role/);
 assert.throws(()=>mergeApplicationUpdate(state,{...report,custom:[{...custom,id:'one'}]}),/cannot replace/);
});
