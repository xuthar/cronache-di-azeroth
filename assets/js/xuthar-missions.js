/* Xuthar · official completed quest archive + clearly labelled literary episodes.
   Reads public verified Blizzard snapshots only; no secret credentials, no game automation.
   A completed ID does not establish exact completion time, XP or objective progress. */
(() => {
  'use strict';
  if(document.body.dataset.page!=='missions')return;
  const mount=document.getElementById('quests-archive');
  if(!mount)return;
  const feed='https://raw.githubusercontent.com/xuthar/cronache-di-azeroth/live-blizzard/forever-progress.json';
  const editorialPath='assets/data/xuthar-quest-editorial.json?v=20261227-wetlands';
  const sourceLink='https://worldofwarcraft.blizzard.com/en-us/forever/eu/armory/character/xuthar-morvayne';
  const make=(tag,cls,value)=>{
    const el=document.createElement(tag);
    if(cls)el.className=cls;
    if(value!==undefined)el.textContent=value;
    return el;
  };
  const text=(parent,tag,cls,value)=>{
    const child=make(tag,cls,value);parent.append(child);return child;
  };
  const link=(label,href,cls,external=false)=>{
    const el=make('a',cls,label);el.href=href;
    if(external){el.target='_blank';el.rel='noopener noreferrer';}
    return el;
  };
  const safeTitle=(title,id)=>typeof title==='string'&&title.trim()?title.trim():'Unresolved quest #'+id;
  const zone=(entry)=>typeof entry.area==='string'&&entry.area?entry.area:'Uncategorized';
  const timeLabel=(unix)=>{
    if(!Number.isInteger(unix)||unix<1)return 'unknown time';
    return new Intl.DateTimeFormat('en-GB',{
      timeZone:'Europe/Rome',day:'2-digit',month:'long',year:'numeric',
      hour:'2-digit',minute:'2-digit'
    }).format(unix*1000)+' (Italy)';
  };
  // Keep every Blizzard completion ID for verification and search, but display one
  // readable card per quest title/region; variant IDs stay out of the public UI.
  function missionCard(group, notesById, storiesByQuest, recollections) {
    const ids = group.entries.map(entry => entry.id);
    const first = ids[0];
    const descriptions = [...new Set(ids.map(id => notesById.get(id)?.objective).filter(Boolean))];
    const briefing = group.entries.find(entry => entry.briefing)?.briefing;
    const description = descriptions[0] || briefing || 'Recorded in the completed Forever EU quest archive.';
    const card = make('article', 'qm-mission');
    card.id = 'quest-' + first;
    card.dataset.search = [group.title, group.area, ids.join(' '), ...descriptions, briefing || ''].join(' ').toLowerCase();
    card.dataset.region = group.area;
    const head = make('header', 'qm-mission-head');
    const left = make('div', '');
    text(left, 'span', 'qm-mission-area', group.area);
    text(left, 'h3', '', group.title);
    head.append(left, make('span', 'qm-verified', '✓ Completed'));
    card.append(head);
    text(card, 'p', 'qm-mission-description', description);
    const references = make('div', 'qm-mission-id qm-stages');
    for (const id of ids) {
      const tag = make('span', '', '#' + id);
      if (id !== first) tag.id = 'quest-' + id;
      references.append(tag, ' ');
    }
    card.append(references);

    const stories = [...new Set(ids.map(id => storiesByQuest.get(id)).filter(Boolean))];
    const memories = [...new Set(ids.map(id => recollections.get(id)).filter(Boolean))];
    if (stories.length || memories.length) {
      const reading = make('details', 'qm-reading');
      reading.append(make('summary', '', 'Read the quest story'));
      for (const memory of memories) text(reading, 'p', '', memory);
      for (const story of stories) {
        const relatedIds = story.questIds.filter(id => ids.includes(id));
        text(reading, 'h4', '', story.title);
        if (ids.length > 1) {
          const stage = relatedIds.map(id => notesById.get(id)?.objective).find(Boolean);
          text(reading, 'p', 'qm-mission-id', relatedIds.map(id => '#' + id).join(', ') + (stage ? ' · ' + stage : ''));
        }
        text(reading, 'p', '', story.teaser);
        reading.append(link('Continue in The Last Witness', 'book.html?character=xuthar#' + story.bookAnchor));
      }
      card.append(reading);
    }
    return card;
  }
  function storyCards(episodes,completed,playerConfirmed){
    const section=make('section','qm-section');section.id='story-chapters';
    const head=make('div','qm-section-header'),title=make('div','');
    text(title,'span','qm-eyebrow','CHRONICLES / THE LIVING BOOK');
    text(title,'h2','','Adventures between the quest lines');
    head.append(title,make('p','','Original fiction based on quests marked completed by Blizzard or explicitly confirmed by Xuthar. Imagined dialogue and atmosphere do not claim exact gameplay details.'));
    section.append(head);
    const grid=make('div','qm-episodes');
    for(const e of [...episodes].reverse()){
      if(!e.questIds.some(id=>completed.has(id)||playerConfirmed.has(id)))continue;
      const card=make('article','qm-episode');
      text(card,'span','','ORIGINAL ROLEPLAY FICTION · '+e.subtitle.toUpperCase());
      text(card,'h3','',e.title);
      text(card,'p','',e.teaser);
      card.append(link('Read this chapter in the Living Book ↗','book.html?character=xuthar#'+e.bookAnchor));
      text(card,'small','','Completed IDs · Blizzard or player confirmed: '+e.questIds.filter(id=>completed.has(id)||playerConfirmed.has(id)).join(', '));
      grid.append(card);
    }
    section.append(grid);
    return section;
  }
  // Official active quests are listed directly from the verified EU snapshot.
  // Questie's historical "Quest Complete!" is not an official hand-in confirmation.
  function activeQuestSection(quests,playerConfirmed,notesById){
    const section=make('section','qm-section');section.id='active-quests';
    const header=make('div','qm-section-header'),heading=make('div','');
    text(heading,'span','qm-eyebrow','BLIZZARD EU / CURRENT QUEST LOG');
    text(heading,'h2','','Official API snapshot · In progress');
    header.append(heading,make('p','','A Personal Chronicle badge marks a reported completion or a ready quest counted as delivered by Xuthar. The Blizzard total still includes that quest while its ID is listed as active.'));
    section.append(header);
    if(!Array.isArray(quests?.inProgress)){
      section.append(make('p','qm-note','The official API did not provide the list of active quests for this snapshot.'));
      return section;
    }
    const seen=new Set();
    const active=quests.inProgress.filter(q=>{
      if(!Number.isInteger(q?.id)||seen.has(q.id))return false;
      seen.add(q.id);return true;
    });
    const grid=make('div','qm-mission-grid qm-active-grid');
    for(const quest of active){
      const card=make('article','qm-mission qm-mission-active');
      const head=make('header','qm-mission-head'),left=make('div','');
      const newer=playerConfirmed.has(quest.id);
      text(left,'span','qm-mission-area',newer?'ACTIVE IN THE EU PROFILE':'CURRENT BLIZZARD SNAPSHOT');
      text(left,'h3','',safeTitle(quest.name,quest.id));
      head.append(left,make('span',newer?'qm-verified':'qm-in-progress',newer?'✓ Personal Chronicle':'● In progress'));
      card.append(head);
      const objective=notesById.get(quest.id)?.objective;
      if(objective)text(card,'p','qm-mission-description',objective);
      text(card,'span','qm-mission-id','Quest ID '+quest.id);
      grid.append(card);
    }
    if(active.length) section.append(grid);
    else section.append(make('p','qm-note','No active quests were returned in this official snapshot.'));
    section.append(make('p','qm-active-caveat','A Questie screenshot may show a task as "Quest Complete!" before Blizzard registers its hand-in. These are official API statuses; the personal Chronicle keeps its own historical completion convention separately.'));
    return section;
  }

  // The user's latest Questie screenshot is newer than the read-only official API.
  // Present it separately; never rewrite Blizzard IDs or imply rewards/turn-ins.
  function fieldReportSection(manual){
    const snapshot=manual?.latestVisibleObjectives;
    if(!snapshot || !Array.isArray(snapshot.visibleQuests))return null;
    const section=make('section','qm-section qm-field-section');section.id='latest-field-report';
    const head=make('div','qm-section-header'),heading=make('div','');
    text(heading,'span','qm-eyebrow',"XUTHAR'S JOURNAL / "+snapshot.day);
    text(heading,'h2','',(snapshot.zone||'Field report')+' · Archived quest tracker');
    head.append(heading,make('p','',(snapshot.interface||'Questie tracker')+' · '+(snapshot.zone||'Westfall')+(snapshot.coordinates?' ('+snapshot.coordinates.x+', '+snapshot.coordinates.y+')':'')+'. Player-recorded completions are kept separate from the official Blizzard snapshot.'));
    section.append(head);
    const active=snapshot.visibleQuests.filter(x=>x.status==='active');
    const complete=snapshot.visibleQuests.filter(x=>x.status==='completed-by-user-convention');
    const activeTitle=make('h3','qm-field-subheading','● In progress · '+active.length);
    section.append(activeTitle);
    const grid=make('div','qm-mission-grid qm-active-grid');
    for(const q of active){
      const card=make('article','qm-mission qm-mission-active');
      const h=make('header','qm-mission-head'),left=make('div','');
      text(left,'span','qm-mission-area','LEVEL '+(q.level||'?')+' · CURRENT OBJECTIVES');
      text(left,'h3','',q.name+(q.phase?' · '+q.phase:''));
      h.append(left,make('span','qm-in-progress','● In progress'));card.append(h);
      if(Array.isArray(q.objectives)){
        for(const o of q.objectives)text(card,'p','qm-field-progress',o.current+'/'+o.total+' · '+o.name);
      }else if(Number.isFinite(q.current)&&Number.isFinite(q.total)){
        text(card,'p','qm-field-progress',q.current+'/'+q.total+' · '+(q.objective||'Objectives'));
      }
      grid.append(card);
    }
    section.append(grid);
    if(Array.isArray(snapshot.allies)&&snapshot.allies.length){
      const party=make('p','qm-active-caveat','Questing companions · '+snapshot.allies.map(a=>a.name+(Number.isFinite(a.level)?' (level '+a.level+' '+a.role+')':' · '+a.role)).join(' · '));
      section.append(party);
    }
    section.append(make('h3','qm-field-subheading','✓ Completed · Personal Chronicle'));
    const done=make('div','qm-field-done');
    for(const q of complete){text(done,'p','qm-field-complete','✓ '+q.name+' · Quest Complete!');if(q.description)text(done,'p','qm-field-progress',q.description);}
    for(const q of snapshot.newlyCompletedFromDisappearance||[])
      text(done,'p','qm-field-complete','✓ '+q.name+(q.status==='completed-by-standing-user-rule'?' · completed under Xuthar\'s rule for missing quests':q.name==='Continue to Stormwind'?' · already complete on 8 November':' · completed after the previous tracker'));
    for(const q of snapshot.advancedStages||[])
      text(done,'p','qm-field-complete','✓ '+q.name+' · first assignment completed (Pillagers and Looters); second assignment above is active');
    section.append(done);
    const caveat=make('p','qm-active-caveat',snapshot.day==='2026-12-03'?'The 19:57:27 tracker shows 12 of 16 entries. Two are complete in the personal Chronicle. The other four are below the visible part of the tracker.':snapshot.day==='2026-11-17'?'Fourteen of seventeen tracked quests are visible: twelve complete lines, including nine Redridge assignments. Prior Auberdine and Corruption completions are not new victories tonight. The two visible open tasks remain unfinished. Off-crop quests retain their last known states; the official API is shown separately.':snapshot.day==='2026-11-11'?'Today’s “Quest Complete!” entries follow Xuthar’s personal Chronicle convention. The Defias Brotherhood refers to the visible completed assignment, not a claim that all stages of the storyline are finished. The official Blizzard API may update later.':'Mission lines marked Quest Complete! follow Xuthar’s personal Chronicle convention. Quests missing from the prior tracker are treated as completed under his standing rule. The official Blizzard API may report older states.');
    section.append(caveat);
    if(snapshot.day==='2026-12-03')section.append(link('Open the original tracker photograph →','gallery.html#shadowfang-keep-195727'));
    else if(snapshot.day==='2026-11-17')section.append(link('The Night Redridge Answered · 9 Redridge quests, 19 Full HD photographs →','redridge-triumph-2026-11-17/'));
    else if(snapshot.id==='2026-11-16-evening-questie')section.append(link('Read Chapter 125 · One Ingredient Short →','book.html?character=xuthar#x-nov16-unfinished-roads'));
    else if(snapshot.day==='2026-11-14')section.append(link('Read Chapter LXXXVI · The Gates Beneath the City ↗','book.html?character=xuthar#x-nov14-stockades-call'));
    else section.append(link(snapshot.day==='2026-11-11'?'Read Chapters LX–LXI · Three Against the Dust ↗':snapshot.id==='2026-11-09-westfall-night-questie-five'?'Read Chapter LII · The Roads That Wait in Dreams ↗':'Read Chapter LI · What the Hills Demand ↗',snapshot.day==='2026-11-11'?'book.html?character=xuthar#x-nov11-defias-1':snapshot.id==='2026-11-09-westfall-night-questie-five'?'book.html?character=xuthar#x-sentinel-hill-nov9-evening-bed':'book.html?character=xuthar#x-westfall-ninth-nov-eight-paws','qm-field-link'));

    return section;
  }
  function playerCompletions(manual){
    const items=(manual?.confirmedCompleted||[]).filter(q=>['explicit-player-report','completed-by-user-convention'].includes(q.confirmationType));
    if(!items.length)return null;
    const section=make('section','qm-section');section.id='player-confirmed-completions';
    text(section,'h2','','✓ Completed · Player reports');
    for(const q of items){text(section,'h3','',q.name);text(section,'p','qm-note',q.date+' · '+(q.officialApiVerified?'Confirmed by Xuthar + official Blizzard API':q.confirmationType==='explicit-player-report'?'Confirmed by Xuthar':'Questie tracker · Chronicle convention'));if(q.bookChapterId)section.append(link('Read the adventure →','book.html?character=xuthar#'+q.bookChapterId));}
    return section;
  }
  function render(feedData,editorial,manual,cached){
    const profile=feedData?.characters?.find(x=>x?.id==='xuthar');
    const quests=profile?.officialDetails?.quests;
    const sourceValid=feedData?.schemaVersion===1 &&
      feedData?.source==='BlizzardOfficialAPI' &&
      feedData?.apiRegion==='eu' && feedData?.status==='active' &&
      profile?.name==='Xuthar Morvayne' && Number.isInteger(profile?.level)&&profile.level>=10 &&
      Array.isArray(quests?.completedQuestIds)&&Array.isArray(quests?.completedQuestDetails);
    if(!sourceValid)throw Error('Official completed quest archive is not yet available.');
    const completed=new Set(quests.completedQuestIds.filter(Number.isInteger));
    const playerConfirmed=new Set((manual?.confirmedCompleted||[]).filter(q=>q.confirmationType==='explicit-player-report'||q.confirmationType==='completed-by-user-convention').map(q=>q.id));
    const notesById=new Map((editorial?.objectives||[]).filter(x=>Number.isInteger(x.id)).map(x=>[x.id,x]));
    const episodeList=[...(Array.isArray(editorial?.episodes)?editorial.episodes:[]),...[
  {
    "id": "dec26-wetlands-394",
    "title": "The Port That Kept Its Dead",
    "subtitle": "Where the Tide Remembers",
    "questIds": [
      98459,
      288
    ],
    "bookAnchor": "x-dec26-the-port-that-kept-its-dead",
    "teaser": "Menethil did not smell of the sea alone. It smelled of tar, wet rope, fish scales, and the particular kind of smoke that clung to the coat of a man who had slept beside a fire without taking it off. Beyond the …",
    "verifiedByBlizzard": true,
    "sourceNote": "Official Forever EU completion observed by 26 December 2026; narrative scenes are original fiction."
  },
  {
    "id": "dec26-wetlands-395",
    "title": "The Iron That Remembered Light",
    "subtitle": "Where the Tide Remembers",
    "questIds": [
      279,
      321,
      324
    ],
    "bookAnchor": "x-dec26-iron-that-remembered-light",
    "teaser": "Glorin Steelbrow spoke about Lightforge Iron as a smith might speak about an old friend. Sven’s struggle in Duskwood had led to this commission: to find the sacred metal from the doomed ships, then carry it onw…",
    "verifiedByBlizzard": true,
    "sourceNote": "Official Forever EU completion observed by 26 December 2026; narrative scenes are original fiction."
  },
  {
    "id": "dec26-wetlands-396",
    "title": "A Snuffbox for the Dead",
    "subtitle": "Where the Tide Remembers",
    "questIds": [
      289
    ],
    "bookAnchor": "x-dec26-a-snuffbox-for-the-dead",
    "teaser": "Night made the wrecks more truthful. In the afternoon, the broken hulls had looked like unfortunate accidents left behind by a storm. Under the moon they became the remains of a fleet. A torn sail hung from its…",
    "verifiedByBlizzard": true,
    "sourceNote": "Official Forever EU completion observed by 26 December 2026; narrative scenes are original fiction."
  },
  {
    "id": "dec26-wetlands-397",
    "title": "The Road of Two Lanterns",
    "subtitle": "Where the Tide Remembers",
    "questIds": [
      463,
      470,
      472,
      98059
    ],
    "bookAnchor": "x-dec26-the-road-of-two-lanterns",
    "teaser": "The road eastward ran between enormous trees whose branches seemed permanently to have been dipped in the clouds. Rain fell in long straight lines. On either side of the stones the earth was so saturated that a…",
    "verifiedByBlizzard": true,
    "sourceNote": "Official Forever EU completion observed by 26 December 2026; narrative scenes are original fiction."
  },
  {
    "id": "dec26-wetlands-398",
    "title": "A Star in the Rain",
    "subtitle": "Where the Tide Remembers",
    "questIds": [
      7022,
      7023,
      7025,
      7042,
      7062,
      7063,
      8744,
      8767,
      8768,
      8803,
      8827,
      99145
    ],
    "bookAnchor": "x-dec26-a-star-in-the-rain",
    "teaser": "By the time Xuthar reached the last lamps, the road was no longer a road so much as a band of shining stones between the dark trees. The rain had found the single place in the lining of his cloak through which …",
    "verifiedByBlizzard": true,
    "sourceNote": "Official Forever EU completion observed by 26 December 2026; narrative scenes are original fiction."
  }
]];
    episodeList.push(...[
  {
    "id": "dec27-wetlands-399",
    "title": "The Silver That Came Home",
    "subtitle": "Silver, Shadows and the Bloom",
    "questIds": [
      281,
      284,
      285,
      286,
      98189
    ],
    "bookAnchor": "x-dec27-the-silver-that-came-home",
    "teaser": "The marsh did not surrender its secrets all at once. In the imagined account of Xuthar's wanderings, each murloc hovel was a little world of mud, straw and weathered timber, and every empty barrel asked the same question: what had the Blind Princess carried that mattered so much to Menethil?",
    "verifiedByBlizzard": true,
    "sourceNote": "Official Forever EU completion observed by 27 December 2026; narrative scenes are original fiction."
  },
  {
    "id": "dec27-wetlands-400",
    "title": "A Light That Should Not Shine",
    "subtitle": "Silver, Shadows and the Bloom",
    "questIds": [
      290,
      292
    ],
    "bookAnchor": "x-dec27-a-light-that-should-not-shine",
    "teaser": "The tale of the Third Fleet had not ended with its wrecks. There was still an object beneath its ruin, and in the imagined story Xuthar felt its presence like a cold thought that would not go away.",
    "verifiedByBlizzard": true,
    "sourceNote": "Official Forever EU completion observed by 27 December 2026; narrative scenes are original fiction."
  },
  {
    "id": "dec27-wetlands-401",
    "title": "The Bloom and the Hide",
    "subtitle": "Silver, Shadows and the Bloom",
    "questIds": [
      484,
      98208
    ],
    "bookAnchor": "x-dec27-the-bloom-and-the-hide",
    "teaser": "Even the Wetlands' most ordinary commissions held the stories of strangers. James Halloran's trade in cured skins connected the harbour to ports far beyond the marsh. Xuthar could picture bales being loaded by lanternlight, the familiar wooden planks creaking underfoot.",
    "verifiedByBlizzard": true,
    "sourceNote": "Official Forever EU completion observed by 27 December 2026; narrative scenes are original fiction."
  }
]);
    const recollections = new Map();
    for (const memory of editorial?.recollections || []) {
      for (const id of memory.questIds) recollections.set(id, memory.text);
    }
    const storyByQuest=new Map;
    for(const episode of episodeList)for(const id of episode.questIds||[])storyByQuest.set(id,episode);
    const rows=quests.completedQuestDetails.filter(x=>Number.isInteger(x?.id)&&completed.has(x.id));
    const groupMap=new Map;
    for(const entry of rows){
      const title=safeTitle(entry.title,entry.id),area=zone(entry);
      const key=title.toLowerCase()+'|'+area.toLowerCase();
      if(!groupMap.has(key))groupMap.set(key,{title,area,entries:[]});
      groupMap.get(key).entries.push(entry);
    }
    const groups=[...groupMap.values()].sort((a,b)=>
      a.area.localeCompare(b.area,'en')||a.title.localeCompare(b.title,'en'));
    mount.replaceChildren();
    const stats=make('div','qm-stats');
    for(const [value,name] of [
      [Number.isInteger(quests?.completedCount)?quests.completedCount:completed.size,'Completed quest IDs'],
      [episodeList.filter(e=>e.questIds.some(id=>completed.has(id)||playerConfirmed.has(id))).length,'Related adventures'],
      [Number.isInteger(quests?.inProgressCount)?quests.inProgressCount:'—','Active quests · Blizzard snapshot']
    ]){
      const stat=make('div','qm-stat');
      text(stat,'strong','',String(value));text(stat,'span','',name);stats.append(stat);
    }
    mount.append(stats);
    const reports=playerCompletions(manual);if(reports)mount.append(reports);
    const note=make('p','qm-note');
    note.textContent=(cached ? 'Archived official Blizzard snapshot from ' : 'Official Blizzard record updated ')+timeLabel(feedData.exportedAt)+
      '. Completed quest IDs are grouped into readable mission cards by title and region. Blizzard does not provide the exact time each quest was finished.';
    mount.append(note);
    const fieldReport=fieldReportSection(manual);
    if(fieldReport){
      const archive=make('details','qm-section');
      archive.append(make('summary','','Open the last photographed quest tracker'),fieldReport);
      mount.append(archive);
    }
    mount.append(activeQuestSection(quests,playerConfirmed,notesById),storyCards(episodeList,completed,playerConfirmed));
    const section=make('section','qm-section');section.id='mission-record';
    const sectionHead=make('div','qm-section-header'),heading=make('div','');
    text(heading,'span','qm-eyebrow','THE LAST WITNESS / OFFICIAL QUEST LEDGER');
    text(heading,'h2','','The record of completed deeds');
    sectionHead.append(heading,make('p','',
      'Open a quest to read Xuthar’s account. Each completed stage keeps its Blizzard ID.'));
    section.append(sectionHead);
    const controls=make('div','qm-controls');
    const search=make('div','qm-control'),searchLabel=text(search,'label','','Search missions, regions or quest IDs');
    const searchInput=make('input','');searchInput.type='search';searchInput.placeholder='Search the completed archive…';searchInput.id='qm-search';searchLabel.htmlFor=searchInput.id;search.append(searchInput);
    const zoneFilter=make('div','qm-control'),zoneLabel=text(zoneFilter,'label','','Choose a region / category');
    const select=make('select','');select.id='qm-region';zoneLabel.htmlFor=select.id;
    for(const z of ['All regions',...new Set(groups.map(x=>x.area))]){
      const opt=make('option','',z);opt.value=z;select.append(opt);
    }
    zoneFilter.append(select);
    controls.append(search,zoneFilter);section.append(controls);
    const resultCount=make('p','qm-results-note');resultCount.setAttribute('role','status');
    section.append(resultCount);
    const list=make('div','qm-mission-grid');
    const cards=groups.map(x=>missionCard(x,notesById,storyByQuest,recollections));
    list.append(...cards);section.append(list);
    const apply=()=>{
      const needle=searchInput.value.trim().toLowerCase();
      let visible=0;
      for(const card of cards){
        const matchText=!needle||card.dataset.search.includes(needle);
        const matchRegion=select.value==='All regions'||card.dataset.region===select.value;
        card.hidden=!(matchText&&matchRegion);
        if(!card.hidden)visible++;
      }
      resultCount.textContent='Showing '+visible+' of '+groups.length+' completed missions.';
    };
    searchInput.addEventListener('input',apply);
    select.addEventListener('change',apply);
    apply();
    mount.append(section);
    const footer=make('p','qm-source');
    footer.append(document.createTextNode('Completion status: official Blizzard EU Forever API. Mission summaries: Blizzard quest information and documented gameplay. Story chapters are original fiction. '));
    footer.append(link('Xuthar on Blizzard Armory ↗',sourceLink,'',true));
    mount.append(footer);
    const hash=location.hash.slice(1);
    if(hash){const target=document.getElementById(hash);if(target)requestAnimationFrame(()=>target.scrollIntoView({block:'start'}));}
  }
  Promise.all([
    fetch(feed, {cache:'no-store'})
      .then(response => {
        if (!response.ok) throw Error('Live feed unavailable');
        return response.json();
      })
      .then(data => ({data, cached:false}))
      .catch(async () => {
        const response = await fetch('assets/data/forever-progress.json?v=20261226-wetlands', {cache:'no-cache'});
        if (!response.ok) throw Error('Archived feed unavailable');
        return {data:await response.json(), cached:true};
      }),
    fetch(editorialPath,{cache:'no-cache'}).then(r=>r.ok?r.json():null).catch(()=>null),
    fetch('assets/data/xuthar-quest-log.json?v=20261226-wetlands',{cache:'no-cache'}).then(r=>r.ok?r.json():null).catch(()=>null)
  ]).then(([snapshot,editorial,manual])=>render(snapshot.data,editorial,manual,snapshot.cached))
    .catch(async()=>{mount.replaceChildren(
      make('p','qm-error','The verified Blizzard quest archive is temporarily unavailable. Previous manually recorded adventures remain in the Living Book.')
    );try{const manual=await fetch('assets/data/xuthar-quest-log.json',{cache:'no-store'}).then(r=>r.json());const reports=playerCompletions(manual);if(reports)mount.append(reports);}catch{} mount.append(link('Visit Xuthar’s manual quest record ↗','xuthar.html#xuthar-quests'));});
})();
