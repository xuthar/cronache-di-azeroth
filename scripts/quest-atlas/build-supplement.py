#!/usr/bin/env python3
'''Extract only factual metadata from public EverlookDB bulk download. No quest prose.''' 
import json,sys
from pathlib import Path
source=Path(sys.argv[1]);root=Path(sys.argv[2]);m=json.loads((root/'seed.json').read_text());seed={q['id']:q for f in m['files'] for q in json.loads((root/f).read_text())};raw=json.loads(source.read_text()); rows=[]
profession={'Alchemy','Blacksmithing','Cooking','Enchanting','Engineering','First Aid','Fishing','Herbalism','Leatherworking','Mining','Skinning','Tailoring','Camping','Crafting','Professions'}
for q in raw['data']:
    id=q['id'];old=seed.get(id,{})
    if not q.get('name') or not isinstance(id,int) or id<=0:continue
    category=[s for s in [q.get('category'),*(q.get('class') or '').split(', ')] if s]
    zone=q.get('zone');areas=[zone] if zone and zone not in profession and zone not in category else []
    if zone in profession:category.append(zone)
    types=[q['type'].title()] if q.get('type') not in ('normal','',None) else []
    if q.get('repeat') not in ('no',None,''):category.append('Repeatable')
    level=q.get('level') if q.get('level',0)>0 and not old.get('level') else None
    minlevel=q.get('reqlevel') if q.get('reqlevel',0)>0 and not old.get('minLevel') else None
    faction=q.get('faction','').title() if not old.get('faction') or old['faction']=='Unknown' else None
    new={'id':id,'title':q['name'],'level':level,'minLevel':minlevel,'faction':faction,'areas':[x for x in areas if x not in old.get('areas',[])],'categories':[x for x in set(category) if x not in old.get('categories',[])],'types':[x for x in types if x not in old.get('types',[])],'giver':q.get('giver') if not old.get('giver') else None,'internal':bool(q.get('internal')),'levelSource':'EverlookDB'}
    meaningful=not old or any(new.get(k) for k in ['level','minLevel','faction','areas','categories','types','giver','internal'])
    if meaningful:rows.append({k:v for k,v in new.items() if v not in (None,'',[],False)})
rows.sort(key=lambda q:q['id']); files=[]
for i in range(0,len(rows),350):
    n=f'additional-{i//350:02d}.json';files.append(n);(root/n).write_text(json.dumps(rows[i:i+350],separators=(',',':'),ensure_ascii=False)+'\n')
(root/'additional.json').write_text(json.dumps({'source':'EverlookDB','build':raw['build'],'count':len(rows),'files':files},separators=(',',':'))+'\n')
print('Supplement:',len(rows),'rows;',sum(bool(r.get('level')) for r in rows),'level additions; new IDs',sum(r['id'] not in seed for r in rows))
