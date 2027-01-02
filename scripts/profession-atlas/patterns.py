#!/usr/bin/env python3
"""Build a factual teaching-item index from EverlookDB bulk tables. See README."""
import json,re,sys,collections
from pathlib import Path
src=Path(sys.argv[1]); out=Path(sys.argv[2]);out.mkdir(parents=True,exist_ok=True)
def load(name):return json.load(open(src/(name+'.json')))
raw=load('items');items={x['id']:x for x in raw['data']}
npcs={x['id']:x for x in load('npcs')['data']};quests={x['id']:x for x in load('quests')['data']}
spells=load('spells')['data']
profs=['Alchemy','Blacksmithing','Enchanting','Engineering','Leatherworking','Tailoring','Herbalism','Mining','Skinning','Cooking','First Aid','Fishing']
links=collections.defaultdict(list)
for s in spells:
 if s['skill'] in profs and s['recipe'] and not s['internal'] and not s['season']:
  links[s['recipe']].append(s)
groups=collections.defaultdict(list); refs={}
def reference(kind,id):
 key=kind+':'+str(id)
 if key in refs:return key
 if kind in ('vendor','drop','skinning','pickpocket'):
  n=npcs.get(id,{})
  mob=n.get('mob','')
  faction=('Alliance' if mob=='horde' else 'Horde' if mob=='alliance' else 'Neutrale' if not mob and n else 'Non determinata') if kind=='vendor' else ''
  refs[key]=[n.get('name','NPC #'+str(id)),n.get('zone',''),faction,n.get('evidence','')]
 elif kind=='quest':
  q=quests.get(id,{})
  refs[key]=[q.get('name','Quest #'+str(id)),q.get('zone',''),q.get('faction',''),q.get('giver','') or npcs.get(q.get('giver_id'),{}).get('name','')]
 elif kind=='container':
  q=items.get(id,{})
  refs[key]=[q.get('name','Oggetto #'+str(id)),'','','']
 else:
  refs[key]=['#'+str(id),'','','']
 return key
for i in items.values():
 ps=set(s['skill'] for s in links[i['id']])
 if i['category']=='Recipe' and i['type'] in profs:ps.add(i['type'])
 if not ps or i['internal']:continue
 keys=list(dict.fromkeys(reference(k.strip(),int(v)) for k,v in re.findall(r'([a-z ]+):(\d+)',i['source_ids'] or '') if k.strip()))
 for p in ps:
  s=[s for s in links[i['id']] if s['skill']==p]
  ranks=[x['skillrank'] for x in s if x['skillrank']>0]
  groups[p].append(dict(id=i['id'],name=i['name'],skill=i['skill'] or (min(ranks) if ranks else 0),level=i['reqlevel'],available=i['obtainable'],ways=i['source'].split(', ') if i['source'] else [],sources=keys,spells=[[x['id'],x['name']] for x in s],price=i['buy'] if 'vendor' in i['source'].split(', ') else 0,cost=i['buy_cost']))
def write(name,obj): (out/name).write_text(json.dumps(obj,ensure_ascii=False,separators=(',',':'))+'\n')
stats={}
for p in profs:
 rows=sorted(groups[p],key=lambda x:(x['skill'] or 99999,x['name'],x['id']))
 write(p.lower().replace(' ','-')+'-patterns.json',rows)
 avail=[r for r in rows if r['available']==1]
 stats[p]=[len(rows),len(avail),sum(bool(r['sources']) for r in avail)]
write('pattern-refs.json',refs);write('pattern-index.json',dict(build=raw['build'],professions=stats))
print(stats);print('refs',len(refs),'all',sum(x[0] for x in stats.values()),'available',sum(x[1] for x in stats.values()),'named',sum(x[2] for x in stats.values()))
