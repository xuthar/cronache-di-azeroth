#!/usr/bin/env python3
'''Build original profession routes using game-data thresholds and training/source facts.
No guide text, quest descriptions, or copyrighted prose is imported. Data source credits in README.
'''
import json,sys,math,re,collections
from pathlib import Path
D=Path(sys.argv[1]); OUT=Path(sys.argv[2]);OUT.mkdir(parents=True,exist_ok=True)
spells=json.load(open(D/'spells.json')); items={x['id']:x for x in json.load(open(D/'items.json'))['data']}; npcs={x['id']:x for x in json.load(open(D/'npcs.json'))['data']}; auto={q['i']:q for p in json.load(open(D/'peli-prof.json'))['professions'] for q in p.get('recipes',[]) if q.get('s')=='a'}
professions=['Alchemy','Blacksmithing','Enchanting','Engineering','Leatherworking','Tailoring','Herbalism','Mining','Skinning','Cooking','First Aid','Fishing']
manual=collections.defaultdict(list)
for line in Path(__file__).with_name('trainers.tsv').read_text().splitlines():
 if not line or line.startswith('#'):continue
 p,c,f,n,loc,m,x,y,kind=line.split('|'); manual[p].append(dict(caps=[int(a) for a in c.split(',')],faction=f,name=n,location=loc,pin=f'/mappin {m} {x} {y}',kind=kind))
def friendly(n):
 return 'Alliance' if n['mob']=='horde' else 'Horde' if n['mob']=='alliance' else 'Both' if not n['mob'] else 'Unknown'
def material_pairs(s):
 return [(int(i),int(n)) for i,n in re.findall(r'(\d+):(\d+)',s or '') if int(i)>0 and int(n)>0]
def parsed_npc(id):
 n=npcs.get(id);return dict(id=id,name=n['name'],zone=n['zone'],faction=friendly(n),evidence=n['evidence']) if n else None
def getitem(id):return items.get(id,{})
def ingredients(x):return [{'id':i,'name':getitem(i).get('name',f'Item #{i}'),'qty':n} for i,n in material_pairs(x['reagent_ids'])]
def vendor_list(item):
 ids=[int(id) for id in re.findall(r'vendor:(\d+)',item.get('source_ids',''))]; return [o for o in (parsed_npc(i) for i in ids) if o and o['faction']!='Unknown'][:12]
def item_weight(id):
 x=getitem(id);n=x.get('name','').lower();src=x.get('source','');quality=x.get('quality','common');cost=x.get('buy',0) or 0
 # Relative heuristic, not Auction House prices. Penalize rare, expensive or specialization materials.
 if 'deprecated' in n or not x or x.get('obtainable')==0:return 10000
 if 'vendor' in src and ('Thread' in x.get('name','') or any(s in n for s in ['vial','flux','spice','dye','salt','simple wood','star wood','weak soluble','bleach'])):return max(.15, math.sqrt(cost/100+0.01)*.35)
 if quality in ['rare','epic','legendary']:return 35+math.sqrt(cost/100+1)
 if any(s in n for s in ['arcanite','mooncloth','black lotus','essence of','nexus crystal','pristine','devilsaur','blood of','heart of fire','elemental fire']):return 18+math.sqrt(cost/100+1)
 if 'crafted' in src:return 1.4+math.sqrt(cost/100+1)*.7
 return 1+math.sqrt(cost/100+1)*.55

def recipe(x):
 id=x['id']; it=getitem(x.get('recipe',0)); src=[s.strip() for s in x.get('source','').split(',') if s.strip()]; mats=ingredients(x)
 if not mats or x.get('internal') or x.get('season') or x.get('gray',0)<=0 or not x.get('name') or not (1<=x.get('skillrank',0)<=300):return None
 if any(m['name'].startswith('Item #') or 'DEPRECATED' in m['name'] for m in mats):return None
 if any(t in x['name'].upper() for t in ['<NYI>','<UNUSED>','TEST RECIPE','(OLD)','DEPRECATED']):return None
 if x.get('creates') and getitem(x['creates']).get('obtainable')==0:return None
 learn=x['skillrank']; confirmed_auto=auto.get(id)
 if 'auto' in src and confirmed_auto and isinstance(confirmed_auto.get('l'),int) and confirmed_auto['l']>0:learn=min(learn,confirmed_auto['l'])
 # Starter spells' rank can equal yellow in the raw index; rely on independent confirmed auto data only.
 v=vendor_list(it); bookReq=it.get('reqlevel',0) or 0
 sources=[]
 if 'trainer' in src:sources.append('Trainer')
 if 'auto' in src:sources.append('Automatico')
 if 'quest' in src:sources.append('Quest')
 if 'recipe' in src:sources.append('Ricetta')
 if v:sources.append('Venditore')
 if not sources:sources=['Fonte non documentata']
 return dict(id=id,name=x['name'],learn=learn,yellow=x['yellow'],green=x['green'],gray=x['gray'],sources=sources,materials=mats,product=x.get('creates',0),yieldCount=x.get('yield',0),cooldown=x.get('cooldown_ms',0),tools=x.get('tools',''),bookId=x.get('recipe',0),bookName=it.get('name',''),bookLevel=bookReq,bookSpecial=it.get('buy_cost',''),bookHow=it.get('source',''),vendors=v,url=x['url'],weight=round(sum(item_weight(m['id'])*m['qty'] for m in mats),3))

def can_vendor(q,faction):
 return q['bookId'] and not q['bookSpecial'] and any(n['faction'] in (faction,'Both') and not re.search(r'Quartermaster|Lokhtos|Vargus|Aendel Windspear|Magnus Frostwake|Mishta|Shen.dralar Provisioner',n['name'],re.I) for n in q['vendors'])
def access(q,f):
 if 'Trainer' in q['sources'] or 'Automatico' in q['sources']:return 0
 if can_vendor(q,f):return 1
 return 2

def prob(q,k):
 if k<q['learn'] or k>=q['gray']:return 0
 if k<q['yellow']:return 1.0
 if k<q['green']:return .65
 return .28

def route(recipes,faction):
 # Plan one point at a time; favor readily teachable/obtainable recipes, modest material needs, and avoid needless recipe churn.
 # Only a final fallback uses recipes whose source is uncertain; labeled in UI. Never assume a grey recipe yields a point.
 steps=[]; last=None
 for k in range(1,300):
  suitable=[q for q in recipes if prob(q,k)>0 and q['cooldown']<3600000 and q['weight']<5000 and not re.search(r'Gordok Ogre Suit|Dark Iron |Argent Shoulders|Girdle of the Dawn|Golden Mantle of the Dawn|Goregasher|^Blight$|^Truesilver Champion$|^Big Black Mace$|^Bold Dirk$|runed .* rod|arclight spanner|blacksmith hammer|philosopher.s stone|campfire|camp tent|camp chair|reagent bot|mana well|faction banner|sharpening wheel|enchanted lute|incense candle|lodestone|fish bowl|first aid kit',q['name'],re.I)]
  reliable=[q for q in suitable if access(q,faction)<2]; pool=reliable+[q for q in suitable if access(q,faction)==2 and q['bookId'] and q['bookName'] and 'Ricetta' in q['sources']]
  # The upper stretch of a trade sometimes needs a vendor pattern; a mild penalty rather than exclude it.
  def cost(q):
   p=prob(q,k);score=(q['weight']+1)/p*(1.12 if access(q,faction)==1 else 1.0)*(2.4 if access(q,faction)==2 else 1.0)
   if 'enchant' in q['name'].lower() and q['product']==0:score*=.82
   if last and q['id']==last['id']:score*=.86
   if q['bookLevel']>35:score*=1+.025*(q['bookLevel']-35)
   if 'Venditore' in q['sources'] and access(q,faction)==1:score*=1.25
   if q['name'].lower().startswith('bolt of '):score*=.68
   if 'bandage' in q['name'].lower():score*=.73
   if 'skeleton key' in q['name'].lower():score*=2.0
   if 'rod' in q['name'].lower():score*=1.8
   return (score,-q['yellow'],q['learn'],q['id'])
  chosen=min(pool,key=cost) if pool else None
  # Separate phase boundaries for rank gates and recipe switches.
  if chosen and steps and steps[-1].get('recipe')==chosen['id'] and k not in [75,150,225]:
   st=steps[-1];st['to']=k+1;st['expected']+=1/prob(chosen,k)
  elif chosen:steps.append(dict(start=k,to=k+1,recipe=chosen['id'],expected=1/prob(chosen,k),sourceUncertain=access(chosen,faction)==2))
  elif steps and steps[-1].get('recipe') is None and k not in [75,150,225]:steps[-1]['to']=k+1
  else:steps.append(dict(start=k,to=k+1,recipe=None,expected=0,sourceUncertain=True))
  last=chosen
 for st in steps:st['expected']=math.ceil(st['expected'])
 return steps

index=[]
for p in professions:
 recipes=[r for x in spells['data'] if x['skill']==p and (r:=recipe(x))];recipes.sort(key=lambda q:(q['learn'],q['id'])); routes={f:route(recipes,f) for f in ['Alliance','Horde']} if p not in ['Mining','Herbalism','Skinning','Fishing'] else {}
 directory=[]
 for n in npcs.values():
  if p in n['trains'].split(', ') and not n['internal'] and friendly(n)!='Unknown':
   directory.append(dict(id=n['id'],name=n['name'],title=n['title'],zone=n['zone'],faction=friendly(n),evidence=n['evidence'],url=n['url']))
 directory.sort(key=lambda n:(n['faction'],n['zone'],n['name']))
 fn=p.lower().replace(' ','-')+'.json';data=dict(name=p,recipes=recipes,trainers=manual[p],directory=directory,routes=routes)
 rows=data.pop('recipes'); recipeFiles=[]
 for start in range(0,len(rows),125):
  part=fn.replace('.json',f'-recipes-{start//125:02d}.json');recipeFiles.append(part)
  (OUT/part).write_text(json.dumps(rows[start:start+125],ensure_ascii=False,separators=(',',':'))+'\n')
 data['recipeFiles']=recipeFiles;data['recipeCount']=len(rows)
 (OUT/fn).write_text(json.dumps(data,ensure_ascii=False,separators=(',',':'))+'\n')
 index.append(dict(name=p,file=fn,recipes=len(recipes),trainers=len(directory),verifiedTrainers=len(manual[p]),gaps={f:sum(s['to']-s['start'] for s in steps if not s['recipe']) for f,steps in routes.items()}))
 print(p,len(recipes),'trainers',len(directory),len(manual[p]),'gaps',index[-1]['gaps'],'route steps', {f:len(s) for f,s in routes.items()})
 print('Alliance:',[(s['start'],s['to'],next((r['name'] for r in recipes if r['id']==s['recipe']),'GAP'),s['sourceUncertain']) for s in routes.get('Alliance',[])])
(OUT/'index.json').write_text(json.dumps(dict(build=spells['build'],professions=index),separators=(',',':'))+'\n')
