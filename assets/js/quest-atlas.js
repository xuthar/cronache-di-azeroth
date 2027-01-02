(() => {
'use strict';
const $=id=>document.getElementById('qa-'+id), N=60;
const profileURL='https://raw.githubusercontent.com/xuthar/cronache-di-azeroth/live-blizzard/forever-progress.json';
const officialURL='https://raw.githubusercontent.com/xuthar/cronache-di-azeroth/live-quest-atlas/quest-atlas.json';
const labels={done:['✓','Completata'],active:['◷','In corso'],unseen:['○','Non nel diario'],unknown:['?','Non verificata']};
let quests=[],seed=[],profile=null,official=null, page=0,expanded=false, busy=false;
const number=n=>n.toLocaleString('it-IT');
const formatDate=d=>new Intl.DateTimeFormat('it-IT',{dateStyle:'medium',timeStyle:'short',timeZone:'Europe/Rome'}).format(d);
const norm=v=>String(v??'').toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu,'');
const positive=v=>Number.isInteger(v)&&v>0?v:null;
const array=a=>Array.isArray(a)?a.filter(x=>typeof x==='string'&&x.trim()):[];
const union=(a,b)=>[...new Set([...array(a),...array(b)])];
const text=(tag,str,cls)=>{const a=document.createElement(tag);a.textContent=str;if(cls)a.className=cls;return a};
const fetchJSON=async(url)=>{const res=await fetch(url,{cache:'no-store',signal:AbortSignal.timeout(15000)});if(!res.ok)throw Error('HTTP '+res.status);return res.json()};
async function fetchSeed(){const manifest=await fetchJSON('assets/data/quest-atlas/seed.json');if(!Array.isArray(manifest.files)||manifest.files.length>50||!manifest.files.every(f=>/^seed-\d{2}\.json$/.test(f)))throw Error('Invalid seed manifest');const rows=(await Promise.all(manifest.files.map(f=>fetchJSON('assets/data/quest-atlas/'+f)))).flat();if(rows.length!==manifest.count)throw Error('Incomplete seed');return {...manifest,quests:rows}}
function validateProfile(p){
 if(p?.source!=='BlizzardOfficialAPI'||p.apiRegion!=='eu')throw Error('Wrong source');
 const c=p.characters?.find(x=>x.id==='xuthar'&&x.name==='Xuthar Morvayne');const q=c?.officialDetails?.quests;
 if(!Number.isInteger(c?.level)||!Number.isInteger(q?.snapshotAt)||!Array.isArray(q.completedQuestIds)||!Array.isArray(q.inProgress)||q.completedQuestIds.some(x=>!positive(x))||q.inProgress.some(x=>!positive(x?.id)))throw Error('Invalid character');
 return {level:c.level,at:q.snapshotAt,done:new Set(q.completedQuestIds),active:new Set(q.inProgress.map(x=>x.id)),details:[...(q.completedQuestDetails||[]),...q.inProgress]};
}
function validCatalog(data,blizzard=false){
 if(data?.schemaVersion!==1||!Array.isArray(data.quests)||data.quests.length<4000||blizzard&&(data.source!=='BlizzardOfficialAPI'||data.namespace!=='static-forever-eu'))throw Error('Invalid catalogue');
 if(data.quests.some(q=>!positive(q?.id)||typeof q.title!=='string'||!q.title.trim())||new Set(data.quests.map(q=>q.id)).size!==data.quests.length)throw Error('Invalid quest record');return data;
}
function state(id){if(!profile)return 'unknown';if(profile.active.has(id))return 'active';if(profile.done.has(id))return 'done';return 'unseen'}
function merge(){
 const map=new Map(seed.map(q=>[q.id,{...q,areas:array(q.areas),categories:array(q.categories),types:array(q.types),verified:false}]));
 for(const q of official?.quests||[]){const old=map.get(q.id)||{};map.set(q.id,{...old,id:q.id,title:q.title,areas:union(q.areas,old.areas),categories:union(q.categories,old.categories),types:union(q.types,old.types),verified:true})}
 for(const q of profile?.details||[]){if(!positive(q.id))continue;const old=map.get(q.id)||{};map.set(q.id,{...old,id:q.id,title:q.title||q.name||old.title||`Quest #${q.id}`,areas:union(old.areas,q.area?[q.area]:[]),categories:array(old.categories),types:array(old.types),profileVerified:true})}
 // Preserve even a completion ID that has no metadata from any source.
 for(const id of [...(profile?.done||[]),...(profile?.active||[])])if(!map.has(id))map.set(id,{id,title:`Quest #${id}`,areas:[],categories:[],types:[],profileVerified:true});
 quests=[...map.values()].map(q=>({...q,faction:['Both','Alliance','Horde'].includes(q.faction)?q.faction:'Unknown',level:positive(q.level),minLevel:positive(q.minLevel),status:state(q.id),search:norm([q.id,q.title,...q.areas,...q.categories,...q.types,q.giver,q.place].join(' '))}));
}
function populate(id,field,placeholder){const el=$(id),old=el.value;el.replaceChildren(new Option(placeholder,''));const counts=new Map();for(const q of quests){const items=q[field].length?q[field]:['Non classificata'];for(const v of items)counts.set(v,(counts.get(v)||0)+1)}for(const [v,n] of [...counts].sort((a,b)=>a[0].localeCompare(b[0],'en')))el.add(new Option(`${v} (${number(n)})`,v));if([...el.options].some(o=>o.value===old))el.value=old;}
function matches(q,field,selected){return !selected||(selected==='Non classificata'?!q[field].length:q[field].includes(selected))}
function filtered(){const terms=norm($('search').value).replace(/#/g,'').trim().split(/\s+/).filter(Boolean);const min=Number($('min').value),max=Number($('max').value),f=$('faction').value,s=$('status').value;return quests.filter(q=>terms.every(t=>q.search.includes(t))&&matches(q,'areas',$('area').value)&&matches(q,'categories',$('category').value)&&matches(q,'types',$('type').value)&&(!s||s===q.status)&&(!f||q.faction===f||(['Alliance','Horde'].includes(f)&&q.faction==='Both'))&&(!min||q.level!==null&&q.level>=min)&&(!max||q.level!==null&&q.level<=max));}
function render(){const a=filtered(),sort=$('sort').value;const level=(q)=>q.level??999;const statusOrder={active:0,unseen:1,done:2,unknown:3};a.sort((x,y)=>sort==='title'?x.title.localeCompare(y.title):sort==='level-desc'?(y.level??-1)-(x.level??-1)||x.title.localeCompare(y.title):sort==='area'?(x.areas[0]||'~').localeCompare(y.areas[0]||'~')||level(x)-level(y):sort==='status'?statusOrder[x.status]-statusOrder[y.status]||level(x)-level(y):level(x)-level(y)||x.title.localeCompare(y.title));
 const pages=Math.max(1,Math.ceil(a.length/N));page=Math.max(0,Math.min(page,pages-1));$('count').textContent=`${number(a.length)} quest · ${number(a.filter(q=>q.status==='done').length)} completate · ${number(a.filter(q=>q.status==='active').length)} in corso`;$('page').textContent=`Pagina ${page+1} di ${pages}`;$('prev').disabled=page===0;$('next').disabled=page+1===pages;
 const frag=document.createDocumentFragment();for(const q of a.slice(page*N,(page+1)*N)){
  const tr=document.createElement('tr');const td=()=>document.createElement('td');const st=td(), lv=td(), title=td(), area=td(), fac=td();const [icon,label]=labels[q.status];const badge=text('span',`${icon} ${label}`,'qa-badge '+q.status);if(q.status==='active'&&profile?.done.has(q.id))badge.title='Già completata almeno una volta; ora nuovamente in corso';st.append(badge);lv.textContent=q.level??'n.d.';lv.title=q.level?`Livello quest (${q.levelSource||'fonte di comunità'})`:'Livello non disponibile';if(q.minLevel)lv.append(text('small','min. '+q.minLevel,'qa-detail'));
  const link=text('a',q.title,'qa-title');link.href='https://www.wowhead.com/forever/quest='+q.id;link.target='_blank';link.rel='noopener noreferrer';title.append(link,text('small',`#${q.id}${q.giver?' · '+q.giver:''}${q.place?' · '+q.place:''}`,'qa-detail'));title.append(text('span',q.verified?'Blizzard':q.profileVerified?'Profilo Blizzard':'Comunità','qa-source-tag'+(q.verified||q.profileVerified?' official':'')));
  area.append(text('span',q.areas.join(' · ')||'Zona n.d.'));if(q.categories.length||q.types.length)area.append(text('small',[...q.categories,...q.types].join(' · '),'qa-detail'));fac.textContent=q.faction==='Both'?'Entrambe':q.faction==='Unknown'?'n.d.':q.faction;
  tr.append(st,lv,title,area,fac);frag.append(tr);
 }
 if(!a.length){const tr=document.createElement('tr'),td=text('td','Nessun risultato. Prova a cambiare i filtri.','qa-empty');td.colSpan=5;tr.append(td);frag.append(tr)}$('rows').replaceChildren(frag);
}
function renderOverview(){const totals=[quests.length,profile?profile.done.size:null,profile?profile.active.size:null,profile?quests.filter(q=>q.status==='unseen').length:null];[...$('summary').children].forEach((el,i)=>el.querySelector('b').textContent=totals[i]===null?'n.d.':number(totals[i]));const count=quests.filter(q=>q.verified).length;const withLevels=quests.filter(q=>q.level!==null).length;$('catalog').textContent=`Catalogo: ${number(quests.length)} ID unici · ${number(withLevels)} con livello noto · ${official?number(count)+' nell’indice ufficiale ('+formatDate(new Date(official.generatedAt))+')':'indice comunitario (prima sincronizzazione ufficiale non disponibile)'}.`;$('available').disabled=!profile;}
function renderGroups(){const field=$('group').value,groups=new Map();for(const q of quests)for(const v of q[field].length?q[field]:['Non classificata']){const g=groups.get(v)||{name:v,total:0,done:0,active:0};g.total++;if(q.status==='done'||(q.status==='active'&&profile?.done.has(q.id)))g.done++;if(q.status==='active')g.active++;groups.set(v,g)}const all=[...groups.values()].sort((a,b)=>b.done-a.done||b.active-a.active||a.name.localeCompare(b.name));$('groups').replaceChildren(...all.slice(0,expanded?all.length:12).map(g=>{const btn=text('button','','qa-group-card');btn.type='button';btn.append(text('span',g.name),text('small',profile?`${g.done}/${g.total} ✓ · ${g.active} ◷`:`${g.total} quest`));const bar=document.createElement('progress');bar.max=g.total;bar.value=g.done;bar.setAttribute('aria-label',`${g.name}: ${g.done} di ${g.total}`);btn.append(bar);btn.onclick=()=>{clearFilters();$(field==='areas'?'area':field==='categories'?'category':'type').value=g.name;page=0;render();$('list-title').scrollIntoView({block:'start',behavior:'smooth'})};return btn}));$('group-more').hidden=all.length<=12;$('group-more').textContent=expanded?'Mostra meno gruppi':`Mostra tutti i ${all.length} gruppi`;}
function clearFilters(){for(const id of ['search','area','category','type','status','faction','min','max'])$(id).value='';$('sort').value='level';}
async function load(){if(busy)return;busy=true;$('refresh').disabled=true;$('feed').textContent='Sincronizzazione in corso…';try{
 const [s,p,o]=await Promise.allSettled([seed.length?Promise.resolve({quests:seed,schemaVersion:1}):fetchSeed(),fetchJSON(profileURL),fetchJSON(officialURL)]);
 if(s.status==='fulfilled')seed=validCatalog(s.value).quests;else if(!seed.length)throw Error('Catalogo di base non disponibile');
 let live=false;
 if(p.status==='fulfilled'){try{profile=validateProfile(p.value);live=true}catch{}}
 if(!live&&!profile){try{profile=validateProfile(await fetchJSON('assets/data/quest-atlas/profile.json'))}catch{profile=null}}
 if(o.status==='fulfilled'){try{official=validCatalog(o.value,true)}catch{}}
 if(!official){try{official=validCatalog(await fetchJSON('assets/data/quest-atlas/official.json'),true)}catch{}}
 merge();populate('area','areas','Tutte le zone');populate('category','categories','Tutte le categorie');populate('type','types','Tutti i tipi');renderOverview();renderGroups();render();
 $('feed').textContent=profile?`${live?'✓ Profilo Blizzard EU':'⚠ Ultima copia verificata (feed non disponibile)'} · Xuthar Morvayne · Livello ${profile.level} · ${formatDate(new Date(profile.at*1000))}. Aggiornamento automatico tramite il profilo ufficiale.`:'⚠ Stato del personaggio non disponibile; nessuna missione marcata come non presa.';
 }catch(e){$('feed').textContent='Impossibile caricare il catalogo. Riprova con Aggiorna dati.';console.error('Quest atlas:',e.message)}finally{busy=false;$('refresh').disabled=false;}}
 for(const id of ['search','area','category','type','status','faction','min','max','sort'])$(id).addEventListener(id==='search'||id==='min'||id==='max'?'input':'change',()=>{page=0;render()});$('prev').onclick=()=>{page--;render()};$('next').onclick=()=>{page++;render();$('list-title').scrollIntoView({block:'start'})};$('clear').onclick=()=>{clearFilters();page=0;render()};$('available').onclick=()=>{if(profile){$('max').value=profile.level;$('status').value='unseen';$('faction').value='Alliance';page=0;render()}};$('alliance').onclick=()=>{$('faction').value='Alliance';page=0;render()};$('group').onchange=()=>{expanded=false;renderGroups()};$('group-more').onclick=()=>{expanded=!expanded;renderGroups()};$('refresh').onclick=load;load();
})();
