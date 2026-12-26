/* RM-15: synthetic receipt-bound compensation, not a production undo stack.
 * Domain processing is separate from view state; no external data or persistence. */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.Reversal = api;
})(typeof globalThis === 'object' ? globalThis : this, function () {
  'use strict';
  const freeze = Object.freeze;
  const copy = row => freeze({...row});
  function create() {
    // All IDs and receipts are synthetic. Revision changes include dependent edits.
    const records = new Map([
      ['P-101', {id:'P-101', name:'Atlas', revision:2, archived:true}],
      ['P-102', {id:'P-102', name:'Atlas Nord', revision:4, archived:true}],
      ['P-103', {id:'P-103', name:'Atlas Süd', revision:1, archived:false}],
      ['P-104', {id:'P-104', name:'Boreas', revision:3, archived:true}],
      ['P-105', {id:'P-105', name:'Cygnus', revision:5, archived:true}],
      ['P-106', {id:'P-106', name:'Delta', revision:2, archived:true}]
    ]);
    const originals = freeze([
      {id:'A-1', target:'P-101', before:1, after:2, outcome:'confirmed'},
      {id:'A-2', target:'P-102', before:3, after:4, outcome:'confirmed'},
      {id:'A-3', target:'P-103', before:1, after:null, outcome:'rejected'},
      {id:'A-4', target:'P-104', before:2, after:null, outcome:'unknown'},
      {id:'A-5', target:'P-105', before:4, after:5, outcome:'confirmed'},
      {id:'A-6', target:'P-106', before:1, after:2, outcome:'confirmed'}
    ].map(copy));
    const serviceResults = new Map();
    const denied = new Set();
    const outcomes = new Map();
    let snapshot = new Map(), preview = null, pending = null, serial = 0, last = null, filter = '';
    function sync() { snapshot = new Map([...records].map(([id,r])=>[id,copy(r)])); }
    sync();
    const find = id => originals.find(o=>o.id===id);
    function eligibility(id) {
      const o=find(id);
      if (!o) return 'missing';
      if (o.outcome !== 'confirmed') return o.outcome;
      if (outcomes.has(id)) return outcomes.get(id).status;
      const r=snapshot.get(o.target);
      if (!r || r.revision!==o.after || !r.archived) return 'conflict';
      return 'eligible';
    }
    function view() {
      return freeze({filter, preview, pending, last,
        rows:freeze(originals.filter(o=>o.target.toLowerCase().includes(filter)||snapshot.get(o.target)?.name.toLowerCase().includes(filter))
          .map(o=>freeze({...o, record:snapshot.get(o.target), eligibility:eligibility(o.id), result:outcomes.get(o.id)||null}))),
        oracle:freeze([...records.values()].map(copy))});
    }
    function setFilter(value) {
      if(pending) return false;
      const next=String(value).trim().toLowerCase();
      if(next!==filter) {filter=next;preview=null;}
      return true;
    }
    function refresh() { if(pending) return false; preview=null;sync();return true; }
    function prepare(id) {
      if(pending || !view().rows.some(r=>r.id===id) || eligibility(id)!=='eligible') return false;
      const o=find(id);
      preview=freeze({originalId:id,target:o.target,name:snapshot.get(o.target).name,expected:o.after});
      return true;
    }
    function cancel() { if(pending||!preview) return false; preview=null;return true; }
    function confirm() {
      if(pending||!preview||eligibility(preview.originalId)!=='eligible') return null;
      pending=freeze({...preview, commandId:'R-'+(++serial)});
      preview=null; return pending;
    }
    // Test harness only: emulate a concurrent edit or authorization change.
    function concurrentEdit(id) {const r=records.get(id);if(!r)return false; records.set(id,{...r,revision:r.revision+1});return true;}
    function deny(id) {denied.add(id);}
    // The test service validates original receipt and current revision independently.
    function execute(command, mode='normal') {
      if(!pending || command!==pending) return null;
      if(serviceResults.has(command.commandId)) return serviceResults.get(command.commandId);
      const o=find(command.originalId), r=records.get(command.target);
      let status;
      if(!o || o.outcome!=='confirmed' || o.target!==command.target || o.after!==command.expected || denied.has(command.target)) status='rejected';
      else if(!r || r.revision!==command.expected || !r.archived) status='conflict';
      else { records.set(r.id,{...r,archived:false,revision:r.revision+1});status='restored'; }
      const receipt=freeze({commandId:command.commandId,originalId:command.originalId,target:command.target,
        expected:command.expected,status,revision:status==='restored'?command.expected+1:null,archived:status==='restored'?false:null});
      // No automatic resend. Cache only the mock reply to prevent harness double execution.
      const reply=mode==='lost'?null:mode==='wrong'?freeze({...receipt,target:'P-999'}):receipt;
      serviceResults.set(command.commandId,reply);
      return reply;
    }
    function settle(command, receipt) {
      // Ignore callbacks detached from the current attempt; missing/malformed matching-attempt receipt is unknown.
      if(!pending||command!==pending) return false;
      const c=pending;
      let status='unknown';
      if(receipt && receipt.commandId===c.commandId && receipt.originalId===c.originalId &&
        receipt.target===c.target && receipt.expected===c.expected) {
        if(receipt.status==='restored' && receipt.revision===c.expected+1 && receipt.archived===false) status='restored';
        else if(['conflict','rejected'].includes(receipt.status) && receipt.revision===null && receipt.archived===null) status=receipt.status;
      }
      last=freeze({...c,status});outcomes.set(c.originalId,last);
      pending=null;sync();return true;
    }
    return freeze({view,eligibility,setFilter,refresh,prepare,cancel,confirm,concurrentEdit,deny,execute,settle});
  }
  return freeze({create});
});
