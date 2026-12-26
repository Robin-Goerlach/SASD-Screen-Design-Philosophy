/* RM-17: synthetic notification lifecycle and target-scoped attention policy.
 * No external data or real access control. Only the test-source emits conditions. */
(function(root,factory){
  const api=factory();
  if(typeof module==='object'&&module.exports)module.exports=api;else root.NoticeModel=api;
})(typeof globalThis==='object'?globalThis:this,function(){
  'use strict';
  const freeze=Object.freeze;
  const targets=freeze(['P-101','P-102']);
  const catalog=freeze([
    freeze({key:'export:101',source:'export',target:'P-101',levels:freeze(['info'])}),
    freeze({key:'sync:101',source:'sync',target:'P-101',levels:freeze(['warning','blocker'])}),
    freeze({key:'sync:102',source:'sync',target:'P-102',levels:freeze(['warning','blocker'])}),
    freeze({key:'save:101',source:'save',target:'P-101',levels:freeze(['blocker'])})
  ]);
  const ranks={blocker:0,warning:1,info:2};
  // Attention candidate and actual announcement channel are separate.
  function channel(attention,eventTarget,currentTarget){
    if(attention==='assertive')return eventTarget===currentTarget?'assertive':'polite';
    return attention==='polite'?'polite':'none';
  }
  function create(){
    const records=new Map();
    function receive(event){
      if(!event||typeof event!=='object')return freeze({accepted:false,attention:'none'});
      const {key,source,target,revision,level,state}=event;
      const def=catalog.find(c=>c.key===key);
      if(!def||source!==def.source||target!==def.target||!Number.isSafeInteger(revision)||revision<1||
          !def.levels.includes(level)||!['active','cleared'].includes(state))
        return freeze({accepted:false,attention:'none'});
      const previous=records.get(key);
      // Older/same revision cannot change even presentation flags; conflicting payloads are rejected.
      if(previous&&revision<=previous.revision)return freeze({accepted:false,attention:'none'});
      const material=!previous||previous.level!==level||previous.state!==state;
      const row=freeze({key,source,target,revision,level,state,
        seen:material?false:previous.seen,deferred:material?false:previous.deferred});
      records.set(key,row);
      // An authoritative clear may be observed first (tombstone), but does not assert an earlier active observation.
      const attention=!material?'none':state==='active'&&level==='blocker'?'assertive':'polite';
      return freeze({accepted:true,attention});
    }
    function update(key,revision,change){
      const row=records.get(key);
      if(!row||row.revision!==revision)return false;
      const fields=change(row);
      if(!fields)return false;
      records.set(key,freeze({...row,...fields}));return true;
    }
    function acknowledge(key,revision){return update(key,revision,r=>r.seen?null:{seen:true});}
    function defer(key,revision){
      return update(key,revision,r=>r.state==='active'&&r.level==='warning'&&!r.deferred?{deferred:true}:null);
    }
    function restore(key,revision){return update(key,revision,r=>r.deferred?{deferred:false}:null);}
    function canProceed(target){
      return targets.includes(target)&&![...records.values()].some(r=>r.target===target&&r.state==='active'&&r.level==='blocker');
    }
    function view(){
      const all=[...records.values()].sort((a,b)=>ranks[a.level]-ranks[b.level]||catalog.findIndex(c=>c.key===a.key)-catalog.findIndex(c=>c.key===b.key));
      const active=all.filter(r=>r.state==='active');
      const blockers=active.filter(r=>r.level==='blocker').length;
      const warnings=active.filter(r=>r.level==='warning').length;
      const deferred=active.filter(r=>r.deferred).length;
      // Even a seen blocker stays prominent; deferred warnings always remain in the full overview and counters.
      const attention=all.filter(r=>r.state==='active'&&(r.level==='blocker'||(r.level==='warning'&&!r.deferred)||(r.level==='info'&&!r.seen)));
      return freeze({all:freeze(all),attention:freeze(attention),blockers,warnings,deferred,unseen:all.filter(r=>!r.seen).length});
    }
    return freeze({receive,acknowledge,defer,restore,canProceed,view});
  }
  return freeze({create,catalog,targets,channel});
});
