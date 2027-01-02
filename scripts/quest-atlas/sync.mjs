// Read official Blizzard Forever public game data only. No account data or credentials in output.
import {writeFile} from 'node:fs/promises';
const base='https://eu.api.blizzard.com/data/wow/quest/';
const id=process.env.BLIZZARD_CLIENT_ID, secret=process.env.BLIZZARD_CLIENT_SECRET;
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const name=v=>typeof v==='string'?v:(v?.en_GB||v?.en_US||'');
async function request(url,opts={}){
 for(let i=0;i<4;i++){
  let res;
  try {res=await fetch(url,{...opts,signal:AbortSignal.timeout(25000)});}catch{if(i===3)throw Error('Network failure');await wait(1000*(i+1));continue}
  if(res.ok)return res.json();
  if(![429,500,502,503,504].includes(res.status)||i===3)throw Error('Blizzard HTTP '+res.status+' at '+new URL(url).pathname);
  await wait(Math.max(1000*(i+1),Math.min(60000,(Number(res.headers.get('retry-after'))||0)*1000)));
 }
}
async function main(){
 if(!id||!secret)throw Error('Missing configured Blizzard credentials');
 const auth=await request('https://eu.battle.net/oauth/token',{method:'POST',headers:{Authorization:'Basic '+Buffer.from(id+':'+secret).toString('base64'),'Content-Type':'application/x-www-form-urlencoded'},body:'grant_type=client_credentials'});
 if(typeof auth.access_token!=='string')throw Error('No token');
 const get=path=>request(base+path+'?namespace=static-forever-eu&locale=en_GB',{headers:{Authorization:'Bearer '+auth.access_token,Accept:'application/json'}});
 const groups=[],quests=new Map();
 for(const [kind,key,field] of [['area','areas','areas'],['category','categories','categories'],['type','types','types']]){
  const index=await get(kind+'/index');
  if(!Array.isArray(index[key])||!index[key].length)throw Error('Invalid index '+kind);
  console.log(kind+' groups: '+index[key].length);
  let next=0;
  async function worker(){while(next<index[key].length){
   const ref=index[key][next++];if(!Number.isInteger(ref.id)||ref.id<0)throw Error('Invalid group ID');
   const detail=await get(kind+'/'+ref.id);
   const label=name(detail[kind])||name(ref.name);
   if(!label||Number(detail.id)!==ref.id||!Array.isArray(detail.quests))throw Error('Invalid '+kind+' group '+ref.id);
   groups.push({kind,id:ref.id,name:label,count:detail.quests.length});
   for(const r of detail.quests){
    const title=name(r.name)||name(r.title);if(!Number.isInteger(r.id)||r.id<=0||!title)continue;
    if(!quests.has(r.id))quests.set(r.id,{id:r.id,title,areas:[],categories:[],types:[],source:'BlizzardOfficialAPI'});
    const q=quests.get(r.id);if(!q[field].includes(label))q[field].push(label);
   }
   await wait(160);
  }}
  await Promise.all(Array.from({length:3},worker));
 }
 if(quests.size<4000||groups.filter(g=>g.kind==='area').length<40)throw Error('Suspiciously incomplete catalogue; preserving previous data');
 const list=[...quests.values()].sort((a,b)=>a.id-b.id);
 for(const q of list)for(const k of ['areas','categories','types'])q[k].sort();
 const result={schemaVersion:1,source:'BlizzardOfficialAPI',namespace:'static-forever-eu',generatedAt:new Date().toISOString(),groups:groups.sort((a,b)=>a.kind.localeCompare(b.kind)||a.id-b.id),quests:list};
 await writeFile(process.argv[2],JSON.stringify(result)+'\n');
 console.log('Official quest catalogue: '+list.length+' distinct IDs, '+groups.length+' groups.');
}
main().catch(e=>{console.error(e.message);process.exitCode=1});
