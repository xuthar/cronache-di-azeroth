#!/usr/bin/env python3
'''Build a compact factual index. Data output is GPL-3.0-only; independent UI code is separate.''' 
import json,csv,sys,collections
from pathlib import Path
p,g,f,a,output=sys.argv[1:]
rows=[json.loads(line) for line in open(p,encoding='utf-8') if line.strip()]
classic={q['id']:q for q in json.load(open(g,encoding='utf-8'))}
fdb={int(k):v for k,v in json.load(open(f,encoding='utf-8')).items()}
areas={int(r['ID']):r for r in csv.DictReader(open(a,encoding='utf-8'))}
classes={1:'Warrior',2:'Paladin',4:'Hunter',8:'Rogue',16:'Priest',64:'Shaman',128:'Mage',256:'Warlock',1024:'Druid'}
professions={'Alchemy','Blacksmithing','Cooking','Enchanting','Engineering','First Aid','Fishing','Herbalism','Leatherworking','Mining','Skinning','Tailoring','Camping','Crafting','Professions'}
special={'Ahn\'Qiraj War','Darkmoon Faire','Epic','Invasion','Legendary','Lunar Festival','Midsummer','Seasonal','Special','Reputation','Treasure Map'}
byid={}
for q in rows:
    id=q['id']; c=classic.get(id,{}) ; f=fdb.get(id,{})
    if not q.get('title'): continue
    area=areas.get(q.get('zone_area'),{}); zone=area.get('AreaName_lang')
    parent=areas.get(int(area.get('ParentAreaID') or 0),{}).get('AreaName_lang')
    labels=[s for s in [c.get('zone'),f.get('category')] if s and s!='None']
    category=[]
    for s in labels:
        if s in professions or s in special or s in classes.values():category.append(s)
    if not zone:zone=next((s for s in labels if s not in professions|special|set(classes.values())),None)
    if q.get('classes'):
        category+= [v for k,v in classes.items() if q['classes']&k]
    if q.get('title','').startswith("Craftsman's Writ"):category.append('Crafting')
    if q.get('repeatable'):category.append('Repeatable')
    # Only types with established official labels are added by the official importer.
    typ={1:'Elite',41:'PvP',62:'Raid',81:'Dungeon'}.get(q.get('type'))
    byid[id]={'id':id,'title':q['title'],'level':q.get('level'),'minLevel':q.get('min_level'),'faction':{0:'Both',1:'Alliance',2:'Horde'}.get(q.get('side'),'Unknown'),'areas':list(dict.fromkeys(x for x in [zone,parent] if x)),'categories':sorted(set(category)),'types':[typ] if typ else [],'levelSource':'Polestar','source':'Community','giver':c.get('start_npc') or (f.get('starts') or {}).get('name'),'place':c.get('start_where') or ((f.get('starts') or {}).get('location') or {}).get('zone')}
# Supplemental sources can contain a more recent or distinct entry. Merge only by numeric ID.
for id in set(classic)|set(fdb):
    if id in byid:continue
    c=classic.get(id,{}) ; f=fdb.get(id,{})
    title=c.get('name') or f.get('name')
    if not title:continue
    label=c.get('zone') or f.get('category'); cat=label in professions|special|set(classes.values())
    byid[id]={'id':id,'title':title,'level':c.get('quest_level') or f.get('level'),'minLevel':c.get('required_level') or f.get('requiredLevel'),'faction':c.get('faction') or {'a':'Alliance','h':'Horde','both':'Both'}.get(f.get('side'),'Unknown'),'areas':[label] if label and not cat else [],'categories':[label] if cat else [],'types':[],'levelSource':'QuestieDB / Forever KB' if c else 'ForeverDB','source':'Community','giver':c.get('start_npc') or (f.get('starts') or {}).get('name'),'place':c.get('start_where') or ((f.get('starts') or {}).get('location') or {}).get('zone')}
# Omit null fields; never invent levels, titles, location, or availability.
result={'schemaVersion':1,'catalogueSource':'Community reference (not a guarantee of playability)','generatedAt':'2027-01-02T09:49:00Z','quests':[{k:v for k,v in q.items() if v is not None} for q in sorted(byid.values(),key=lambda q:q['id'])]}
out=Path(output); records=result.pop('quests'); files=[]
for i in range(0,len(records),350):
    n=f'seed-{i//350:02d}.json';files.append(n);out.with_name(n).write_text(json.dumps(records[i:i+350],ensure_ascii=False,separators=(',',':'))+'\n',encoding='utf-8')
result['files']=files;result['count']=len(records)
out.write_text(json.dumps(result,ensure_ascii=False,separators=(',',':'))+'\n',encoding='utf-8')
print('Seed:',len(byid),'quests;',sum(isinstance(q.get('level'),int) and q['level']>0 for q in byid.values()),'positive levels;',sum(bool(q['areas']) for q in byid.values()),'area labels')
