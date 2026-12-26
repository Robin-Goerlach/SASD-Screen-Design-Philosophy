/* RM-16 candidate: deterministic single-job simulator. A "step" is one
 * independently processed synthetic document; not a scheduler or durable worker. */
(function(root,factory){
  const api=factory();
  if(typeof module==='object'&&module.exports)module.exports=api;else root.JobModel=api;
})(typeof globalThis==='object'?globalThis:this,function(){
  'use strict';
  const freeze=Object.freeze;
  const manifest=freeze(['DOC-101','DOC-102','DOC-103','DOC-104','DOC-105'].map((id,i)=>freeze({id,name:['Atlas','Boreas','Cygnus','Delta','Eos'][i]})));
  function create(){
    let phase='idle', intent=null, pending=null, uncertain=null, checking=null, seq=0, job=null;
    const results=new Map(), journal=new Map(), effects=new Set(), delivered=new Map();
    function view(){
      const success=[...results.values()].filter(r=>r.status==='success').length;
      const rejected=results.size-success;
      const rows=manifest.map(item=>freeze({...item,status:results.get(item.id)?.status||
        (uncertain?.target===item.id?'unknown':pending?.target===item.id?'in-flight':
          phase==='canceled'?'not-run':'waiting')}));
      return freeze({phase,intent,job,pending,uncertain,checking,success,rejected,confirmed:results.size,
        total:manifest.length,waiting:rows.filter(r=>r.status==='waiting').length,
        notRun:rows.filter(r=>r.status==='not-run').length,rows:freeze(rows),oracle:freeze([...effects])});
    }
    function start(){
      if(phase!=='idle')return false;
      job=freeze({id:'J-1',manifest});phase='running';return true;
    }
    // Completion takes precedence when the final item is settled: nothing remains to stop.
    function atBoundary(){
      if(results.size===manifest.length){phase='completed';intent=null;return;}
      if(intent==='cancel'){phase='canceled';intent=null;return;}
      if(intent==='pause'){phase='paused';intent=null;return;}
      phase='running';
    }
    function requestPause(){
      if(phase!=='running')return false;
      intent='pause';
      if(pending)phase='pausing';else atBoundary();
      return true;
    }
    function requestCancel(){
      if(!['running','pausing','paused','blocked'].includes(phase)||intent==='cancel')return false;
      intent='cancel';
      if(phase==='blocked')return true; // preserve uncertainty; do not claim cancellation
      if(pending)phase='canceling';else atBoundary();
      return true;
    }
    function resume(){
      if(phase!=='paused')return false;
      phase='running';return true;
    }
    function begin(){
      if(phase!=='running'||pending||uncertain||checking)return null;
      const target=manifest.find(item=>!results.has(item.id));
      if(!target)return null;
      pending=freeze({jobId:job.id,stepId:'S-'+(++seq),target:target.id});
      return pending;
    }
    // Local, separate mock service. The harness delivers a step at most once;
    // repeated calls return the same simulated reply, including a lost reply.
    function execute(step,mode='normal'){
      if(step!==pending||!pending)return null;
      if(delivered.has(step.stepId))return delivered.get(step.stepId);
      if(mode==='drop-before'){delivered.set(step.stepId,null);return null;}
      const status=mode==='reject'?'rejected':'success';
      if(status==='success')effects.add(step.target);
      const receipt=freeze({...step,status});
      journal.set(step.stepId,receipt);
      const reply=mode==='lost'?null:mode==='wrong'?freeze({...receipt,target:'DOC-999'}):receipt;
      delivered.set(step.stepId,reply);
      return reply;
    }
    function valid(step,receipt){
      return !!receipt&&receipt.jobId===step.jobId&&receipt.stepId===step.stepId&&
        receipt.target===step.target&&['success','rejected'].includes(receipt.status);
    }
    function record(step,receipt){
      results.set(step.target,freeze({...step,status:receipt.status}));
    }
    function settle(step,receipt){
      if(!pending||step!==pending)return false;
      pending=null;
      if(!valid(step,receipt)){uncertain=step;phase='blocked';return true;}
      record(step,receipt);atBoundary();return true;
    }
    function beginLookup(){
      if(phase!=='blocked'||checking||!uncertain)return null;
      checking=freeze({lookupId:'L-'+(++seq),step:uncertain});return checking;
    }
    function read(lookup,mode='normal'){
      if(lookup!==checking||!checking||mode==='lost')return null;
      const receipt=journal.get(lookup.step.stepId)||null;
      return freeze({lookupId:mode==='wrong'?'L-wrong':lookup.lookupId,receipt});
    }
    function settleLookup(lookup,reply){
      if(!checking||lookup!==checking)return false;
      checking=null;
      if(!reply||reply.lookupId!==lookup.lookupId||!valid(uncertain,reply.receipt))return true;
      record(uncertain,reply.receipt);uncertain=null;
      // Even if no stop was previously requested, recovery does not auto-resume.
      if(intent!=='cancel')intent='pause';
      atBoundary();return true;
    }
    return freeze({view,start,requestPause,requestCancel,resume,begin,execute,settle,beginLookup,read,settleLookup});
  }
  return freeze({create});
});
