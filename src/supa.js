// ---- Shared ratings and photos, stored in Supabase ----
const SUPA_URL='';
const SUPA_KEY='';
function supaH(extra){const h={'apikey':SUPA_KEY,'Authorization':'Bearer '+SUPA_KEY};for(const k in extra)h[k]=extra[k];return h}
function rid(){const b=new Uint8Array(16);crypto.getRandomValues(b);b[6]=(b[6]&15)|64;b[8]=(b[8]&63)|128;const x=Array.from(b,v=>v.toString(16).padStart(2,'0')).join('');return x.slice(0,8)+'-'+x.slice(8,12)+'-'+x.slice(12,16)+'-'+x.slice(16,20)+'-'+x.slice(20)}
let me_={};try{me_=JSON.parse(localStorage.getItem('ocg-me')||'{}')}catch(e){}
if(!me_.id){me_={id:rid(),token:rid()+rid()};try{localStorage.setItem('ocg-me',JSON.stringify(me_))}catch(e){}}
async function rpc(fn,body){const r=await fetch(SUPA_URL+'/rest/v1/rpc/'+fn,{method:'POST',headers:supaH({'Content-Type':'application/json'}),body:JSON.stringify(body)});if(!r.ok){let m='';try{m=(await r.json()).message||''}catch(e){}throw new Error(m||('Error '+r.status))}}
async function rpcGet(fn){const r=await fetch(SUPA_URL+'/rest/v1/rpc/'+fn,{method:'POST',headers:supaH({'Content-Type':'application/json'}),body:'{}'});if(!r.ok)throw new Error('Error '+r.status);return r.json()}
async function getJSON(path){const r=await fetch(SUPA_URL+'/rest/v1/'+path,{headers:supaH({})});if(!r.ok)throw new Error('Error '+r.status);return r.json()}
function friendly(e){const m=(e&&e.message)||'';if(/slow down/.test(m))return'You\'re posting a lot. Try again in a bit.';if(/duplicate|unique|taken/.test(m))return'Someone already has that emoji. If it\'s yours from another phone or link, tap "I have a code".';if(/bad code/.test(m))return'That code didn\'t work. Check it and try again.';if(/too many new/.test(m))return'Too many new people joined today. Try again tomorrow.';if(/not allowed/.test(m))return'This phone can\'t post right now.';return'Couldn\'t save that. Check your connection and try again.'}
function photoSrc(p,id){if(!p)return null;if(p==='local')return localUrls[id]||null;return SUPA_URL+'/storage/v1/object/public/photos/'+p.split('/').map(encodeURIComponent).join('/')}
async function loadShared(){if(!canPost)return;try{const[revs,profs]=await Promise.all([rpcGet('get_reviews'),rpcGet('get_profiles')]);
 const s={};for(const p of profs){s[p.id]={items:{},emoji:p.emoji||'',name:p.name||''};names[p.id]=p.name||''}
 for(const r of revs){if(!s[r.device_id])continue;s[r.device_id].items[r.shop]={r:r.rating||0,p:r.photo_path||''}}
 if(!s[uid])s[uid]={items:{},emoji:'',name:''};shared=s;sharedReady=true;render()}catch(e){}}
async function loadNames(){}
function setEmoji(e){if(!canPost||!sharedReady)return;const inp=document.getElementById('myname');const name=((inp&&inp.value)||window._draft||(shared[uid]||{}).name||'').trim().slice(0,24);
 if(!name){postMsg='Type your name first.';render();return}
 const cur=shared[uid]||{items:{}};const prev={emoji:cur.emoji,name:cur.name};cur.emoji=e;cur.name=name;names[uid]=name;shared[uid]=cur;pickOpen='';postMsg='';render();
 rpc('save_profile',{p_id:uid,p_token:me_.token,p_name:name,p_emoji:e}).catch(err=>{cur.emoji=prev.emoji;cur.name=prev.name;names[uid]=prev.name;postMsg=friendly(err);render()})}
function emojiPicker(sid){const mine_=shared[uid]||{};const me=mine_.emoji;const taken={};for(const u in shared)if(u!==uid&&shared[u].emoji)taken[shared[u].emoji]=1;
 const claimUI=window._claimOpen===sid?`<div class="pick"><label class="me" for="claimcode">Code from your other phone or link</label><input id="claimcode" class="nm" maxlength="12" autocapitalize="characters" autocomplete="off" placeholder="ABCD-1234"> <button class="btn sm" data-doclaim="${sid}">Use code</button></div>`:'';
 if(pickOpen!==sid)return (me?`<p class="me">You post as <span class="em">${esc(me)}</span> ${esc(mine_.name||'')} <button class="lnk" data-pick="${sid}">Change</button> <button class="lnk" data-getcode="${sid}">Use on another phone</button></p>${window._code&&window._codeFor===sid?`<p class="who">Your code: <b class="code">${esc(window._code)}</b>. On your other phone or link, open any shop you tried, tap "I have a code" and type it in. It works once a new code is made, so keep it private.</p>`:''}`:`<p class="me"><button class="lnk" data-pick="${sid}">Pick your name and emoji</button> to post ratings, or <button class="lnk" data-claim="${sid}">I have a code</button></p>`)+claimUI;
 return`<div class="pick"><label class="me" for="myname">Your name</label><input id="myname" class="nm" maxlength="24" autocomplete="nickname" value="${esc(window._draft!=null?window._draft:(mine_.name||''))}" placeholder="First name"><p class="me">Pick your emoji</p><p class="who">Already picked one on another phone or link? <button class="lnk" data-claim="${sid}">I have a code</button></p>${claimUI}<div class="emos">${EMO.map(e=>`<button class="emo" data-emo="${e}" ${taken[e]?'disabled aria-label="'+e+' taken"':''} aria-pressed="${e===me}">${e}</button>`).join('')}</div></div>`}
async function setMine(id,patch){
 if(canPost){if(!sharedReady){postMsg='Still loading, try again in a moment.';render();return}
  const cur=shared[uid]||{items:{}};if(!cur.emoji){pickOpen=id;postMsg='Pick your name and emoji first.';render();return}
  const old=cur.items[id];const n={};const o=old||{};for(const k in o)n[k]=o[k];for(const k in patch)n[k]=patch[k];
  if(n.r||n.p)cur.items[id]={r:n.r||0,p:n.p||''};else delete cur.items[id];shared[uid]=cur;postMsg='';render();
  try{await rpc('save_review',{p_id:uid,p_token:me_.token,p_shop:id,p_rating:n.r||0,p_photo:n.p||''})}catch(e){if(old)cur.items[id]=old;else delete cur.items[id];postMsg=friendly(e);render()}
  return}
 const n={};const o=notes[id]||{};for(const k in o)n[k]=o[k];for(const k in patch)n[k]=patch[k];if(n.r||n.p)notes[id]=n;else delete notes[id];save();render()}
function shrink(file){return new Promise(res=>{const url=URL.createObjectURL(file);const img=new Image();img.onload=()=>{const sc=Math.min(1,1400/Math.max(img.naturalWidth,img.naturalHeight));const c=document.createElement('canvas');c.width=Math.round(img.naturalWidth*sc);c.height=Math.round(img.naturalHeight*sc);c.getContext('2d').drawImage(img,0,0,c.width,c.height);URL.revokeObjectURL(url);c.toBlob(b=>res(b||file),'image/jpeg',.85)};img.onerror=()=>{URL.revokeObjectURL(url);res(file)};img.src=url})}
async function addPhoto(id,file){if(!file||!/^image\//.test(file.type))return;
 if(canPost&&!(shared[uid]||{}).emoji){pickOpen=id;postMsg='Pick your name and emoji first.';render();return}
 notes[id]=notes[id]||{};notes[id].busy=1;render();const blob=await shrink(file);
 const clear=()=>{if(notes[id]){delete notes[id].busy;if(!Object.keys(notes[id]).length)delete notes[id]}};
 if(canPost){const path=uid+'/'+id+'-'+Date.now()+'.jpg';
  try{const r=await fetch(SUPA_URL+'/storage/v1/object/photos/'+path,{method:'POST',headers:supaH({'Content-Type':'image/jpeg','x-upsert':'false'}),body:blob});if(!r.ok)throw new Error('upload '+r.status);clear();await setMine(id,{p:path})}
  catch(e){clear();postMsg='Photo upload failed. Try a smaller photo.';render()}return}
 try{await idbPut(id,blob);if(localUrls[id])URL.revokeObjectURL(localUrls[id]);localUrls[id]=URL.createObjectURL(blob);clear();setMine(id,{p:'local'})}catch(e){clear();render()}}
if(SUPA_URL&&SUPA_KEY){uid=me_.id;canPost=true;loadShared();setInterval(loadShared,60000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)loadShared()})}
document.addEventListener('input',e=>{if(e.target&&e.target.id==='myname')window._draft=e.target.value});

async function claimCode(code){try{const r=await fetch(SUPA_URL+'/rest/v1/rpc/claim_profile',{method:'POST',headers:supaH({'Content-Type':'application/json'}),body:JSON.stringify({p_code:code,p_token:me_.token})});
 const j=await r.json().catch(()=>null);if(!r.ok)throw new Error((j&&j.message)||'Error');const row=Array.isArray(j)?j[0]:j;if(!row||!row.id)throw new Error('bad code');
 me_={id:row.id,token:me_.token};try{localStorage.setItem('ocg-me',JSON.stringify(me_))}catch(e){}uid=me_.id;window._claimOpen='';pickOpen='';postMsg='Welcome back, '+(row.name||'')+' '+(row.emoji||'')+'!';sharedReady=false;await loadShared()}catch(e){postMsg=friendly(e);render()}}
async function makeCode(sid){try{const r=await fetch(SUPA_URL+'/rest/v1/rpc/get_code',{method:'POST',headers:supaH({'Content-Type':'application/json'}),body:JSON.stringify({p_id:uid,p_token:me_.token})});const j=await r.json();if(!r.ok)throw new Error(j&&j.message);window._code=j;window._codeFor=sid;render()}catch(e){postMsg=friendly(e);render()}}
document.addEventListener('click',e=>{const t=e.target;if(!t.closest)return;
 if(t.closest('#prof')){const em=t.closest('[data-emo]');if(em){setEmoji(em.dataset.emo);return}const pk=t.closest('[data-pick]');if(pk){pickOpen=pk.dataset.pick;render();return}}
 const c=t.closest('[data-claim]');if(c){window._claimOpen=c.dataset.claim;render();const i=document.getElementById('claimcode');if(i)i.focus();return}
 const d=t.closest('[data-doclaim]');if(d){const i=document.getElementById('claimcode');if(i&&i.value.trim())claimCode(i.value.trim());return}
 const g=t.closest('[data-getcode]');if(g){makeCode(g.dataset.getcode)}});
function render(){_render0();renderAdd();const p=document.getElementById('prof');if(!p)return;if(!canPost||!sharedReady){p.innerHTML='';return}const a=document.activeElement&&document.activeElement.id;p.innerHTML=emojiPicker('prof')+(postMsg?`<p class="who">${esc(postMsg)}</p>`:'');if(a){const el=document.getElementById(a);if(el&&p.contains(el))el.focus()}}

var addOpen=false,addFile=null,addPrev='',addBusy=false,addMsg='';
function renderAdd(){const box=document.getElementById('addbox');const btn=document.getElementById('tabAdd');if(!box)return;box.hidden=!addOpen;if(btn){btn.setAttribute('aria-expanded',addOpen);btn.setAttribute('aria-pressed',addOpen)}if(!addOpen)return;
 if(box.contains(document.activeElement)&&document.activeElement.tagName!=='BUTTON'&&document.activeElement.type!=='file')return;
 const hasMe=canPost&&sharedReady&&(shared[uid]||{}).emoji;
 const nm=(document.getElementById('sgname')||{}).value||'',nt=(document.getElementById('sgnote')||{}).value||'';
 box.innerHTML=`<h2>Add a spot</h2><p class="who">Type a shop or pop-up name, or upload a screenshot from TikTok, Instagram or anywhere. It gets checked and added to the guide.</p>`+
 (!canPost||!sharedReady?`<p class="who">Loading…</p>`:!hasMe?`<p class="me">First pick your name and emoji so we know who sent it.</p>${emojiPicker('add')}`:
 `<label class="me" for="sgname">Name of the shop or pop-up</label><input id="sgname" class="nm" maxlength="120" autocomplete="off" value="${esc(nm)}" placeholder="e.g. Paperback Coffee">
 <label class="me" for="sgnote">Anything else? (optional)</label><textarea id="sgnote" class="nm" maxlength="1000" placeholder="Where it is, what to order, an Instagram handle or link">${esc(nt)}</textarea>
 <div class="row2"><label class="btn sm">${addFile?'Change screenshot':'Add a screenshot'}<input type="file" accept="image/*" id="sgfile" class="vh"></label>${addFile?'<button class="lnk" id="sgclear">Remove</button>':''}</div>
 ${addPrev?`<img src="${addPrev}" alt="Your screenshot">`:''}
 <div class="row2" style="margin-top:10px"><button class="btn" id="sgsend" ${addBusy?'disabled':''}>${addBusy?'Sending…':'Send'}</button></div>`)+
 (addMsg?`<p class="who" role="status">${esc(addMsg)}</p>`:'')}
async function sendSuggestion(){const name=((document.getElementById('sgname')||{}).value||'').trim(),note=((document.getElementById('sgnote')||{}).value||'').trim();
 if(!name&&!note&&!addFile){addMsg='Type a name or add a screenshot first.';renderAdd();return}
 addBusy=true;addMsg='';renderAdd();
 try{let path='';if(addFile){const blob=await shrink(addFile);path=uid+'/suggest-'+Date.now()+'.jpg';
   const r=await fetch(SUPA_URL+'/storage/v1/object/photos/'+path,{method:'POST',headers:supaH({'Content-Type':'image/jpeg','x-upsert':'false'}),body:blob});if(!r.ok)throw new Error('upload '+r.status)}
  await rpc('submit_suggestion',{p_id:uid,p_token:me_.token,p_name:name,p_note:note,p_photo:path});
  addFile=null;if(addPrev)URL.revokeObjectURL(addPrev);addPrev='';const a=document.getElementById('sgname'),b=document.getElementById('sgnote');if(a)a.value='';if(b)b.value='';
  addMsg='Thanks! Got it'+(name?': '+name:'')+'. It will show up in the guide once it has been checked.'}catch(e){addMsg=friendly(e)}
 addBusy=false;renderAdd()}
document.addEventListener('click',e=>{const t=e.target;if(!t.closest)return;
 if(t.closest('#tabAdd')){addOpen=!addOpen;addMsg='';if(addOpen&&canPost&&sharedReady&&!(shared[uid]||{}).emoji)pickOpen='add';renderAdd();if(addOpen)document.getElementById('addbox').scrollIntoView({behavior:'smooth',block:'start'});return}
 if(t.closest('#addbox')){const em=t.closest('[data-emo]');if(em){setEmoji(em.dataset.emo);return}
  if(t.closest('#sgsend')){sendSuggestion();return}
  if(t.closest('#sgclear')){addFile=null;if(addPrev)URL.revokeObjectURL(addPrev);addPrev='';renderAdd();return}}});
document.addEventListener('change',e=>{if(e.target&&e.target.id==='sgfile'){const f=e.target.files&&e.target.files[0];if(!f)return;addFile=f;if(addPrev)URL.revokeObjectURL(addPrev);addPrev=URL.createObjectURL(f);renderAdd()}});
