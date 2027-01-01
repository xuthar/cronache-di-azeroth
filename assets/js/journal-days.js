'use strict';
window.CHRONICLE_JOURNAL_DAYS = (() => {
const plans=[
        {date:'2026-11-04',day:'Wednesday, 4 November',title:'The Gates Open',place:'Northshire Valley',level:'The first steps',summary:'The Forever journey began with the creation of Xuthar Morvayne on the Roleplay realm. His first paths led into Northshire and the crowded world beyond the abbey.',stops:[
          {time:'Late evening',title:'Azeroth awakens',description:'A new human priest enters the world. This is the first page of a journey that will grow into The Last Witness.'}
        ],photos:null},
        {date:'2026-11-05',day:'Thursday, 5 November',title:'From Northshire to Stormwind',place:'Northshire · Goldshire · Elwynn · Stormwind',level:'Levels 5–8',summary:'Kobolds, Defias, the first steps in Tailoring and Enchanting, quiet visits to the inn, and two painful defeats in Fargodeep Mine shaped Xuthar’s early travels.',stops:[
          {time:'11:36–12:18',title:'On the road to Goldshire',description:'The forest opens beyond Northshire. Xuthar approaches Goldshire and its busy inn.'},
          {time:'12:32–12:38',title:'The hearth at Lion’s Pride',description:'A pause among travellers. The slow journey matters as much as the quests.'},
          {time:'13:49–18:46',title:'Mercy and peril in Elwynn',description:'Class duties, lakeside encounters, learning and exploration.'},
          {time:'19:04–19:07',title:'Two falls in Fargodeep Mine',description:'A harsh lesson in caution and survival.'},
          {time:'19:24–20:24',title:'Stormwind and level eight',description:'A first important visit to the capital: new trades, markets and the canals.'},
          {time:'20:24–21:34',title:'The rain and the return to Goldshire',description:'Evening travel ends at a familiar inn, where Xuthar finds a bed.'}
        ]},
        {date:'2026-11-06',day:'Friday, 6 November',title:'Water, Books and a Tenth Level',place:'Elwynn Forest · Crystal Lake · Stormwind',level:'Levels 9–10',summary:'Fishing by Crystal Lake, encounters with murlocs, errands between the forest and the city, and the milestone of level ten.',stops:[
          {time:'15:05–15:27',title:'Crystal Lake',description:'Fishing and dangerous encounters by the water.'},
          {time:'15:36–16:31',title:'The river and the wooded track',description:'A winding errand near the river: a quieter route with uncertain dangers.'},
          {time:'18:41',title:'Ten quests, level nine',description:'A quest tracker preserves the many open roads still calling Xuthar.'},
          {time:'Evening',title:'The tenth threshold',description:'Xuthar reaches level ten; further concerns are addressed and the early quest archive grows.'}
        ]},
        {date:'2026-11-07',day:'Saturday, 7 November',title:'Friends, Hogger and the Western Road',place:'Elwynn Forest · Tower of Azora · Westfall',level:'Levels 11–13',summary:'Hogger falls to a group of five. Xuthar encounters new companions, completes professional errands, continues toward Westfall and takes time to explore the Tower of Azora.',stops:[
          {time:'Time not recorded',title:'The fall of Hogger',description:'A hard-fought group victory in Elwynn and an early lesson in fellowship.'},
          {time:'Time not recorded',title:'The Tower of Azora',description:'A quieter visit among books, magic and the mysteries of the old tower.'},
          {time:'Later that day',title:'Westfall and preparation',description:'Bags fill, supplies run low and Xuthar returns for repairs, a wand and professional errands before heading west again.'}
        ]},
        {date:'2026-11-08',day:'Sunday, 8 November',title:'The Golden Fields and the Gilded Rose',place:'Westfall · Goldshire · Stormwind',level:'Level 15',summary:'Difficult Westfall missions and fellow adventurers carry Xuthar to level fifteen. Later, an ale and a walk with Carro Steelcave bring the day to a gentle close.',stops:[
          {time:'Daytime',title:'The trials of Westfall',description:'Defias enemies, demanding quests and new allies transform a difficult day into real progress.'},
          {time:'Evening',title:'A familiar friend',description:'Xuthar meets Carro Steelcave in Goldshire; the two share a drink and walk through Stormwind.'},
          {time:'Late evening',title:'Rest at the Gilded Rose',description:'After a long day, Xuthar falls asleep in a Stormwind inn.'}
        ]},
        {date:'2026-11-09',day:'Monday, 9 November',title:'Rain Over Westfall',place:'Westfall · Sentinel Hill',level:'Level 15',summary:'A slow morning of fishing under rain gives way to demanding unfinished work. By evening, the weary priest chooses rest and lets tomorrow’s roads enter his dreams.',stops:[
          {time:'Morning',title:'Fishing beneath the rain',description:'Near Westfall’s water, Xuthar finds a moment of peace and a reason to travel slowly.'},
          {time:'Later',title:'The hills demand their due',description:'Further difficult quests and threats test his patience before nightfall.'},
          {time:'Evening',title:'Sentinel Hill — an exhausted vigil',description:'Xuthar rests and dreams of adventures yet to come.'}
        ]},
        {date:'2026-11-10',day:'Tuesday, 10 November',title:'The Road of Ashes — An Epic Friendship',place:'Redridge · Duskwood · Booty Bay · The Barrens · Stonetalon · Loch Modan · Thoradin’s Wall',level:'Level 15 → 17',summary:'Xuthar and Carro Steelcave complete the six-part trail of “...And That Note You Found”, travelling across two continents to find the Cozy Sleeping Bag. A great evening of exploration becomes the story of two friends.',stops:[
          {time:'Before 19:52',title:'The rendezvous at the crossroads',description:'Xuthar and Carro plan their meeting where Redridge gives way to Duskwood. The exact meeting time was not recorded.'},
          {time:'19:52–20:14',title:'The haunted roads and the southern harbour',description:'The earliest photographs trace the expedition through Duskwood, Darkshire and the southern route to the coast.'},
          {time:'20:15–20:39',title:'Across the sea and into the Barrens',description:'Kalimdor opens into wide red plains; the burned-note mystery points onward.'},
          {time:'20:42–21:06',title:'The heights of Stonetalon',description:'Ridges, narrow tracks and dangerous ledges demand patient steps and steady companionship.'},
          {time:'21:09–21:29',title:'The northern lands and the great dam',description:'The journey returns toward Loch Modan and the massive Stonewrought Dam.'},
          {time:'21:35–21:43',title:'Thoradin’s Wall — the final ascent',description:'At the old frontier, the final climb gives the quest chain its ending. Xuthar reaches level seventeen during this epic night.'}
        ],photos:'road-of-ashes-gallery/'},
        {date:'2026-11-11',day:'Wednesday, 11 November',title:'The Defias Brotherhood — Three on the Western Road',place:'Westfall · questing in the western fields',level:'Level 17',summary:'Back in Westfall, Xuthar fights alongside Irlav Manaspark, a level-20 mage, and Tooker Iskald, a level-19 warrior. The quest tracker marks The Defias Brotherhood and The People’s Militia as complete. Other mining and Defias assignments remain on his active list; he is still live and questing.',stops:[
          {time:'During the day · exact hour unrecorded',title:'The company of a mage and a warrior',description:'Irlav Manaspark (level 20 Mage) and Tooker Iskald (level 19 Warrior) join Xuthar for questing in Westfall. These two companions are identified in the Recent Allies record.'},
          {time:'Time not recorded',title:'The Defias Brotherhood — quest completed',description:'The quest tracker displays “Quest Complete!” for The Defias Brotherhood. This records the completed assignment seen today, not the completion of every chapter of the wider Defias chain.'},
          {time:'Time not recorded',title:'The People’s Militia — quest completed',description:'The quest tracker also shows “Quest Complete!” for The People’s Militia. The western road still holds unfinished work.'},
          {time:'Latest reported status',title:'Live · Questing at Westfall',description:'The State of the Mines, Recollecting Memories, Oh Brother… and Underground Assault remain visible as ongoing quests. Xuthar continues the journey at level seventeen.'}
        ]},
        {date:'2026-11-12',day:'Thursday, 12 November',title:'The Road to the Deadmines — Level 18',place:'Stormwind → Lakeshire → Westfall → Stormwind → Westfall → Moonbrook · Deadmines',level:'Level 18',summary:'An epic evening across Stormwind, Lakeshire and Westfall ends at level 18. After the Defias Messenger and a Horde guild sighting, Xuthar successfully escorts the Defias Traitor to Moonbrook and finds VanCleef’s hidden entrance. The Deadmines expedition is announced for 13 November; VanCleef has not been defeated.',stops:[
          {time:'Evening · exact travel time not recorded',title:'Leaving the golden fields',description:'Xuthar travels from Westfall toward Stormwind after the recent western adventures.'},
          {time:'20:21 · reported status (Italy)',title:'Live in Stormwind',description:'The priest is in the capital to complete quests and take care of commissions. Three Questie entries are now marked complete: Business in Auberdine, Detonation at a Distance and The Defias Brotherhood. Four Deadmines/Westfall assignments remain in progress.'},
          {time:'Questie screenshot · exact time not established',title:'Three completed tasks, four unfinished',description:'Business in Auberdine, Detonation at a Distance and The Defias Brotherhood show Quest Complete! Collecting Memories (0/4), Oh Brother... (0/1), Underground Assault (0/1) and A Dynamite Plan (0/10) are still active.'},
          {time:'Before 20:55 · exact departure time unknown',title:'Eastward to Redridge — a road of travellers',description:'From Stormwind, Xuthar travels toward Redridge to pursue the next Defias Brotherhood stage. Along the road he meets adventurers, wayfarers and bards.'},
          {time:'20:55',title:'Lakeshire — across the bridge',description:'The first photograph records the red banks, Lakeshire clock tower and stone bridge. Xuthar reaches Redridge Mountains.'},
          {time:'20:57',title:'The docks of Lakeshire',description:'Two photographs show the boardwalks and waterside buildings, with tradesfolk and the route back to the bridge. This stage of The Defias Brotherhood is reported completed.'},
          {time:'After 20:57 · exact arrival hour not recorded',title:'Back in Westfall',description:'After completing the Redridge mission stage, Xuthar returns successfully to Westfall. He cannot remain: another part of the Defias affair draws him toward Stormwind.'},
          {time:'21:07 · screenshot',title:'Stormwind — rain over the canal bridge',description:'Xuthar arrives in Stormwind in heavy rain, seen standing on a stone bridge over the dark canals.'},
          {time:'After 21:07 · exact hour unrecorded',title:'Mathias Shaw — the letter is delivered',description:'Xuthar meets Mathias Shaw and hands over the letter, as confirmed by the player. No quest ID or reward is inferred.'},
          {time:'After Mathias Shaw · precise hour not reported',title:'Mage Tower — Bewitchments and Glamours delivered',description:'Xuthar hands the recovered magical book to Garion Wendell in Stormwind. The player confirms completion; the reward and exact hour remain unreported.'},
          {time:'After the book delivery · journey in progress',title:'Westward again — A Mysterious Message',description:'With the letter and book delivered, Xuthar heads for Westfall to find a Defias Messenger travelling between Moonbrook, Gold Coast Quarry and Jangolode Mine. His objective is to obtain A Mysterious Message for Gryan Stoutmantle. Later that evening Xuthar finds the messenger and recovers the message (1/1). The return to Gryan Stoutmantle is not yet confirmed.'},
          {time:'Evening · exact hour not reported',title:'The courier intercepted — A Mysterious Message recovered',description:'Xuthar finds the Defias Messenger in Westfall and takes possession of A Mysterious Message (1/1). His next step is Gryan Stoutmantle at Sentinel Hill; hand-in is not confirmed.'},
          {time:'21:24–21:25 · three screenshots',title:'An entire Horde guild on the western fields',description:'While returning with A Mysterious Message to Sentinel Hill, Xuthar encounters a large group of Horde players moving together through Westfall. The crowd is documented in three photographs; no clash or guild identity is established.'},
          {time:'After 21:25 · exact hour of level-up not reported',title:'The eighteenth threshold',description:'Xuthar reaches level 18 during the Westfall campaign. The precise level-up moment is not recorded, but the milestone is player-confirmed.'},
          {time:'21:31 · Moonbrook screenshot',title:'The Defias Traitor reveals the hidden mines',description:'Xuthar completes the escort of the Defias Traitor and discovers the secret entrance to the Deadmines, where Edwin VanCleef hides. The screenshot shows the traitor beside the mining buildings. The dungeon itself has not yet been entered.'},
          {time:'Night · plans for Friday 13 November',title:'Tomorrow: The Deadmines — the first dungeon expedition',description:'A five-player dungeon expedition into the Deadmines is announced for Friday 13 November. The latest tracker shows 0/1 Head of VanCleef and six other open dungeon-related tasks. This is a plan, not a completed run.'},
          {time:'Roleplay interlude · fictional',title:'Unclaimed letters and the canal whisper',description:'In the novel Xuthar encounters a keeper of forgotten letters and contemplates the voices of the Shadow while walking between his errands.'}
        ],photos:'westfall-horde-gallery/'}
      ];
      plans.push(
        {date:'2026-11-13',day:'Friday, 13 November',title:'The Triumph Beneath Westfall',place:'The Deadmines · Sentinel Hill',level:'Level 19',summary:'Xuthar and Carro Steelcave conquer the Deadmines and return victorious. The shared descent becomes a lasting chapter of their friendship.',stops:[
          {time:'20:42–21:34 · expedition photographs',title:'From Moonbrook to VanCleef',description:'Through the tunnels, timber works, furnace and hidden ship, the companions reach VanCleef and return to Sentinel Hill. The complete expedition is preserved in the dungeon chronicle.'}
        ]},
        {date:'2026-11-14',day:'Saturday, 14 November · player update',title:'Two Roads, One Enduring Friendship',place:'Westfall → Redridge Mountains',level:'Level 19 · last confirmed',summary:'After the Deadmines victory, Xuthar and Carro part temporarily. His Westfall journey complete, Xuthar returns to Redridge for new adventures. This follows his earlier Lakeshire visit during the Defias pursuit.',stops:[
          {time:'After the Deadmines · exact hour unreported',title:'A temporary parting',description:'Xuthar and Carro follow their own paths for a time; their friendship continues beyond the shared victory.'},
          {time:'Next stage · reported 14 November',title:'Westfall complete — onward to Redridge',description:'Xuthar resumes his journey in Redridge Mountains and ventures into new adventures. The later completed assignments are recorded below.'}
        ]}
      );
      const latestDay=plans.find(day=>day.date==='2026-11-14');
      latestDay.level='Level 20 · player confirmed';
      latestDay.title='From Redridge Errands to the Twentieth Threshold';
      latestDay.place='Redridge Mountains · Stormwind';
      latestDay.summary+=' Later, Xuthar reaches level 20. The evening tracker records seven completed assignments, alongside unfinished work in Redridge and Gnomeregan-related preparations.';
      latestDay.stops.push({"time": "14 November · completed in evening tracker", "title": "✓ Business in Auberdine", "description": "The Auberdine assignment is marked complete again in the tracker; it remains an earlier completion, not a second newly completed quest."});
      latestDay.stops.push({"time": "14 November · completed in evening tracker", "title": "✓ Tinkmaster Overspark", "description": "Answer the referral to Tinkmaster Overspark in Ironforge’s Tinker Town. This completes the introduction, not the Gnomeregan dungeon."});
      latestDay.stops.push({"time": "14 November · completed in evening tracker", "title": "✓ Messenger to Stormwind", "description": "Carry the Lakeshire appeal along the Stormwind messenger route. This visible assignment is complete; later stages of the reinforcement chain are separate quests."});
      latestDay.stops.push({"time": "14 November · completed in evening tracker", "title": "✓ A Free Lunch", "description": "Bring the meal prepared in Lakeshire to Guard Parker, a small act of support for the guards watching the roads."});
      latestDay.stops.push({"time": "14 November · completed in evening tracker", "title": "✓ Hilary’s Necklace", "description": "Recover Hilary’s lost necklace from Lake Everstill and return it to her in Lakeshire."});
      latestDay.stops.push({"time": "14 November · completed in evening tracker", "title": "✓ The Lost Tools", "description": "Recover Foreman Oslow’s missing toolbox from the lake so work at Lakeshire can continue."});
      latestDay.stops.push({"time": "14 November · completed in evening tracker", "title": "✓ The Price of Shoes", "description": "Take Verner Osgood’s request to Smith Argus in Goldshire concerning the price of horseshoes. Return to Verner belongs to the next assignment."});
      latestDay.stops.push({time:'Later that evening · player-confirmed',title:'Level 20 · a new milestone',description:'Xuthar reaches level 20. His reunion with Carro brings the Stockade victory, the Seal of Wrynn, and their later Sewer Beast encounter. The precise level-up moment is not documented.'});
      latestDay.place='Redridge · Stormwind · Goldshire → Northshire';
      latestDay.summary+=' After the adventures, quieter errands take him to Goldshire and onward toward Northshire beneath pouring rain. Cooking supplies and a transmog visit in Stormwind are next on his list.';
      latestDay.stops.push({time:'Latest update · journey in progress',title:'Goldshire behind him, Northshire ahead',description:'Xuthar visits Goldshire while attending to errands and completing quest business. He is now travelling toward Northshire in pouring rain, with water drumming against his cloak and the familiar road darkened beneath his steps. No additional named quest completion is recorded in this update.'});
      latestDay.stops.push({time:'Planned next · not yet completed',title:'Stormwind · provisions and a new look',description:'After Northshire, Xuthar plans to buy ingredients for Cooking in Stormwind and visit the transmog elf. The shopping and visit are still ahead; no specific ingredients, NPC name or appearance changes have been reported.'});
      latestDay.place='Redridge · Stormwind · Elwynn · return to Redridge';
      latestDay.summary+=' The day ends back in Redridge: a few quest deliveries, soup and a beer at the inn, and sleep at last.';
      latestDay.stops.push({time:'End of the day · exact hour unreported',title:'Redridge · soup, ale and sleep',description:'Xuthar returns to Redridge and hands in some quests, whose individual names have not been supplied. At the inn he rests over a warm bowl of soup and a beer, until the long day finally carries him into sleep. OFFLINE · Level 20. Read the closing scene in The Last Witness, Chapter 99.'});
      plans.push({"date": "2026-11-15", "day": "Sunday, 15 November", "title": "The Road After Farewell", "place": "Lakeshire · Lake Everstill · Redridge Mountains", "level": "Level 21", "summary": "After a restless night filled with yesterday’s excitement and thoughts of Carro, Xuthar eats a quick breakfast, greets the other adventurers and resumes his Redridge adventures. A quiet fishing interlude opens the new day.", "stops": [{"time": "Morning · exact time unreported", "title": "Until the next fire, Carro", "description": "A restless awakening, the memory of a farewell and the hope of meeting his friend again. Breakfast and greetings at the inn come before the return to the road."}, {"time": "Morning · quest tracker", "title": "Redridge work resumes", "description": "Completed: Messenger to Westfall, Murloc Poachers and Selling Fish. Goulash: snouts 5/5, condor meat 0/5, spider meat 5/5. Bridge: iron pikes 3/5, iron rivets 1/5. Gnolls: brutes 0/10, mystics 3/8."}, {"time": "11:23 · photograph filename", "title": "A line cast into Lake Everstill", "description": "Fishing beneath the red hills. Open the original photograph below, or read Chapter 100 of The Last Witness."}]});
      const caveDay=plans.find(day=>day.date==='2026-11-15');
      caveDay.summary+=' Later, despite his dislike of caves, Xuthar completes an underground adventure with two new friends and returns to the open hillside.';
      caveDay.stops.push({time:'11:43–12:11 · original photograph filenames',title:'Beneath the red hills · two new friends',description:'Xuthar enters the cavern, crosses the mushroom-lined passages and completes the underground adventure with help from two new friends. A farewell at the entrance precedes his return to the hillside. Their names and the exact quest title have not been supplied. Read Chapters 101–105 in The Last Witness.'});
      caveDay.stops.push({time:'Latest tracker · partial view',title:'The Everstill Bridge completed',description:'The Everstill Bridge is complete. Dry Times now includes Sweet Rum 1/1; Underbelly Scales 1/6; A Baying of Gnolls: Brutes 3/10, Mystics 8/8. The gnoll quest remains unfinished.'});
      caveDay.stops.push({time:'After the cavern adventure · Lakeshire pause',title:'Patient hands · professions advanced',description:'Xuthar stops in Lakeshire to practise his crafts. Tailoring 91/150 (+14), Enchanting 106/150 (+16), Cooking 108/150 (+24), Fishing 75/150 (unchanged), First Aid 79/150 (+6), compared with the 13 November record. All five retain the Journeyman rank and 150 cap. Read Chapter 106 of The Last Witness.'});
      caveDay.title='The Companions of the Red Hills';
      caveDay.level='Level 21 → 22';
      caveDay.place='Lakeshire · Lake Everstill · the cavern · Alther’s Mill · Shadowhide camps';
      caveDay.summary='A restless awakening and a quiet cast at the lake lead into a day of unlikely friendships. Xuthar faces a cavern with two new companions, practises his crafts at Lakeshire, clears Alther’s Mill and joins Dusty Rune, Euphos Galewind and Lanai Skystar against the Shadowhides. By the afternoon he is level 22; the road ends, for now, at a bedroll beneath the branches.';
      caveDay.stops[2].time='11:23 · Lake Everstill';
      caveDay.stops.push({time:'16:03–16:17 · Alther’s Mill',title:'The mill that had fallen silent',description:'Foreman Oslow needs the lumber route made safe: twelve Greater Tarantulas and six egg clusters must be cleared. Xuthar fights between the white stumps and surveys the infested mill from a rise. Alther’s Mill is completed; the timber needed by Lakeshire has a chance to move again.'});
      caveDay.stops.push({time:'16:30 · the eastern road',title:'Where the broken fences led',description:'The road opens beneath the trees. Blackrock Menace stands at 5/10 axes; the blockade supplies remain uncollected. Redridge Goulash needs only one more portion of condor meat. These unfinished errands remain part of the journey.'});
      caveDay.stops.push({time:'16:59–17:03 · Shadowhide camps',title:'The people who chose to stay',description:'With Dusty Rune, hunter Euphos Galewind and druid Lanai Skystar, Xuthar advances through the gnoll camps. Solomon’s Law calls for ten pendants as proof against Morganth’s servants. The tenth is recovered by 17:03:43 in game chat; level 22 is visible at 17:03:56.'});
      caveDay.stops.push({time:'During the Shadowhide campaign',title:'The voice inside the spoils',description:'Theocritus’ Retrieval is complete in the tracker. A pendant links the gnolls to Morganth and carries a message from the mage of Tower Azora. The chronicle records completion under Xuthar’s usual convention; no separate journey to the tower is added.'});
      caveDay.stops.push({time:'17:08 · beside the campfire',title:'A word of thanks',description:'A simple thank-you closes the shared fighting. The company’s courage earns a place in Xuthar’s story, alongside the older friendship he carries with Carro.'});
      caveDay.stops.push({time:'17:23 · the countryside',title:'A bed beneath the branches',description:'Xuthar takes a quiet outdoor pause beside the broken fences. The bedroll photograph closes this afternoon’s account. His next road and the unfinished hunts for Bellygrub and Yowler remain ahead.'});
      caveDay.place+=' · Stonewatch';
      caveDay.summary+=' Later, a long assault on Stonewatch with Azdaha Silvernet, Honkisen Honkzilla and Nethir Rath ends in defeat. Gath’Ilzogg remains alive; another attempt is planned today.';
      caveDay.stops.push({time:'18:51 · Stonewatch entrance',title:'A new company at the gate',description:'Xuthar joins Azdaha Silvernet, Honkisen Honkzilla and Nethir Rath, with the bear Björn, in the advance on Stonewatch. Blackrock Menace is complete in the visible tracker.'});
      caveDay.stops.push({time:'18:55 · inside Stonewatch',title:'The house of narrow footsteps',description:'The company pushes through dark timbered rooms and narrow stairs during a prolonged attempt to reach and kill Gath’Ilzogg.'});
      caveDay.stops.push({time:'19:08–19:17 · hills and road below Stonewatch',title:'Defeated, with the page still open',description:'The heroes regroup outside. The player confirms that the long attempt ended in defeat; Gath’Ilzogg was not killed. Their effort and their companions are honoured in Chapters 115–118.'});
      caveDay.stops.push({time:'Next attempt · planned today',title:'We will return',description:'A renewed attempt against Gath’Ilzogg is planned for later today. WANTED: Gath’Ilzogg remains active at 0/1 Head of Gath’Ilzogg; no success is recorded in advance.'});
      caveDay.summary+=' After the Stonewatch setback, Xuthar earns a solo triumph: Bellygrub defeated and An Unwelcome Guest completed alone.';
      caveDay.stops.push({time:'Later · player report; exact time not supplied',title:'A solo triumph · An Unwelcome Guest',description:'Xuthar faces Bellygrub alone and completes An Unwelcome Guest without a group. This personal victory follows the Stonewatch setback; Gath’Ilzogg remains undefeated. Read Chapter 119 · The Strength to Stand Alone.'});
      caveDay.place+=' · Elwynn Forest · Stormwind';
      caveDay.summary+=' The evening brings him back through Elwynn to Stormwind for quest business, a bank visit and errands.';
      caveDay.stops.push({time:'Evening · exact time not reported',title:'Elwynn Forest → Stormwind',description:'After the Redridge adventures, Xuthar returns through Elwynn Forest and continues into Stormwind. He completes some mission business, visits the bank and attends to evening errands. A Watchful Eye is marked complete in the latest tracker; specific bank transactions and purchases are not reported.'});
      caveDay.summary+=' With the errands finished, he walks the rain-soaked canals and harbour, then settles into a tavern to drink quietly, rest and reflect.';
      caveDay.stops.push({time:'21:32–21:34 · canals and harbour',title:'The city beyond the rain',description:'With his evening commissions finished, Xuthar walks through cold rain along the canal, looks down over Stormwind harbour, then pauses among the ships and wet piers.'});
      caveDay.stops.push({time:'21:41 · sheltered at a tavern table',title:'A cup with nothing left to prove',description:'Tired, Xuthar finds shelter from the rain and cold. A quiet drink, a place to rest and time to think close the day. He is resting in-game; no logout or sleep is reported. Read Chapters 121–122.'});
      plans.push({"date":"2026-11-16","day":"Monday, 16 November","title":"A Day Without Urgency","place":"A quiet day of rest · last recorded location: Stormwind","level":"Level 22","summary":"Xuthar lets the day unfold slowly and chooses rest after the stress and work of recent days. The journey pauses while he recovers his strength.","stops":[{"time":"During the day","title":"The witness at rest","description":"No expedition today: a deliberate pause, quiet reflection and time to recover. Read The Last Witness, Chapter 123."}]});
const today=plans.find(day=>day.date==='2026-11-16');
today.title='Rest, Then the Road Again';
today.level='Level 22 → 23';
today.place='A quiet pause, then a completed assignment · current location not reported';
today.summary+=' Later, he resumes his adventures, completes Harvesting the Harvesters and reaches level 23.';
today.stops[0].description='Xuthar dedicates the earlier part of the day to rest after the strain of recent days. Read Chapter 123.';
today.stops.push({time:'Later · exact time unreported',title:'Harvesting the Harvesters · Level 23',description:'Harvesting the Harvesters is completed. Xuthar reaches level 23. Read Chapter 124 in The Last Witness.'});
const evening=plans.find(day=>day.date==='2026-11-16');
evening.summary+=' The evening quest record marks Dry Times, A Watchful Eye and The Corruption Abroad complete; Redridge Goulash still needs one Tough Condor Meat.';
evening.stops.push({time:'Evening · exact time unreported',title:'One ingredient short',description:'Dry Times, A Watchful Eye and The Corruption Abroad are complete. Redridge Goulash: snouts 5/5, condor meat 4/5, spider meat 5/5. Blackrock assignments and the hunts for Yowler, Gar’im and Gath’Ilzogg remain open. Retrieval for Mauren: scales 0/8. Stockade assignments: Targorr 0/1; prisoners 0/10, convicts 0/8, insurgents 0/8; bandanas 0/10. Read Chapter 125.'});
const closing=plans.find(day=>day.date==='2026-11-16');
closing.title='Rest, the Road, and the Last Mug';
closing.summary+=' At the end of the day, one mug of beer is enough: exhausted, Xuthar falls asleep.';
closing.stops.push({time:'End of the day · exact time unreported',title:'The last mug, then dreams',description:'Xuthar has done all he can today. After a mug of beer, he falls asleep. Day closed at level 23; sleeping location not reported. Read Chapter 126.'});
plans.push({"date":"2026-11-17","day":"Tuesday, 17 November","title":"The Road Remembers Two","place":"Redridge Mountains · with Carro Steelcave","level":"Level 23","summary":"Xuthar and Carro Steelcave reunite and return to adventure together in Redridge, determined to face the most difficult unfinished quests. Stonewatch and the remaining threats await; the reunion opens Chapters 127–129 of The Last Witness.","stops":[{"time":"The reunion · time not recorded","title":"Together on the road again","description":"After Xuthar’s day of rest, Carro Steelcave returns to his side. Their temporary parting ends, and the two companions resume their shared adventure."},{"time":"The unfinished work","title":"Redridge’s hardest promises","description":"Yowler, Incinerator Gar’im and Gath’Ilzogg remain outstanding objectives in the latest quest record. Xuthar and Carro return to face the danger together; no new victory or quest completion has yet been reported."},{"time":"The next pages","title":"The Road Remembers Two","description":"Read the fictionalized reunion on Xuthar’s page and in The Last Witness, Chapters 127–129. The next battles are still ahead."}]});
const triumphDay=plans.find(day=>day.date==='2026-11-17');
Object.assign(triumphDay,{"title":"The Night Redridge Answered","place":"Redridge Mountains · Lakeshire · Render’s Valley · Stonewatch · Tower of Ilgalar · Keeshan’s escape","level":"Level 23","summary":"Xuthar and Carro’s reunion becomes an epic triumph: nine Redridge quests complete, Gar’im, Gath’Ilzogg and Morganth defeated, fifteen Blackrock Champions overcome, and Corporal Keeshan escorted out of captivity. Nineteen original Full HD photographs preserve the evening. Chapters 130–139 continue The Last Witness; twelve completed lines in the visible tracker include earlier obligations.","reportUrl":"redridge-triumph-2026-11-17/","stops":[{"time":"Reunion · before the photographs","title":"The road remembers two","description":"Xuthar and Carro Steelcave reunite in Redridge. The preparations remain in Chapters 127–129; the completed expedition continues in Chapters 130–139."},{"time":"20:35:52 · photograph","title":"The Lakeshire cooking fire","description":"Xuthar, Carro and Broken Tooth pause by the table and kettle. Redridge Goulash is now complete: five snouts, five condor meat and five spider meat."},{"time":"20:40:49–20:45:15 · photographs","title":"Gar’im and the camps below Stonewatch","description":"Incinerator Gar’im and his Shadowcasters are seen at the cave. The final tracker confirms his wanted objective complete, along with Blackrock Blockade: eight stolen weapons and ten supplies."},{"time":"20:47:58 · photograph","title":"Stonewatch: the old defeat answered","description":"The companions return to the keep’s ruined walls. WANTED: Gath’Ilzogg is complete in the supplied tracker, resolving the failed attempt of 15 November. No exact killing blow or hand-in time is claimed."},{"time":"20:56:56–20:58:39 · photographs","title":"The lion statue and the Tower of Ilgalar","description":"The company visits the Old Lion Statue, then faces Morganth and his followers within the tower. Morganth is complete; the Pendant of Shadow answers Theocritus’ inquiry. No recovery of the Scythe of Elune is claimed."},{"time":"21:02:59–21:05:32 · photographs","title":"Blackrock Champions and the cave","description":"The northern camp and cavern approach lead into the next stage. Blackrock Bounty is complete: fifteen Champions defeated. Xuthar and Carro enter the blue-green passages together."},{"time":"21:10:32–21:10:42 · photographs","title":"Corporal Keeshan found","description":"Badly wounded, Keeshan asks Xuthar’s forgiveness for his slow pace. Carro and Broken Tooth stand nearby as the rescue begins."},{"time":"21:11:40–21:17:00 · photographs","title":"No one left in the dark","description":"The photographs follow Keeshan beside the cavern pool, beyond the entrance and along the enemy-held road. Missing In Action is complete in the supplied tracker."},{"time":"21:20:55 · photograph","title":"The later hillside road","description":"The companions continue through Redridge wildlife. Howling in the Hills is also complete: Yowler’s Paw obtained. The wolves in this photograph are not identified as Yowler."},{"time":"21:23:51–21:24:01 · photographs","title":"Honour to the heroes above Lakeshire","description":"Xuthar, Carro and Broken Tooth stand together overlooking the red-roofed settlement. Nine Redridge assignments now appear complete, including Messenger to Darkshire. Level 23 remains the latest confirmed level."},{"time":"Supplied Questie report · exact hand-in times not recorded","title":"Twelve complete lines, two visible tasks still open","description":"Fourteen of seventeen tracked quests are readable. Twelve are complete, including older Business in Auberdine and The Corruption Abroad entries and the Tinkmaster Overspark introduction. Gyrodrillmatic Excavationators remains 0/24; Retrieval for Mauren remains 0/8. Other off-crop tasks are not closed by inference."}]});
plans.push({
  "date": "2026-11-18",
  "day": "Wednesday, 18 November",
  "title": "When the Iron Fell Silent",
  "place": "Stormwind · The Stockade · with Carro Steelcave",
  "level": "Level 24",
  "summary": "Xuthar Morvayne and Carro Steelcave bring their last expedition into the Stockade to a triumphant close. Targorr falls, the Defias uprising is quelled, and all ten red wool bandanas are accounted for. Xuthar confirms he has reached level 24.",
  "reportUrl": "dungeons/stockades.html#stockades-finale-2026-11-18",
  "bookUrl": "book.html?character=xuthar#x-nov18-targorr-last-stand",
  "stops": [
    {
      "time": "Return · exact time unrecorded",
      "title": "Back beneath Stormwind",
      "description": "Xuthar and Carro return together to the prison where they previously defeated Bazil Thredd."
    },
    {
      "time": "Inside the Stockade",
      "title": "What Comes Around…",
      "description": "Targorr is defeated and his head is accounted for."
    },
    {
      "time": "Inside the Stockade",
      "title": "Quell the Uprising",
      "description": "The Defias uprising is quelled. Objectives complete: 10 prisoners, 8 convicts and 8 insurgents."
    },
    {
      "time": "Expedition finale",
      "title": "The Color of Blood",
      "description": "All 10 Red Wool Bandanas collected. The three Stockade quests read Quest Complete! in the 18 November Questie tracker, and Xuthar confirms the run is finished."
    }
  ]
});
const hearthDay=plans.find(day=>day.date==='2026-11-18');
if(hearthDay){
  hearthDay.title='When the Iron Fell Silent · The Hearth in Lakeshire';
  hearthDay.place='Stormwind · The Stockade → Lakeshire Inn · Redridge Mountains';
  hearthDay.summary+=' Later that evening, the level-24 priest reaches the inn at Lakeshire and rests beside the fireplace, warming his weary bones before the adventures of the coming days. No further quest completion is claimed.';
  hearthDay.bookUrl='book.html?character=xuthar#x-nov18-lakeshire-hearth';
  hearthDay.stops.push({time:'Later that evening · precise hour unreported',title:'The Hearth at the End of the Day · Lakeshire Inn',description:'After his final Stockade triumph with Carro, Xuthar stops at the Lakeshire inn. Beside the fireplace, he rests his aching bones and gathers his strength for the adventures awaiting him in the days ahead. Level 24; resting location reported by Xuthar, no coordinates or log-off time reported. Read The Last Witness, Chapters 146–147.'});
}
plans.push({
  "date": "2026-11-19",
  "day": "Thursday, 19 November",
  "title": "A Day Without Swords · The Books and the Blade",
  "place": "Lakeshire Inn · Redridge Mountains (resting all day)",
  "level": "Level 24 · unchanged",
  "summary": "A full day of rest at Lakeshire. Long-standing aches and exhaustion keep Xuthar from adventure. He reads five in-game histories of Azeroth and reflects on the cost of power, the meaning of quiet, and his friend Carro Steelcave, who is spending these days in Maraudon searching for the rare epic Blade of Eternal Darkness. No new battles, travel, quests, loot, or level-up are claimed for Xuthar; Carro’s dagger is not confirmed acquired.",
  "reportUrl": "book.html?character=xuthar#x-nov19-old-wounds",
  "bookUrl": "book.html?character=xuthar#x-nov19-old-wounds",
  "stops": [
    {
      "time": "Morning · no exact time recorded",
      "title": "The old wounds speak",
      "description": "Still at Lakeshire Inn, Xuthar wakes tired and sore, choosing a day of complete rest instead of travel or combat."
    },
    {
      "time": "During the day",
      "title": "The Well and the Sundering",
      "description": "He reads The Kaldorei and the Well of Eternity and The War of the Ancients, considering the costs of ambition and the names history overlooks."
    },
    {
      "time": "During the day",
      "title": "Guardians, shadows and the Emerald Dream",
      "description": "The Guardians of Tirisfal, The Last Guardian and The World Tree and the Emerald Dream bring thoughts of responsibility, doubt and healing."
    },
    {
      "time": "Afternoon thoughts · Carro elsewhere",
      "title": "Maraudon · the unclaimed blade",
      "description": "Carro Steelcave is spending these days in Maraudon seeking the rare epic Blade of Eternal Darkness, associated with Princess Theradras. The search continues; no drop, boss kill or acquisition is claimed."
    },
    {
      "time": "Evening · hour not reported",
      "title": "A candle for another road",
      "description": "Xuthar stays by the Lakeshire hearth, writing of friendship and rest before retiring. Level 24; no adventuring or quest completion today."
    }
  ]
});
plans.push({
  "date": "2026-11-20",
  "day": "Friday, 20 November",
  "title": "The Letter That Could Not Bring an Army",
  "place": "Lakeshire · Redridge Mountains ↔ Darkshire · Duskwood (quest-chain destinations)",
  "level": "Level 24 · official profile",
  "summary": "Two newly verified official Blizzard quest completions: Messenger to Darkshire (Part 1, #145) and Messenger to Darkshire (Part 2, #146). The first delivers Magistrate Solomon's appeal to Lord Ello Ebonlocke in Darkshire; the second brings Ebonlocke's refusal to send the Night Watch back to Solomon in Lakeshire. The official completed-quest-ID total rose from 243 to 245 between checks at 17:11 and 20:21 Italian time; current active quest count fell from nine to eight. The exact in-game hand-in times and all intermediate travel details are not available; scene, dialogue and weather in the book are literary reconstructions.",
  "reportUrl": "book.html?character=xuthar#x-nov20-the-plea",
  "bookUrl": "book.html?character=xuthar#x-nov20-the-plea",
  "stops": [
    {
      "time": "20 November · precise departure unreported",
      "title": "The Plea from Lakeshire · Quest #145",
      "description": "Magistrate Solomon needs help defending Lakeshire and sends an appeal for guards from Darkshire's Night Watch. The official API confirms completion of Messenger to Darkshire Part 1."
    },
    {
      "time": "20 November · quest-chain destination",
      "title": "Darkshire · Lord Ello Ebonlocke",
      "description": "The message reaches Ebonlocke, whose town is threatened too. He cannot send away the Night Watch which protects Duskwood; this is the story's central choice."
    },
    {
      "time": "20 November · precise return time unreported",
      "title": "The Answer Carried Home · Quest #146",
      "description": "Ebonlocke's written reply returns to Magistrate Solomon in Lakeshire. Messenger to Darkshire Part 2 is newly marked completed by Blizzard."
    },
    {
      "time": "20 November · official sync 20:21 Italy",
      "title": "The Record of Two Finished Errands",
      "description": "Blizzard completed quest IDs 243 → 245 (+145 and +146); active quests 9 → 8. Xuthar remains level 24. No further quest, loot, encounter or level is assigned to today without a separate confirmation."
    },
    {
      "time": "Literary closing scene · hour unknown",
      "title": "Two Lamps Against the Dark",
      "description": "The Last Witness turns two courier errands into a story of civic duty and the impossibility of lending away a town's only defenders. Fictional thoughts and dialogue are separate from game data."
    }
  ]
});

const nextRedridge=plans.find(day=>day.date==='2026-11-20');
if(nextRedridge){
 nextRedridge.title='Two Towns, No Army · Then Stonewatch Waits';
 nextRedridge.summary+=' Later that evening, Xuthar announces his intention to challenge two difficult outstanding Redridge quests: Shadow Magic (#115, obtain three Midnight Orbs) and Tharil\'zun (#19, the Blackrock commander). The coming expedition is a plan, not a recorded victory. Both quests remain active in the latest official Blizzard snapshot.';
 nextRedridge.bookUrl='book.html?character=xuthar#x-nov20-stonewatch-calling';
 nextRedridge.stops.push(
  {time:'Later in the evening · departure not yet confirmed',title:'Stonewatch calls again · expedition announced',description:'Xuthar names Shadow Magic and Tharil\'zun as his next two difficult Redridge objectives. He prepares to face the Blackrock threat near Stonewatch Keep; the precise start time and companions have not been reported.'},
  {time:'Upcoming · mission #115',title:'Shadow Magic · Three Midnight Orbs',description:'Collect three Midnight Orbs from Blackrock Shadowcasters and return them to Marshal Marris at Lakeshire. In progress; no new orb recovery claimed.'},
  {time:'Upcoming · mission #19',title:'Tharil\'zun · The Blackrock Commander',description:'Find the leader of the Blackrock Outrunners near Stonewatch Keep and bring his head to Marshal Marris. In progress; no defeat or hand-in claimed.'}
 );
}
const stonewatchVictory = plans.find(day=>day.date==='2026-11-20');
if(stonewatchVictory){
 stonewatchVictory.title='Two Towns, No Army · Stonewatch Triumph';
 stonewatchVictory.place='Lakeshire and Darkshire · Redridge shores → Stonewatch Keep → Lakeshire bonfire';
 stonewatchVictory.summary += ' The evening Stonewatch campaign is now victorious by Xuthar\'s firsthand confirmation: Shadow Magic (three Midnight Orbs recovered) and Tharil\'zun (orc commander defeated) are both completed. Seven 1920×1080 screenshots show the shoreline route, Stonewatch bridge and battle, Carro Steelcave beside Xuthar, and the lakeside celebration with friends. Capture timestamps range from 20:59:40 to 21:09:50; exact hand-in times are not stated. The refreshed official Blizzard EU snapshot at 22:01 Italian time verifies both quests completed: 247 completed quest IDs, six still active.';
 stonewatchVictory.reportUrl='book.html?character=xuthar#x-nov20-shore-approach';
 stonewatchVictory.bookUrl='book.html?character=xuthar#x-nov20-shore-approach';
 for(const item of stonewatchVictory.stops.filter(s=>String(s.time).startsWith('Upcoming'))){
  item.time='Originally upcoming · completed later on 20 November';
  item.description=item.description.replace('In progress; no new orb recovery claimed.','Completed: Xuthar confirms all three Midnight Orbs recovered.').replace('In progress; no defeat or hand-in claimed.','Completed: Xuthar confirms Tharil\'zun defeated.');
 }
 stonewatchVictory.stops.push(
 {time:'20:59:40–20:59:43 · screenshots',title:'Along the shores of Lake Everstill',description:'The priest climbs the narrow red-earth path high above the water; both images survive in their original Full HD resolution.'},
 {time:'21:00:04 · screenshot',title:'The Blackrock-held fortress',description:'Stonewatch Keep and its posted Blackrock guards come clearly into sight.'},
 {time:'21:03:24 · screenshot',title:'Carro Steelcave on the bridge',description:'Carro Steelcave and animal companions join the assault on the high timber bridge; the old comrades are together again.'},
 {time:'21:05:44 · screenshot',title:'Tharil\'zun and the Shadowcasters',description:'The camera captures Tharil\'zun and his Blackrock guards alive inside the keep shortly before the victorious outcome.'},
 {time:'21:06:47 · screenshot',title:'Stonewatch Triumph · two quests completed',description:'Xuthar and Carro stand beside fallen Blackrock fighters under their banner. Shadow Magic (#115) and Tharil\'zun (#19) completed as confirmed directly by Xuthar.'},
 {time:'21:09:50 · screenshot',title:'The lakeside fire · a celebration with friends',description:'Friends and pets gather by a bright fire at Lakeshire; the night ends with companionship, relief and celebration.'}
 );
}
const officialStonewatch=plans.find(day=>day.date==='2026-11-20');
if(officialStonewatch){
 officialStonewatch.stops.push({time:'22:01 Italian time · official Blizzard API snapshot',title:'Blizzard Confirms the Stonewatch Victory',description:'The new official EU Forever sync confirms both Shadow Magic (#115) and Tharil\'zun (#19) completed. Xuthar remains level 24, with 247 completed quest IDs and six active quests. Earlier snapshots are kept as historical records.'});
}
plans.push({
  "date": "2026-11-21",
  "day": "Saturday, 21 November",
  "title": "Where the Lanterns Hold · Duskwood Begins",
  "place": "Duskwood · Darkshire",
  "level": "Level 24",
  "summary": "Xuthar arrives in Darkshire to begin his Duskwood adventure. The square and clock tower are preserved in the original Full HD screenshot. The first Stalvan errand (#66) is newly verified complete; eleven new active commissions join six earlier obligations. Blizzard records 248 completed quest IDs and 17 active quests. In The Last Witness, he returns to help the town whose Night Watch could not leave its own people undefended.",
  "reportUrl": "duskwood.html",
  "reportLabel": "The Duskwood story, lore and new quests",
  "bookUrl": "book.html?character=xuthar#x-nov21-darkshire-arrival",
  "bookLabel": "The Last Witness · Chapters 171–178",
  "photo": "assets/images/screenshots/WoWScrnShot_112126_213338.jpg",
  "photoCaption": "Darkshire · 21 November · 21:33:38 · Original 1920×1080 screenshot",
  "stops": [
    {
      "time": "Arrival · precise arrival time not reported",
      "title": "Darkshire · A new adventure",
      "description": "Xuthar announces his arrival in Duskwood. The town becomes the starting point of his next campaign; no further forest location is recorded as visited."
    },
    {
      "time": "21:33:38 · screenshot filename",
      "title": "The square beneath the clock",
      "description": "An original 1920×1080 photograph shows Darkshire’s town square, clock tower, buildings and watchers. The file is kept intact, with a link to open the original."
    },
    {
      "time": "First Stalvan stage · hand-in time not supplied",
      "title": "The Legend of Stalvan · #66 complete, #67 active",
      "description": "Madame Eva’s introduction to Clerk Daltry is completed. The next active stage points toward Moonbrook Schoolhouse; the investigation is beginning."
    },
    {
      "time": "Newly observed in the official quest log",
      "title": "Eleven new commissions",
      "description": "The Night Watch, The Legend of Stalvan, The Valor Family, Worgen in the Woods, The Totem of Infliction, Look to the Stars, Seasoned Wolf Kabobs, Raven Hill, Deliveries to Sven, The Hermit, Crime and Punishment. Crime and Punishment is accepted here but has its objective in the Stormwind Stockade."
    },
    {
      "time": "22:43:51 Italy · official Blizzard check",
      "title": "248 completed quest IDs · 17 active · Level 24",
      "description": "The current verified public profile replaces the dated fallback. The API supplies quest identities and states; exact acceptance times and objective progress are unavailable."
    },
    {
      "time": "The living novel · Chapters 171–178",
      "title": "Why the Witness returned",
      "description": "An original roleplay interpretation connects yesterday’s unfulfilled appeal for Night Watch reinforcements with today’s decision to help Darkshire. The new commissions remain open and their destinations await the next adventure."
    }
  ]
});
const duskwoodNight=plans.find(d=>d.date==='2026-11-21');
if(duskwoodNight){duskwoodNight.stops.push({"time": "22:44:05–22:51:44 · 21 November photographs", "title": "The bridge, Watcher Backus and the Lost Stalker", "description": "Five additional original Full HD images follow Xuthar beyond Darkshire: the torch-lit bridge, Watcher Backus on the road and the Lost Stalker in the mist. The visible tracker is a historical level-24 state; later official hand-ins are recorded separately."});duskwoodNight.summary+=' Five later photographs extend the night to 22:51:44, with Watcher Backus and the Lost Stalker.';}
plans.push({
  "date": "2026-11-22",
  "day": "Sunday, 22 November",
  "title": "The Roads Beyond Darkshire · Level 25",
  "place": "Duskwood · Raven Hill · Abercrombie’s shack · Sven’s camp",
  "level": "Level 25",
  "summary": "The first Duskwood promises are answered. Since the arrival snapshot, Blizzard confirms nine more completed quest IDs, reaching 257 overall with 16 still active. The interval spans late 21 November and 22 November; exact hand-in dates are not supplied. Twelve morning photographs follow the cemetery gates, the hermit, the western camp and Raven Hill’s empty streets. All seventeen new originals, including five from the previous night, are preserved in the illustrated account.",
  "reportUrl": "duskwood-roads-2026-11-22.html",
  "reportLabel": "The full Duskwood update and all 17 Full HD photographs",
  "bookUrl": "book.html?character=xuthar#x-nov21-late-watchers",
  "bookLabel": "The Last Witness · Chapters 179–186",
  "photo": "assets/images/screenshots/WoWScrnShot_112226_104835.jpg",
  "photoCaption": "22 November · 10:48:35 · Sven and Lars at the western camp · Original 1920×1080",
  "stops": [
    {
      "time": "10:19:56–10:20:04 · photographs",
      "title": "Raven Hill’s arches and the road below",
      "description": "The photographed morning begins at the ruined cemetery entrance and continues on the cobbled road."
    },
    {
      "time": "10:45:58–10:46:24 · photographs",
      "title": "Abercrombie · The Hermit",
      "description": "Xuthar reaches the clearing and stands before Abercrombie’s shack. The Hermit (#165) and Supplies from Darkshire (#148) are now verified complete; Ghost Hair Thread (#149) remains active."
    },
    {
      "time": "10:47:20–10:47:49 · photographs",
      "title": "Between the trees and deserted houses",
      "description": "The road passes the great trunks, grave markers and an abandoned building. The Valor Family (#96139) is confirmed completed; Ira’s Dagger (#96137) is a separate active task."
    },
    {
      "time": "10:48:35 · photograph",
      "title": "Sven and Lars beside their tent",
      "description": "Sven’s camp is photographed with another adventurer nearby. Deliveries to Sven (#164) and Wolves at Our Heels (#226) are complete. Sven’s Revenge (#95) still asks for a buried clue at the former farm."
    },
    {
      "time": "11:41:34–12:06:01 · photographs",
      "title": "Raven Hill’s quiet streets",
      "description": "The route follows the village road, the silent square and the turn beyond the old houses. Raven Hill’s empty streets give Xuthar a quiet moment to consider the people whose stories now travel with him."
    },
    {
      "time": "Since the 21 November arrival snapshot · exact hand-in times unavailable",
      "title": "Nine newly verified Duskwood completions",
      "description": "Jitters' Growling Gut, Seasoned Wolf Kabobs, Dusky Crab Cakes, Supplies from Darkshire, Raven Hill, Deliveries to Sven, The Hermit, Wolves at Our Heels, The Valor Family. Return to Jitters (#240) is still active after the crab cakes are prepared."
    },
    {
      "time": "15:11:38 Italy · official Blizzard check",
      "title": "Level 25 · 257 completed IDs · 16 active",
      "description": "The API confirms Xuthar’s reported level. Ten active commissions belong to the Duskwood story, including Crime and Punishment with an objective in the Stockade; six other obligations remain open."
    }
  ]
});

const excavationDay=plans.find(day=>day.date==='2026-11-22');
if(excavationDay){
 excavationDay.title='Duskwood at Dawn · Where the Mountain Remembers';
 excavationDay.place='Duskwood morning → Excavation Site: Wetlands · with Carro Steelcave';
 excavationDay.summary+=' In the afternoon, Xuthar reunites with Carro and Broken Tooth for Excavation Site: Wetlands. Saltspine, Shadetooth and the Relic Guardian are defeated. Twenty-two original Full HD photographs follow the expedition from 16:11:46 to 16:49:42, ending beyond the fossil cliffs and the Explorers’ League cave. The morning’s verified quest totals remain a dated snapshot.';
 excavationDay.reportUrl='dungeons/excavation-site.html';
 excavationDay.reportLabel='Excavation Site · Epic chronicle, guide & all 22 original photographs';
 excavationDay.bookUrl='book.html?character=xuthar#x-nov22-wetlands-rendezvous';
 excavationDay.bookLabel='The Last Witness · Chapters 187–197';
 excavationDay.photo="assets/images/screenshots/WoWScrnShot_112226_163842.jpg";
 excavationDay.photoCaption='22 November · 16:38:42 · Xuthar, Carro & Broken Tooth beside the fallen guardian · Original 1920×1080';
 excavationDay.stops.push(...[
  {
    "time": "16:11:46–16:14:46 · photographs",
    "title": "Carro, the passage and the hidden valley",
    "description": "Xuthar meets Carro Steelcave and Broken Tooth at the expedition camp, passes through the torchlit passage and enters the misty valley."
  },
  {
    "time": "16:15:52–16:17:08 · photographs",
    "title": "The waterlogged approach",
    "description": "The companions follow the marsh path and cross the pool among turtles, crocolisks and broken planks."
  },
  {
    "time": "16:20:28 · photographed aftermath",
    "title": "Saltspine defeated",
    "description": "The enormous crocolisk lies motionless in the pool. The exact kill time is not recorded."
  },
  {
    "time": "16:24:11 · photographed aftermath",
    "title": "Shadetooth defeated",
    "description": "Shadetooth and other raptors lie on the path through the tall grass, with Carro and Broken Tooth beside Xuthar."
  },
  {
    "time": "16:33:04–16:36:54 · photographs",
    "title": "The burning camp and the stone guardian",
    "description": "The route passes Dragonmaw enemies, a captive fire elemental, fossil bones, timber platforms and the ravine leading to the Relic Guardian."
  },
  {
    "time": "16:38:03–16:38:42 · photographed aftermath",
    "title": "The Relic Guardian fallen · honour to the companions",
    "description": "The great construct lies across broken timber. Xuthar, Carro Steelcave and Broken Tooth stand together beside the fallen guardian."
  },
  {
    "time": "16:44:25–16:47:04 · photographs",
    "title": "The mountain opened like a book",
    "description": "The onward road reveals the terraced fossil excavation, the high grassy ledge and the bridge over the dig."
  },
  {
    "time": "16:47:23–16:49:42 · photographs",
    "title": "The Explorers’ League refuge and the open path",
    "description": "The companions reach the cave with Merrik Rockweaver before the last photograph returns to the wetland path. Particular quest hand-ins and loot awards are not supplied."
  }
]);
}
plans.push({
  "date": "2026-11-23",
  "day": "Monday, 23 November",
  "title": "The Quiet Between the Roads",
  "place": "A day of rest after the recent adventures",
  "level": "Level 25 · last confirmed",
  "summary": "After the demanding roads of Duskwood and the Excavation Site expedition with Carro Steelcave, Xuthar chooses a quiet day of rest. He lets his strength return, remembers the companions who brought him safely through the Wetlands and reflects on the mysteries still waiting in Azeroth. Future journeys remain open possibilities.",
  "reportUrl": "chronicle.html#rest-day-2026-11-23",
  "reportLabel": "Live Chronicle · A day of rest",
  "bookUrl": "book.html?character=xuthar#x-nov23-quiet-between-roads",
  "bookLabel": "The Last Witness · Chapter 198",
  "stops": [
    {
      "time": "Today · no exact hour recorded",
      "title": "A well-earned pause",
      "description": "Xuthar rests after the adventures of recent days. No new expedition is reported."
    },
    {
      "time": "During the quiet hours",
      "title": "The mountain and the friend who waited",
      "description": "The novel returns to the Wetlands through memory: the ancient guardian, the fossil cliffs, Carro’s steady presence and Broken Tooth at their side."
    },
    {
      "time": "Thoughts of tomorrow",
      "title": "Room for an unwritten road",
      "description": "Xuthar wonders how he will grow alongside a changing Azeroth. He hopes to meet future challenges with patience, sound judgment and friends he trusts. No destination or departure is scheduled."
    }
  ]
});
plans.push({
  "date": "2026-11-25",
  "day": "Wednesday, 25 November",
  "title": "Echoes of the Excavation",
  "place": "Wetlands retrospective · current location unconfirmed",
  "level": "Level 25 · 259 completed IDs · 18 active",
  "summary": "The latest official Forever EU profile confirms level 25, 259 completed quest IDs and 18 active quests. Songblade Search and Lost Relic Carry first appeared complete on 23 November at 01:55 Italian time, after the Wetlands expedition. No further completions are visible in today's snapshots. The diary remembers the two recovered threads of the mountain's story without assigning unverified travel or hand-ins to today.",
  "reportUrl": "chronicle.html#dispatch-2026-11-25",
  "reportLabel": "Live Chronicle · Verified profile review",
  "bookUrl": "book.html?character=xuthar#x-nov25-echoes-of-the-excavation",
  "bookLabel": "The Last Witness · Chapter 199",
  "stops": [
    {
      "time": "23 November · 01:55 Italy · first observed complete",
      "title": "Songblade Search (#95772) and Lost Relic Carry (#95810)",
      "description": "Two Excavation Site quests entered the completed record after the 22 November expedition. One follows a brother's search; the other concerns a fractured piece of the ancient rock-mech automaton. Exact completion times are unavailable."
    },
    {
      "time": "25 November · 04:34 Italy · official snapshot",
      "title": "The promises still waiting",
      "description": "Level 25, 259 completed quest IDs and 18 active. Prehistoric Prism (#98824), Fallen in the Fen (#95795) and Craftsman's Writ: Dark Leather Tunic (#94241) are active, not completed."
    },
    {
      "time": "25 November · 18:59 Italy · official snapshot",
      "title": "The road remains open",
      "description": "The later snapshot has the same totals and no newly observed completed IDs. No location, presence or specific new gameplay activity is available; the novel revisits the Wetlands rather than inventing a new expedition."
    }
  ]
});
plans.push({
  "date": "2026-11-28",
  "day": "Saturday, 28 November",
  "title": "From Duskwood Rain to the Last Bell of Gnomeregan",
  "place": "Duskwood · Dun Morogh · Gnomeregan · Darkshire",
  "level": "Levels 26–27 · Gnomeregan conquered",
  "summary": "After a morning on Duskwood’s lantern road, Xuthar and Carro Steelcave descend beneath Dun Morogh with Broken Tooth. Kernobee makes it out and Thermaplugg falls. Xuthar spends the night at the Scarlet Raven Tavern. The evening EU profile records level 27, 292 completed IDs and 16 active quests.",
  "reportUrl": "chronicle.html#gnomeregan-2026-11-28",
  "reportLabel": "Live Chronicle · Gnomeregan victory",
  "bookUrl": "book.html?character=xuthar#x-nov28-bones-at-the-gate",
  "bookLabel": "The Last Witness · Chapters 208–238",
  "photo": "assets/images/screenshots/WoWScrnShot_112826_220605.jpg",
  "photoCaption": "22:06:05 · Tinkers’ Court after the fall of Thermaplugg · Original 1920 × 1080 screenshot",
  "stops": [
    {
      "time": "26 November · 03:53 Italy · first official observation",
      "title": "Return to Jitters (#240)",
      "description": "The prepared Dusky Crab Cakes are delivered to Jitters in Raven Hill."
    },
    {
      "time": "Same verified completion interval",
      "title": "Ghost Hair Thread (#149) · Return the Comb (#154) · Deliver the Thread (#157)",
      "description": "The spectral comb, Blind Mary's grief at the farmhouse south of Darkshire and her ghostly thread connect three completed commissions. Exact order and times are not supplied."
    },
    {
      "time": "Same verified completion interval",
      "title": "Zombie Juice (#158)",
      "description": "The hermit's request for unusual liquor connects the mystery to Tavernkeep Smitts at the Scarlet Raven Tavern."
    },
    {
      "time": "28 November · 03:43 Italy · morning profile",
      "title": "264 completed quest IDs · 17 active",
      "description": "The official level is still 25 at this check. Gather Rot Blossoms (#156) is newly active since 25 November. The Night Watch, Worgen in the Woods, Stalvan, Ira's Dagger, Sven's Revenge and the Totem of Infliction remain active."
    },
    {
      "time": "28 November · morning photograph and player report",
      "title": "Rain, lanterns and level 26",
      "description": "Xuthar walks a wet cobbled road in Duskwood. He reports reaching level 26 before the evening expedition."
    },
    {
      "time": "17:13 · official profile",
      "title": "Five more Duskwood completions",
      "description": "The first Night Watch assignment, Sven’s Revenge, Gather Rot Blossoms, Juice Delivery and Ira’s Dagger are complete. Level 26, 269 completed IDs, 18 active."
    },
    {
      "time": "19:49–21:13 · photographs",
      "title": "Snow, firelight and the lift",
      "description": "A gryphon crosses white hills. Xuthar meets Carro and Broken Tooth, takes the lift and steps through the blue portal."
    },
    {
      "time": "21:16–21:29 · photographs",
      "title": "Grubbis, Chomper and Viscous Fallout",
      "description": "The party finds its footing in Emi’s tunnels. After Grubbis and Chomper, they reach the Clean Room and the green-lit floor of the Hall of Gears."
    },
    {
      "time": "21:33–21:34 · photographs",
      "title": "A voice in the Dormitory",
      "description": "Xuthar finds Kernobee on the ground, then on his feet asking to leave. A Fine Mess appears in the evening completed record."
    },
    {
      "time": "21:46–21:54 · photographs",
      "title": "Two machines in the deep workshops",
      "description": "Electrocutioner 6000 faces the party on its elevated platform. Beyond it, Crowd Pummeler 9-60 falls in the Engineering Labs."
    },
    {
      "time": "22:04:56–22:06:05 · photographs",
      "title": "Thermaplugg falls",
      "description": "The first frame shows the Mekgineer facing the party. In the second, Xuthar stands beside the fallen rig with Carro and Broken Tooth at the edge of the court."
    },
    {
      "time": "22:25–22:47 · photographs",
      "title": "A portrait, open country and a fire",
      "description": "The friends stand by a propeller craft, then appear on a wet road and beside an outdoor fire."
    },
    {
      "time": "After the expedition · player report",
      "title": "A bed at the Scarlet Raven",
      "description": "Tired from the day, Xuthar returns to the inn in Darkshire and falls asleep."
    },
    {
      "time": "23:51 · official profile",
      "title": "Level 27 · 292 completed IDs and 16 active",
      "description": "The EU check adds 23 completions since 17:13. Fourteen Gnomeregan IDs cover nine named quests, including six Sparklematic flags. The Duskwood follow-ups and Gnogaine remain open."
    }
  ]
});
plans.push({
  "date": "2026-11-29",
  "day": "Sunday, 29 November",
  "title": "A Ring for Madame Eva",
  "place": "Goldshire · Stormwind canals · Eastvale · Darkshire · Manor Mistmantle",
  "level": "Level 28 · The Legend of Stalvan complete",
  "summary": "A second address sends Xuthar out of Darkshire. He returns with the writings of a tutor, the names of two children, and enough evidence for Althea Ebonlocke to act. The family ring closes a thirteen-part investigation.",
  "reportUrl": "chronicle.html#stalvan-2026-11-29",
  "reportLabel": "Live Chronicle · the closed investigation",
  "bookUrl": "book.html?character=xuthar#x-nov29-death-card",
  "bookLabel": "The Last Witness · Chapters 239–252",
  "photo": "assets/images/screenshots/WoWScrnShot_112926_164450.webp",
  "photoCaption": "16:44:50 · Manor Mistmantle, Duskwood. A bare tree shades the cottage in Duskwood. Hangrod Hunter and Bearminator stand near the fence. A figure by the doorway says “ty”.",
  "stops": [
    {
      "time": "Earlier clues · 21 and 28 November",
      "title": "The name, the school and the letter",
      "description": "Madame Eva sent Xuthar to the registry in Darkshire. The letters from Moonbrook closed the first three stages before the final day."
    },
    {
      "time": "29 November · Goldshire",
      "title": "The messenger who left his boots",
      "description": "Daltry’s second address led to Farley. In the chest upstairs lay a job application with a trail into Stormwind."
    },
    {
      "time": "Stormwind canals and Eastvale",
      "title": "A family put up for auction",
      "description": "Folsom opened the way to the Flintridge belongings. A torn page under a vase took Xuthar to Haggard, whose upstairs chest held the entry about Tilloa’s scarlet flower."
    },
    {
      "time": "Darkshire · the statements",
      "title": "Ink against ink",
      "description": "Smitts handed over his muddy pages, Althea entrusted Xuthar with a bloodstained one, and Daltry matched the writing. Xuthar carried the result back to the commander."
    },
    {
      "time": "Related errand · time unrecorded",
      "title": "Mary’s looking glass",
      "description": "Xuthar recovered the mirror in Tranquil Gardens Cemetery for Viktori. The exact order relative to the Stalvan investigation is unrecorded."
    },
    {
      "time": "16:44:50 · photograph",
      "title": "The cottage at Manor Mistmantle",
      "description": "Hangrod Hunter and Bearminator are visible by the tree. A small “ty” hangs over the clearing. Xuthar reports completing the chain, which ends with the family ring shown to Madame Eva."
    },
    {
      "time": "16:59 · official EU check",
      "title": "Level 28 and the closed case",
      "description": "All thirteen Stalvan flags are complete. Ten are new since the last edition. Look to the Stars #177 is the eleventh addition. The new total is 303 completed IDs and 15 active."
    }
  ]
});
plans.push({
  "date": "2026-11-30",
  "day": "Monday, 30 November",
  "title": "Two Knocks for Home",
  "place": "The harbour · The Barrens · Lushwater Oasis · Wailing Caverns · Dreamer’s Rock",
  "level": "Wailing Caverns complete",
  "summary": "A misty quay gives way to dry grass, then to water under the earth. Xuthar, Carro Steelcave and Broken Tooth follow the four Fanglords to the Disciple of Naralex and stand together when Mutanus comes ashore.",
  "reportUrl": "chronicle.html#wailing-caverns-2026-11-30",
  "reportLabel": "Live Chronicle · the rescue at Dreamer’s Rock",
  "bookUrl": "book.html?character=xuthar#x-nov30-harbour",
  "bookLabel": "The Last Witness · Chapters 253–266",
  "photo": "assets/images/screenshots/WoWScrnShot_113026_220520.jpg",
  "photoCaption": "22:05:20 · Mutanus surfaces opposite Xuthar, Carro and Broken Tooth at Dreamer’s Rock.",
  "stops": [
    {
      "time": "20:28:09",
      "title": "The harbour in the mist",
      "description": "On a wooden quay the priest and the hunter watch the water. A torch and a low awning frame the first photograph of the evening."
    },
    {
      "time": "21:28:14–21:32:21",
      "title": "Grassland, rune and cavern mouth",
      "description": "Carro and Broken Tooth meet Xuthar among the plainstriders. The three pass a green-marked stone and stop on the pale rock below the cavern entrance."
    },
    {
      "time": "21:34:37–21:37:56",
      "title": "Eggs above the Screaming Gully",
      "description": "An Evolving Ectoplasm blocks the first passage. By 21:36:28 Lady Anacondra lies among the purple clutches. The path carries the party across a narrow bridge into a forest of stone columns."
    },
    {
      "time": "21:42:06–21:45:23",
      "title": "Cobrahn and the shell of Kresh",
      "description": "Xuthar stands inside Cobrahn’s torch circle beside the fallen Fanglord and a python. Less than a minute later he pauses beside Kresh before following the others into the eastern passages."
    },
    {
      "time": "21:48:57–21:52:08",
      "title": "Pythas and the thunder lizard",
      "description": "Across the amber circle of Lord Pythas, the priest can see Carro and his cat. In the next chamber Skum’s blue spines tower above Xuthar."
    },
    {
      "time": "21:56:00–21:56:12",
      "title": "Serpentis and Verdan",
      "description": "Two photographs taken twelve seconds apart preserve the stillness after the fights. Lord Serpentis lies inside his circle and the enormous Verdan sprawls across the rock beyond."
    },
    {
      "time": "22:01:47–22:03:56",
      "title": "The Disciple takes the lead",
      "description": "A ravager lies on the ledge where Xuthar faces the Disciple of Naralex. At Dreamer’s Rock the tauren begins the ritual. Carro and Broken Tooth meet the serpents at the edge of the platform."
    },
    {
      "time": "22:05:20–22:06:10",
      "title": "Mutanus and the last ripple",
      "description": "Mutanus surfaces opposite the friends at 22:05:20. By 22:06:07 he lies at the water’s edge. The final frame three seconds later closes the Wailing Caverns victory."
    }
  ]
});
plans.push({
  "date": "2026-12-03",
  "day": "Thursday, 3 December",
  "title": "The Measure of a Kingdom",
  "place": "Silverpine Forest · Tirisfal Glades · Stormwind · Darkshire",
  "level": "Level 28 · Two victories",
  "summary": "Two dungeons fell in one evening. Xuthar Morvayne and Carro Steelcave carried ten soldiers’ badges, a crest and a father’s letter out of a ruined kingdom.",
  "reportUrl": "chronicle.html#lordaeron-2026-12-03",
  "reportLabel": "Live Chronicle",
  "bookUrl": "book.html?character=xuthar#x-dec03-rule",
  "bookLabel": "The Last Witness · Chapters 267–300",
  "dungeons": [
    {
      "url": "dungeons/shadowfang-keep.html",
      "label": "Shadowfang Keep"
    },
    {
      "url": "dungeons/ruins-of-lordaeron.html",
      "label": "Ruins of Lordaeron"
    }
  ],
  "photo": "assets/images/screenshots/WoWScrnShot_120326_205028.jpg",
  "photoCaption": "20:50:28 · On the roof of Lordaeron, between the market and the graves.",
  "stops": [
    {
      "time": "19:57:27",
      "title": "The northern crossing",
      "description": "A gryphon above violet water. Questie marks Sven’s Camp complete and repeats the earlier completion for Business in Auberdine."
    },
    {
      "time": "20:00:22–20:04:22",
      "title": "A blue door above Pyrewood",
      "description": "Carro and Broken Tooth lead Xuthar from the torch posts into the rain. They stand together on the drawbridge of Shadowfang Keep."
    },
    {
      "time": "20:05:50–20:07:01",
      "title": "The keeper and the prisoner",
      "description": "Rethilgore is down by the barred doors. Sorcerer Ashcrombe opens the Alliance route into the courtyard."
    },
    {
      "time": "20:09:27–20:14:02",
      "title": "From supper to the sky",
      "description": "A kitchen, Silverlaine’s table and the stained glass behind Commander Springvale. Beyond the chapel the ground drops away on both sides of the wooden walk."
    },
    {
      "time": "20:16:05–20:23:34",
      "title": "Shadowfang Keep won",
      "description": "Past Odo and Fenrus, the mage appears in the library. Nandos falls on the way up. At 20:23:34 Xuthar stands over Arugal beside his writing table."
    },
    {
      "time": "20:25:55–20:39:34",
      "title": "Across the north",
      "description": "Rain, scaffolds, a solitary landing by the lake and finally the great banners on the way into Tirisfal."
    },
    {
      "time": "20:40:44–20:45:11",
      "title": "Truman awaits a tall man",
      "description": "The captain wants news of his commander. Witherfang’s alley leads the two friends to the fallen Baron. The head must go back to a sentry who still remembers Garithos alive."
    },
    {
      "time": "20:48:02–20:52:28",
      "title": "Above a buried city",
      "description": "The Abandoned lies still on Market Street. The friends balance on a high ridge of tiles. In the graveyard of Rath’mael they find the thread of the Heartweaver story."
    },
    {
      "time": "20:54:00–20:54:32",
      "title": "Two clearances, both friends standing",
      "description": "The last journal screen shows Bjork down, six portraits crossed out, 12:26 and zero deaths in the Ruins. Carro passes on Bonerust Leggings. Xuthar rolls 89. Broken Tooth settles at their feet."
    },
    {
      "time": "Quest aftermath",
      "title": "Ten badges and one letter",
      "description": "Stormwind takes custody of the crest and ten insignias. At the orphanage a lost boy gets his name back. In Darkshire his adoptive mother accepts Edward’s letter to keep until Jeremy is older."
    },
    {
      "time": "21:32 · EU check",
      "title": "Six new completion flags",
      "description": "Level 28. The EU total rises from 303 to 309. It includes both versions of the crest. The Glowing Shard joins the 16 active entries. Blizzard supplies no individual hand-in times."
    }
  ]
});
plans.push({
  "date": "2026-12-04",
  "day": "Friday, 4 December",
  "title": "The Oath Beneath the Mountain",
  "place": "Dun Morogh · The Hall of Thanes",
  "level": "Level 28",
  "summary": "Xuthar and Carro descended through ancient dwarven vaults. Four new quest completions connect the restless dead, an ancient grudge, threatened heirlooms and a treaty of understanding.",
  "reportUrl": "chronicle.html#thanes-2026-12-04",
  "reportLabel": "Live Chronicle",
  "bookUrl": "book.html?character=xuthar#x-dec04-door",
  "bookLabel": "The Last Witness · Chapters 301–315",
  "dungeons": [
    {
      "url": "dungeons/hall-of-thanes.html",
      "label": "The Hall of Thanes"
    }
  ],
  "photo": "assets/images/screenshots/WoWScrnShot_120426_195643.jpg",
  "photoCaption": "19:56:43 · The bridge above the violet abyss.",
  "stops": [
    {
      "time": "19:45:28–19:46:49",
      "title": "Into the mountain",
      "description": "Webbed corridors, blue pillars and winding stone paths."
    },
    {
      "time": "19:47:18–19:47:47",
      "title": "The river of fire",
      "description": "A narrow bridge beside lava leads into the great hall."
    },
    {
      "time": "19:49:51–19:50:28",
      "title": "Candles and tombs",
      "description": "A candlelit passage and a raised sarcophagus."
    },
    {
      "time": "19:53:49–19:56:17",
      "title": "The encampment and pillars",
      "description": "The companions move among tents and enemies."
    },
    {
      "time": "19:56:43–19:58:51",
      "title": "The violet abyss and stone circle",
      "description": "A bridge and combat around the circular carving, followed by a quiet hall."
    },
    {
      "time": "20:02:41–20:06:23",
      "title": "The final vaults",
      "description": "Blue crystals, the tomb and the golden chamber."
    },
    {
      "time": "Blizzard EU snapshot",
      "title": "Four new completion flags",
      "description": "Level 28 · 313 completed quest IDs · 16 active. The Restless Dead, An Ancient Grudge, Important Heirlooms and The Treaty of Understanding."
    }
  ]
});
plans.push({
  "date": "2026-12-05",
  "day": "Saturday, 5 December",
  "title": "The Lantern Against the Night · The Names That Death Could Not Silence",
  "place": "Duskwood · verified quest area",
  "level": "Level 29",
  "summary": "Ten newly verified quest IDs since the Hall of Thanes edition. A weathered grave bears the name Morgan Ladimore. A dirt-stained book leads Xuthar towards Sven’s grief and a mysterious witness. The priest completes eight more official quest IDs and reaches level 29, but the forest’s two great mysteries are still open.",
  "reportUrl": "chronicle.html#duskwood-evening-2026-12-05",
  "reportLabel": "Live Chronicle",
  "bookUrl": "book.html?character=xuthar#x-dec05-road",
  "bookLabel": "The Last Witness · Chapters 316–334",
  "stops": [
    {
      "time": "By 17:24 CET · API confirmed",
      "title": "The Totem of Infliction (#101)",
      "description": "Bring Madame Eva ten Ghoul Fangs, ten Skeleton Fingers and five Vials of Spider Venom. Official completion verified; exact hand-in time unknown."
    },
    {
      "time": "By 17:24 CET · API confirmed",
      "title": "Worgen in the Woods (#173)",
      "description": "Defeat six Nightbane Shadow Weavers for Calor in Darkshire. Official completion verified; exact encounter times unknown."
    },
    {
      "time": "17:24 CET · official snapshot",
      "title": "A new stage waits",
      "description": "Level 28 · 315 completed quest IDs · 15 active. Worgen in the Woods #221 is now active. Current position and companions are unconfirmed."
    },
    {
      "time": "By 21:53 CET · API confirmed",
      "title": "Ghoulish Effigy (#133)",
      "description": "The hermit’s earlier tracker required seven ghoul ribs; the official completion is now recorded."
    },
    {
      "time": "By 21:53 CET · API confirmed",
      "title": "Worgen in the Woods (#221)",
      "description": "The next Nightbane assignment concerns the larger Dark Runners described in the briefing."
    },
    {
      "time": "By 21:53 CET · API confirmed",
      "title": "The Weathered Grave (#225)",
      "description": "A weathered grave marker bears the name Morgan Ladimore."
    },
    {
      "time": "By 21:53 CET · API confirmed",
      "title": "Morgan Ladimore (#227)",
      "description": "The inquiry leads to Althea, who has been dealing with the trouble surrounding Ladimore."
    },
    {
      "time": "By 21:53 CET · API confirmed",
      "title": "Sven's Camp (#230)",
      "description": "Return the small, dirt-stained book recovered from Sven’s farm to Sven at his camp. Previously counted in the personal Chronicle; now officially confirmed."
    },
    {
      "time": "By 21:53 CET · API confirmed",
      "title": "The Shadowy Figure (#262)",
      "description": "Sven seeks the identity of the figure he saw on the night his family was killed."
    },
    {
      "time": "By 21:53 CET · API confirmed",
      "title": "The Shadowy Search Continues (#265)",
      "description": "The investigation returns the book to Xuthar and directs him to other people in town."
    },
    {
      "time": "By 21:53 CET · API confirmed",
      "title": "Inquire at the Inn (#266)",
      "description": "The inquiry moves toward the inn; the search is not yet resolved."
    },
    {
      "time": "21:53 CET · official snapshot",
      "title": "Level 29 · 323 completed quest IDs",
      "description": "Sixteen active. Mor’Ladim, Finding the Shadowy Figure, Ogre Thieves and the next worgen stage remain open. Exact gameplay order and completion times are unknown."
    }
  ]
});

plans.push({
  "date": "2026-12-06",
  "day": "Sunday, 6 December",
  "title": "The Father Beneath the Name",
  "place": "Duskwood · Raven Hill · Stormwind · Menethil Harbor",
  "level": "Level 29",
  "summary": "Mor’Ladim falls, and Sarah’s ring brings Morgan Ladimore the farewell the sword could not give him. Fourteen new official completion IDs since the last site edition: the Night Watch, spiders, Sven’s investigation, the catacombs, cathedral errands, the doomed fleet and four stages of The Missing Diplomat. Latest record: 337 completed IDs, 14 active.",
  "reportUrl": "morladim-2026-12-06.html",
  "reportLabel": "Mor’Ladim · full story & original photographs",
  "bookUrl": "book.html?character=xuthar#x-dec06-borrowed-light",
  "bookLabel": "The Last Witness · Chapters 335–354",
  "photo": "assets/images/screenshots/WoWScrnShot_120626_141932.webp",
  "photoCaption": "6 December · 14:19:32 · Morgan speaks of his daughter and forgiveness · Original Full HD",
  "stops": [
    {
      "time": "13:13:54 · photograph",
      "title": "Company at Raven Hill",
      "description": "Xuthar meets Raven Valecroft and Agent Potatoe beside the cemetery fence."
    },
    {
      "time": "13:16:58 · photograph",
      "title": "Mor’Ladim has fallen",
      "description": "The revenant lies defeated. Raven Valecroft, Willcrest Lightbeard and Agent Potatoe are visible nearby; the image records the aftermath, not the exact killing blow."
    },
    {
      "time": "Quest chain · exact hand-in times unrecorded",
      "title": "The Daughter Who Lived",
      "description": "Watcher Ladimore is Sarah, Morgan’s surviving daughter. Her ring becomes the last errand of the chain."
    },
    {
      "time": "14:19:20–14:19:32 · photographs",
      "title": "A Daughter’s Love · Morgan’s farewell",
      "description": "The grave lights up, and Morgan’s spirit speaks to Xuthar about his daughter and forgiveness under the Light."
    },
    {
      "time": "15:13:04–15:16:08 · photographs",
      "title": "Beneath the graves",
      "description": "Xuthar explores the crypt chambers and passages among stone coffins and fallen skeletal enemies. Proving Your Worth is now officially complete."
    },
    {
      "time": "15:25:35 · photograph",
      "title": "The road through Raven Hill",
      "description": "The last supplied image returns to the rain-soaked cemetery. It is the last photographed place, not a live position."
    },
    {
      "time": "6 December · official completions",
      "title": "Sven’s witness and the cathedral",
      "description": "Finding the Shadowy Figure, Return to Sven, Proving Your Worth, Seeking Wisdom and The Doomed Fleet advance the investigation. Morbent Fel’s defeat is not recorded."
    },
    {
      "time": "6 December · official completions",
      "title": "The ordinary duties, and a missing diplomat",
      "description": "The Night Watch #57 and Eight-Legged Menaces #245 are complete. The Missing Diplomat #1274, #1241, #1242 and #1243 are complete; #1244 remains active."
    },
    {
      "time": "17:51 CET · refreshed official EU snapshot",
      "title": "Level 29 · 337 completed IDs · 14 active",
      "description": "Fourteen completions added since the previous site edition. Current tasks include Worgen in the Woods #222, The Night Watch #58, Ogre Thieves #134, Crime and Punishment #377 and The Missing Diplomat #1244."
    }
  ]
});
const dec05=plans.find(d=>d.date==='2026-12-05');
if(dec05){dec05.photo='assets/images/screenshots/WoWScrnShot_120526_194027.webp';dec05.photoCaption='5 December · 19:40:27 · The campfire before the next road · Original Full HD';dec05.stops.splice(3,0,{time:'19:40:27–19:41:28 · supplied photographs',title:'The warmth before Raven Hill',description:'Two photographs preserve an evening gathering beside the tents and campfire. These are 5 December images, presented as the prelude to the following day’s Mor’Ladim story.'});}
plans.push({
  "date": "2026-12-07",
  "day": "Monday, 7 December",
  "title": "The Teeth of the Unfinished Night",
  "place": "Duskwood · Darkshire (quest context)",
  "level": "Level 30",
  "summary": "Two official completions close Worgen in the Woods: Calor’s Nightbane hunt and his recommendation to Jonathan Carevin. Xuthar reaches level 30, with 339 completed IDs and 13 active quests. Editorial update published 8 December.",
  "stops": [
    {
      "time": "By 21:49 CET · official snapshot",
      "title": "Worgen in the Woods #222",
      "description": "For Calor in Darkshire, defeat eight Nightbane Vile Fangs and eight Nightbane Tainted Ones."
    },
    {
      "time": "By 21:49 CET · official snapshot",
      "title": "Worgen in the Woods #223",
      "description": "Carry Calor’s letter of recommendation to Jonathan Carevin in Darkshire."
    },
    {
      "time": "21:49 CET · official profile",
      "title": "The thirtieth step",
      "description": "Level 30, 339 completed IDs, 13 active. Exact hand-in times and current position are not provided."
    }
  ],
  "bookAnchor": "x-dec07-worgen-road"
});
plans.push({
  "date": "2026-12-08",
  "day": "Tuesday, 8 December",
  "title": "The Stars Above a City of Secrets",
  "place": "Duskwood · Stormwind (quest context)",
  "level": "Level 30",
  "summary": "Seven additional official completions: the final Night Watch and Look to the Stars stages, plus five Missing Diplomat stages. 346 completed IDs and 11 active; the investigation continues at #1248.",
  "stops": [
    {
      "time": "By 15:21 CET · official snapshot",
      "title": "The Night Watch #58",
      "description": "Defeat twenty Plague Spreaders near the eastern Raven Hill mausoleum and return to Commander Althea Ebonlocke."
    },
    {
      "time": "By 15:21 CET · official snapshot",
      "title": "Look to the Stars #181",
      "description": "Recover Zzarc’Vul’s monocle for Viktori Prism’Antras to complete his astronomical device."
    },
    {
      "time": "By 15:21 CET · official snapshot",
      "title": "The Missing Diplomat #1244",
      "description": "Recover the Defias Docket for Watcher Backus."
    },
    {
      "time": "By 15:21 CET · official snapshot",
      "title": "The Missing Diplomat #1245",
      "description": "Carry the Defias Docket from Watcher Backus to Elling Trias in Stormwind."
    },
    {
      "time": "By 15:21 CET · official snapshot",
      "title": "The Missing Diplomat #1246",
      "description": "Follow Trias’s lead and speak with Dashel Stonefist in Stormwind."
    },
    {
      "time": "By 15:21 CET · official snapshot",
      "title": "The Missing Diplomat #1447",
      "description": "Defeat Dashel Stonefist in Stormwind."
    },
    {
      "time": "By 15:21 CET · official snapshot",
      "title": "The Missing Diplomat #1247",
      "description": "Return to Elling Trias with Stonefist’s information."
    }
  ],
  "bookAnchor": "x-dec08-watch"
});
plans.push({
  "date": "2026-12-12",
  "day": "Saturday, 12 December",
  "title": "The Heart That Would Not Die",
  "place": "Duskwood · Raven Hill · Darkshire (quest context)",
  "level": "Level 30",
  "summary": "The Embalmer’s story reaches its conclusion. Six newly confirmed quest IDs complete all fifteen main stages from The Hermit to Bride of the Embalmer. The Embalmer’s heart is recovered for Ello; Xuthar’s official ledger reaches 352 completed IDs and 12 active.",
  "stops": [
    {
      "time": "By 15:14 CET · official snapshot",
      "title": "Ogre Thieves #134",
      "description": "Recover Abercrombie’s stolen crate from the southern ogre mound and return it to him."
    },
    {
      "time": "By 15:14 CET · official snapshot",
      "title": "Note to the Mayor #160",
      "description": "Carry the hermit’s letter to Lord Ello Ebonlocke in Darkshire."
    },
    {
      "time": "By 15:14 CET · official snapshot",
      "title": "Translate Abercrombie's Note #251",
      "description": "Bring the mayor’s unreadable letter to Sirra Von’Indi for interpretation."
    },
    {
      "time": "By 15:14 CET · official snapshot",
      "title": "Wait for Sirra to Finish #401",
      "description": "Allow Sirra to finish his translation and obtain the result."
    },
    {
      "time": "By 15:14 CET · official snapshot",
      "title": "Translation to Ello #252",
      "description": "Return the translated letter to Ello so he can understand the threat."
    },
    {
      "time": "By 15:14 CET · official snapshot",
      "title": "Bride of the Embalmer #253",
      "description": "Find Eliza at her grave, recover the Embalmer’s Heart and deliver it to Ello."
    },
    {
      "time": "15:14 CET · forced EU refresh",
      "title": "The Embalmer’s power is broken",
      "description": "The full fifteen-stage main arc is recorded as complete. Exact hand-in times, reward choice and current location are not provided. Malin’s Request #690 and James Hyal #1301 are newly listed as active."
    }
  ],
  "bookUrl": "book.html?character=xuthar#x-dec12-heart-prologue",
  "bookLabel": "Read chapters 367–379",
  "reportUrl": "embalmer-2026-12-12.html",
  "reportLabel": "The complete Embalmer chronicle",
  "bookAnchor": "x-dec12-heart-prologue",
  "photo": "assets/images/screenshots/WoWScrnShot_120626_152535.webp",
  "photoCaption": "Raven Hill · archive photograph, 6 December 2026 · not the Eliza encounter"
});
plans.push({
  "date": "2026-12-13",
  "day": "Sunday, 13 December",
  "title": "Where the Salt Road Begins",
  "place": "Hillsbrad Foothills · Southshore and the inland road",
  "level": "Level 30",
  "summary": "Xuthar’s Hillsbrad adventure opens at Southshore’s wooden harbour, then follows the wooded slopes inland. Level 30 · 355 completed quest IDs · 21 active in the forced EU update.",
  "stops": [
    {
      "time": "12:31:46 · screenshot",
      "title": "The harbour under the red banner",
      "description": "Southshore’s harbour looking inland, with a red banner above the wooden pier."
    },
    {
      "time": "12:31:56 · screenshot",
      "title": "Looking out to sea",
      "description": "The end of the pier, the bay and a rocky coastline receding into haze."
    },
    {
      "time": "13:45:46 · screenshot",
      "title": "The bridge below the trees",
      "description": "From the wooded slope, a narrow river leads towards a low stone bridge."
    },
    {
      "time": "13:45:52 · screenshot",
      "title": "The way inland",
      "description": "Xuthar on a grassy hillside among pines, boulders and autumn colour."
    },
    {
      "time": "14:51 CET · forced Blizzard EU refresh",
      "title": "Level 30 · 355 completed quest IDs · 21 active",
      "description": "Newly confirmed: Malin’s Request #690; The Missing Diplomat #1248; James Hyal #1301. The Diplomat chain is not marked complete. Twelve newly listed active quests open several threads in and around Hillsbrad."
    }
  ],
  "bookUrl": "book.html?character=xuthar#x-dec13-southshore-planks",
  "bookLabel": "Read chapters 383–385",
  "reportUrl": "southshore-2026-12-13.html",
  "reportLabel": "Read the Southshore report and the history of Hillsbrad",
  "bookAnchor": "x-dec13-southshore-planks",
  "photo": "assets/images/screenshots/southshore-2026-12-13-123146.webp",
  "photoCaption": "Southshore · original gameplay capture, 12:31:46"
});
const cookbookDay = plans.find(day => day.date === "2026-12-13");
if (cookbookDay) cookbookDay.sideStory = {"id": "sea-crossing-for-supper", "title": "A Sea Crossing for Supper", "summary": "At level 31, Xuthar discovers that a Shadow Priest can still lose an argument with a frying pan. One burnt supper sends him across the Great Sea and into Ashenvale to buy Shandrina’s Expert Cookbook.", "photo": "assets/images/screenshots/cookbook-2026-12-13-201039.webp", "alt": "Xuthar faces Shandrina on a balcony washed in blue light.", "report": "ashenvale-cookbook-2026-12-13.html", "book": "book.html?character=xuthar#x-dec13-supper-ash", "gallery": "gallery.html#cookbook-photos", "record": "Level 31 · 360 completed quest IDs · 18 active · 20:15 CET · Blizzard EU"};
plans.push({
  "date": "2026-12-19",
  "day": "Saturday, 19 December",
  "title": "The Last Light on the Ridge",
  "place": "Hillsbrad & the road toward Alterac",
  "level": "Level 31",
  "summary": "A mountain lion above the blue roofs, snow between the pines and a single fire on the dark slope. Three assignments are now confirmed complete: Costly Menace, Syndicate Assassins and Brewer’s Trade.",
  "stops": [
    {
      "time": "20:33:43 · screenshot",
      "title": "A lion on the ridge",
      "description": "A Mountain Lion stands against the orange sky above Xuthar."
    },
    {
      "time": "20:34:23 · screenshot",
      "title": "Roofs below the ridge",
      "description": "Blue roofs and autumn trees fill the valley beyond the fallen lion."
    },
    {
      "time": "20:34:27 · screenshot",
      "title": "The last of the sunset",
      "description": "The same hillside from a wider angle, with red pines and the valley below."
    },
    {
      "time": "21:16:10 · screenshot",
      "title": "A lantern between the pines",
      "description": "Snow drifts through the dark trees; a distant lantern and the blue tip of Xuthar’s staff are still visible."
    },
    {
      "time": "21:21:21 · screenshot",
      "title": "Fire among the stones",
      "description": "Xuthar approaches a fire and a canvas shelter on the dark slope."
    },
    {
      "time": "21:41 CET · Blizzard EU refresh",
      "title": "Level 31 · 363 completed quest IDs · 15 active",
      "description": "Newly confirmed: Costly Menace #564, Syndicate Assassins #505 and Brewer’s Trade #98071. No exact hand-in times or live location supplied."
    }
  ],
  "bookUrl": "book.html?character=xuthar#x-dec19-lion-ridge",
  "bookLabel": "Read chapters 389–391",
  "reportUrl": "hillsbrad-2026-12-19.html",
  "reportLabel": "Read the full Hillsbrad dispatch",
  "bookAnchor": "x-dec19-lion-ridge",
  "photo": "assets/images/screenshots/hillsbrad-2026-12-19-203423.webp",
  "photoCaption": "Above the valley · original gameplay capture, 20:34:23"
});
plans.push({
  "date": "2026-12-25",
  "day": "Friday, 25 December",
  "title": "A Hearth for Every Traveller",
  "place": "Ironforge · Winter Veil",
  "level": "A holiday interlude",
  "summary": "Three Christmas Day photographs record a busy festive gathering around Greatfather Winter, the evergreen and piles of presents. The Last Witness imagines Xuthar taking a well-earned rest with Carro and friends, sharing food and laughter beside a fire.",
  "stops": [
    {
      "time": "12:57:55 · screenshot",
      "title": "A crowd beneath the evergreen",
      "description": "Greatfather Winter sits beside wrapped presents, a tree with coloured lights and a crowd of adventurers; a huge striped mount passes in the foreground."
    },
    {
      "time": "12:58:06 · screenshot",
      "title": "An audience with Greatfather Winter",
      "description": "Xuthar faces the bearded Greatfather Winter, seated before red-and-green gift boxes amid the festive gathering."
    },
    {
      "time": "12:58:28 · screenshot",
      "title": "A dwarven hall dressed for the feast",
      "description": "A wide view of the decorated hall, golden stonework, the towering evergreen and the gathering around the gift stalls."
    }
  ],
  "bookUrl": "book.html?character=xuthar#x-dec25-greatfather-winter",
  "bookLabel": "Read chapters 392–393",
  "reportUrl": "winter-veil-2026-12-25.html",
  "reportLabel": "Read the Christmas special",
  "bookAnchor": "x-dec25-greatfather-winter",
  "photo": "assets/images/screenshots/winter-veil-2026-12-25-125806.webp",
  "photoCaption": "Greatfather Winter · original gameplay capture, 12:58:06"
});
plans.push({
  "date": "2026-12-26",
  "day": "Saturday, 26 December",
  "title": "Where the Tide Remembers",
  "place": "Wetlands · Menethil Harbor · The Lost Fleet · Green Belt",
  "level": "Level 32 · 385 completed quest IDs · 22 active",
  "summary": "The sea beyond Menethil is golden in the afternoon and ink-blue after dark. Between the Bluegill marsh, the burned ships of Kul Tiras and the rain-soaked road past the graves, Xuthar discovers how much of a kingdom's history can be carried in a handful of iron, a sailor’s keepsake and a letter. The official sync at 23:26 CET confirmed nine new completions since the afternoon and 22 since 24 December; the fictional sequence is separate from the verified record.",
  "stops": [
    {
      "time": "17:32:09 · screenshot",
      "title": "The golden harbour",
      "description": "A warm reflection crosses the bay beneath the sailing ships; brightly coloured murlocs lie on the grassy shore and broken timbers protrude from the water."
    },
    {
      "time": "21:34:23 · screenshot",
      "title": "Bluegill Marsh at night",
      "description": "Bluegill murlocs and their reed huts stand beside a dark channel; the blue tip of Xuthar’s staff lights the foreground."
    },
    {
      "time": "21:43:12 · screenshot",
      "title": "The broken hulls",
      "description": "The silhouettes of stranded ships rise beyond the Bluegill huts, under moonlit water and a deep blue sky."
    },
    {
      "time": "21:53:10 · screenshot",
      "title": "Into the drowned fleet",
      "description": "Xuthar is in the water near an exposed shipwreck; other adventurers are visible beyond him."
    },
    {
      "time": "22:10:36 · screenshot",
      "title": "Lanterns in the Green Belt",
      "description": "A rain-soaked stone road winds between huge trees, with warm lights ahead and creatures along the grassy margins."
    },
    {
      "time": "22:13:45 · screenshot",
      "title": "A place of remembrance",
      "description": "A small walled cemetery stands against the rainy hillside, its entrance marked by two fires."
    },
    {
      "time": "22:16:28 · screenshot",
      "title": "A road returning to the harbour",
      "description": "Rain falls across an empty cobbled road, punctuated by a lantern and the blue glow of Xuthar’s staff."
    },
    {
      "time": "22:21:29 · screenshot",
      "title": "Winter Veil in the rain",
      "description": "An evergreen topped by a gold star stands beside a glowing Wonderform apparatus and its Smokywood Pastures attendant."
    }
  ],
  "bookUrl": "book.html?character=xuthar#x-dec26-the-port-that-kept-its-dead",
  "bookLabel": "Read chapters 394–398",
  "reportUrl": "wetlands-2026-12-26.html",
  "reportLabel": "Read the Wetlands dispatch",
  "bookAnchor": "x-dec26-the-port-that-kept-its-dead",
  "photo": "assets/images/screenshots/wetlands-2026-12-26-173209.jpg",
  "photoCaption": "The golden harbour · original gameplay capture, 17:32:09"
});
plans.push({
  "date": "2026-12-27",
  "day": "Sunday, 27 December",
  "title": "Silver, Shadows and the Bloom",
  "place": "Wetlands · quest context, live position unknown",
  "level": "Level 32 · 394 completed quest IDs · 31 active",
  "summary": "Nine additional completed IDs since 26 December. The Blind Princess's cargo, the Menethil Statuette, the cursed Eye of Paleth, a tanner’s commission and a bloom from the west tie these new adventures together. The verified 20:32 CET snapshot supplies no completion times or exact location.",
  "stops": [
    {
      "time": "20:32 CET · Blizzard EU sync",
      "title": "Nine new official completions",
      "description": "Reclaiming Goods #281; The Search Continues #284; Search More Hovels #285; Return the Statuette #286; Lifting the Curse #290; The Eye of Paleth #292; Young Crocolisk Skins #484; Return the Statuette #98189; Bloom of the Heavens #98208."
    }
  ],
  "bookUrl": "book.html?character=xuthar#x-dec27-the-silver-that-came-home",
  "bookLabel": "Read chapters 399–401",
  "bookAnchor": "x-dec27-the-silver-that-came-home",
  "reportUrl": "missions.html#wetlands-2026-12-27",
  "reportLabel": "Read the verified mission record"
});
plans.push({
  "date": "2026-12-31",
  "day": "Thursday, 31 December",
  "title": "The road waits at the turning of the year",
  "place": "Official profile checkpoint · live location unknown",
  "level": "Level 32 · 394 completed quest IDs · 31 active",
  "summary": "The Blizzard EU check at 14:39 CET confirms the unchanged record from 27 December; no new quest IDs completed or changes to active quest membership were observed. This is a factual checkpoint, not a reconstruction of actual travel.",
  "stops": [
    {
      "time": "14:39 CET · Blizzard EU refresh",
      "title": "Year-end ledger",
      "description": "The latest recorded journey remains Silver, Shadows and the Bloom. The active quest list includes Cleansing the Eye, Bloom of the Heavens, Apprentice's Duties, War Banners, In Search of the Excavation Team. The individual objective states are unavailable."
    }
  ],
  "bookUrl": "book.html?character=xuthar#x-dec27-the-bloom-and-the-hide",
  "bookLabel": "Resume chapter 401",
  "reportUrl": "missions.html#year-end-profile-2026-12-31",
  "reportLabel": "View the verified profile checkpoint",
  "bookAnchor": "x-dec27-the-bloom-and-the-hide"
});
plans.push({
  "date": "2027-01-01",
  "day": "Friday, 1 January",
  "title": "A new year, an unwritten road",
  "place": "Official profile checkpoint · live location unknown",
  "level": "Level 32 · 394 completed quest IDs · 31 active",
  "summary": "At 20:58 CET the Blizzard EU snapshot confirms that the quest membership and level remain unchanged. No gameplay or participation in the Booty Bay gathering is established by this check.",
  "stops": [
    {
      "time": "20:58 CET · Blizzard EU refresh",
      "title": "First 2027 ledger check",
      "description": "The latest recorded journey remains Silver, Shadows and the Bloom. The active quest log includes Cleansing the Eye, Bloom of the Heavens, Apprentice's Duties, War Banners, In Search of the Excavation Team. The individual objective states are unavailable."
    }
  ],
  "bookUrl": "book.html?character=xuthar#x-dec27-the-bloom-and-the-hide",
  "bookLabel": "Resume chapter 401",
  "reportUrl": "missions.html#new-year-profile-2027-01-01",
  "reportLabel": "View the verified profile checkpoint",
  "bookAnchor": "x-dec27-the-bloom-and-the-hide"
});
plans.sort((a,b)=>a.date.localeCompare(b.date));
return plans;
})();
