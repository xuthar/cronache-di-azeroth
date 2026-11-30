/* Xuthar's original image archive. Original in-world gameplay photographs only, preserving true image dimensions. */
(() => {
  "use strict";
  if (document.body.dataset.page !== "gallery") return;
  const photos = [{"time":"00:17","src":"assets/images/forever-screenshots/day-01/001736.jpg","title":"The crowd at Northshire Abbey","desc":"Adventurers gather outside the abbey during the first night of WoW Forever.","anchor":"xuthar-northshire-crowd","group":"day1"},{"time":"00:30","src":"assets/images/forever-screenshots/day-01/003032.jpg","title":"The Northshire gathering","desc":"A quieter view of the night-time gathering and the path beyond Northshire Abbey.","anchor":"xuthar-northshire-night-gathering","group":"day1"},{"time":"00:42","src":"assets/images/forever-screenshots/day-01/004250.jpg","title":"A spark in the woods","desc":"Xuthar fights among the wolves and kobolds in Northshire's dark forest.","anchor":"xuthar-northshire-first-fights","group":"day1"},{"time":"00:42","src":"assets/images/forever-screenshots/day-01/004254.jpg","title":"Silence after the spell","desc":"Night deep in the wooded hills beyond the abbey.","anchor":"xuthar-northshire-forest-night","group":"day1"},{"time":"01:34","src":"assets/images/forever-screenshots/day-01/013403.jpg","title":"The fourth threshold","desc":"Xuthar reaches level four while fighting kobolds among the trees.","anchor":"xuthar-northshire-level-four","group":"day1"},{"time":"01:56","src":"assets/images/forever-screenshots/day-01/015649.jpg","title":"Deeper into Northshire","desc":"The forest path and troubled woodland beyond the abbey.","anchor":"xuthar-northshire-woodland","group":"day1"},{"src":"assets/images/forever-screenshots/day-01/134935.jpg","title":"The Elwynn campfire","desc":"A gathering of adventurers along a cobbled forest road.","time":"13:49","group":"day1"},{"src":"assets/images/forever-screenshots/day-01/134948.jpg","title":"Travellers beside the fire","desc":"The same quiet meeting seen from the other side.","time":"13:49","group":"day1"},{"src":"assets/images/forever-screenshots/day-01/140058.jpg","title":"Crystal Lake and Guard Roberts","desc":"A still moment near the water during the priest's early journey.","time":"14:00","group":"day1"},{"src":"assets/images/forever-screenshots/day-01/184652.jpg","title":"Level seven","desc":"The reward for Garments of the Light and Xuthar's seventh level.","time":"18:46","group":"day1"},{"src":"assets/images/forever-screenshots/day-01/190449.jpg","title":"Fargodeep Mine · First setback","desc":"Danger among Kobold Miners and a Rumbler.","time":"19:04","group":"day1"},{"src":"assets/images/forever-screenshots/day-01/190746.jpg","title":"Fargodeep Mine · Second setback","desc":"Another hard encounter in the mine.","time":"19:07","group":"day1"},{"src":"assets/images/forever-screenshots/day-01/192459.jpg","title":"The stone passage","desc":"Torchlit walls on the route into Stormwind.","time":"19:24","group":"day1"},{"src":"assets/images/forever-screenshots/day-01/192520.jpg","title":"Stormwind's trade streets","desc":"Timbered houses and cobbles in the capital.","time":"19:25","group":"day1"},{"src":"assets/images/forever-screenshots/day-01/192624.jpg","title":"Level eight","desc":"Shipment to Stormwind completed beside Morgan Pestle.","time":"19:26","group":"day1"},{"src":"assets/images/forever-screenshots/day-01/192634.jpg","title":"Morgan Pestle","desc":"A quiet moment in the Stormwind shop.","time":"19:26","group":"day1"},{"src":"assets/images/forever-screenshots/day-01/202423.jpg","title":"Stormwind canal","desc":"A view from the wooden dock at dusk.","time":"20:24","group":"day1"},{"src":"assets/images/forever-screenshots/day-01/202433.jpg","title":"The canal dock","desc":"Xuthar facing the water and anglers beyond.","time":"20:24","group":"day1"},{"src":"assets/images/forever-screenshots/day-01/202853.jpg","title":"Through the torchlit tunnel","desc":"Beginning the return journey from the city.","time":"20:28","group":"day1"},{"src":"assets/images/forever-screenshots/day-01/212811.jpg","title":"Under the evening lamps","desc":"The road leading away from Stormwind.","time":"21:28","group":"day1"},{"src":"assets/images/forever-screenshots/day-01/212845.jpg","title":"The monumental bridge","desc":"The statues guarding the route to the capital.","time":"21:28","group":"day1"},{"src":"assets/images/forever-screenshots/day-01/212958.jpg","title":"Rain over Elwynn","desc":"Wet cobblestones on the night road.","time":"21:29","group":"day1"},{"src":"assets/images/forever-screenshots/day-01/213316.jpg","title":"Goldshire in the rain","desc":"The familiar blue roof and travellers at dusk.","time":"21:33","group":"day1"},{"src":"assets/images/forever-screenshots/day-01/213455.jpg","title":"At rest in the Lion's Pride Inn","desc":"Xuthar lying down after the first day.","time":"21:34","group":"day1"},{"src":"assets/images/forever-screenshots/day-02/150517.jpg","title":"A camp outside Goldshire","desc":"A canvas tent and a fire beside the forest road.","time":"15:05","group":"day2"},{"src":"assets/images/forever-screenshots/day-02/150619.jpg","title":"Xuthar Camera in action","desc":"The minimap camera button and successful screenshot message.","time":"15:06","group":"day2"},{"src":"assets/images/forever-screenshots/day-02/151253.jpg","title":"The fishing dock","desc":"Lee Brown and the crowd of anglers at Crystal Lake.","time":"15:12","group":"day2"},{"src":"assets/images/forever-screenshots/day-02/151346.jpg","title":"Casting the line","desc":"Xuthar practising Fishing at the lakeshore.","time":"15:13","group":"day2"},{"src":"assets/images/forever-screenshots/day-02/152750.jpg","title":"Murloc on the shore","desc":"The priest faces a level-seven Murloc.","time":"15:27","group":"day2"},{"src":"assets/images/forever-screenshots/day-02/155448.jpg","title":"The river keeps no footprints","desc":"Sunlight reflected across the water during the crossing.","time":"15:54","group":"day2"},{"src":"assets/images/forever-screenshots/day-02/163117.jpg","title":"Into the Elwynn woods","desc":"A Forest Spider waits among the trees.","time":"16:31","group":"day2"},{"src":"assets/images/forever-screenshots/day-03/172437.jpg","title":"The coast at sunset","desc":"Westfall's sea and the murloc-held shore beneath evening light.","time":"17:24","group":"day3"},{"src":"assets/images/forever-screenshots/day-03/183857.jpg","title":"The Eastvale sawmills","desc":"The timber yards and buildings of Eastvale Logging Camp.","time":"18:38","group":"day3"},{"src":"assets/images/forever-screenshots/day-03/205514.jpg","title":"Lights by the murloc river","desc":"A quiet view of the huts and murloc waters beneath dark trees.","time":"20:55","group":"day3"},{"src":"assets/images/forever-screenshots/day-03/212359.jpg","title":"The upper hall of Azora","desc":"Books and stairways inside the Tower of Azora.","time":"21:23","group":"day3"},{"src":"assets/images/forever-screenshots/day-03/213930.jpg","title":"Night at the riverbank","desc":"Xuthar stands by the dark water beneath the Elwynn trees.","time":"21:39","group":"day3"},{"src":"assets/images/forever-screenshots/day-03/215141.jpg","title":"Among the scholars of Azora","desc":"Hamish Bergwort, books and apprentices in a tower chamber.","time":"21:51","group":"day3"},{"src":"assets/images/forever-screenshots/day-03/233728.jpg","title":"A river in the rain","desc":"A quiet riverside path during the night rain.","time":"23:37","group":"day3"},{"src":"assets/images/forever-screenshots/day-03/234405.jpg","title":"Through the rain-soaked woods","desc":"The forest and waterways beneath a late-night rainfall.","time":"23:44","group":"day3"},{"src":"assets/images/forever-screenshots/day-04/114228.jpg","title":"The golden road","desc":"A Westfall path running between wheat fields and autumn trees.","time":"11:42","group":"day4"},{"src":"assets/images/forever-screenshots/day-04/114258.jpg","title":"Farms beyond the wheat","desc":"Golden fields, harvest machinery and a distant settlement.","time":"11:42","group":"day4"},{"src":"assets/images/forever-screenshots/day-04/114606.jpg","title":"Sentinel Hill on the horizon","desc":"The road winds toward the stone tower overlooking Westfall.","time":"11:46","group":"day4"},{"src":"assets/images/forever-screenshots/day-04/115214.jpg","title":"The wagons of Westfall","desc":"Alliance banners, supply wagons and travellers at the roadside camp.","time":"11:52","group":"day4"},{"src":"assets/images/forever-screenshots/day-04/212829.jpg","time":"21:28","title":"Two mugs at the Lion's Pride","desc":"A reunion over a beer: Xuthar, Carro Steelcave and Broken Tooth at the Goldshire inn.","group":"day4","anchor":"xuthar-carro-goldshire-inn"},{"src":"assets/images/forever-screenshots/day-04/212945.jpg","time":"21:29","title":"An old friend on the road","desc":"Xuthar and Carro Steelcave with Broken Tooth outside the Lion's Pride Inn.","group":"day4","anchor":"xuthar-carro-goldshire-reunion"},{"src":"assets/images/forever-screenshots/day-04/213634.jpg","time":"21:36","title":"Walking through Stormwind","desc":"Xuthar and Carro enjoy a relaxed evening among the lanterns and traders of Stormwind.","group":"day4","anchor":"xuthar-carro-stormwind-walk"},{"src":"assets/images/forever-screenshots/day-04/220305.jpg","time":"22:03","title":"The last witness sleeps","desc":"After Westfall's hardships and a reunion with an old friend, Xuthar finally rests at The Gilded Rose.","group":"day4","anchor":"xuthar-gilded-rose-sleep"}];
  photos.unshift(...[{"time":"20:35:52","src":"assets/images/screenshots/WoWScrnShot_111726_203552.jpg","title":"Xuthar, Carro and Broken Tooth beside the Lakeshire cooking fire.","desc":"17 November 2026 · Original Full HD photograph from the expedition with Carro Steelcave and Broken Tooth.","anchor":"redridge-nov17-203552","group":"day17"},{"time":"20:40:49","src":"assets/images/screenshots/WoWScrnShot_111726_204049.jpg","title":"Incinerator Gar’im and his Shadowcasters at the cave entrance.","desc":"17 November 2026 · Original Full HD photograph from the expedition with Carro Steelcave and Broken Tooth.","anchor":"redridge-nov17-204049","group":"day17"},{"time":"20:45:15","src":"assets/images/screenshots/WoWScrnShot_111726_204515.jpg","title":"The orc encampment among Redridge’s trees and timber.","desc":"17 November 2026 · Original Full HD photograph from the expedition with Carro Steelcave and Broken Tooth.","anchor":"redridge-nov17-204515","group":"day17"},{"time":"20:47:58","src":"assets/images/screenshots/WoWScrnShot_111726_204758.jpg","title":"The companions at the ruined walls of Stonewatch.","desc":"17 November 2026 · Original Full HD photograph from the expedition with Carro Steelcave and Broken Tooth.","anchor":"redridge-nov17-204758","group":"day17"},{"time":"20:56:56","src":"assets/images/screenshots/WoWScrnShot_111726_205656.jpg","title":"The Old Lion Statue and the next stage of the arcane inquiry.","desc":"17 November 2026 · Original Full HD photograph from the expedition with Carro Steelcave and Broken Tooth.","anchor":"redridge-nov17-205656","group":"day17"},{"time":"20:57:10","src":"assets/images/screenshots/WoWScrnShot_111726_205710.jpg","title":"Carro and Broken Tooth beside the lion statue.","desc":"17 November 2026 · Original Full HD photograph from the expedition with Carro Steelcave and Broken Tooth.","anchor":"redridge-nov17-205710","group":"day17"},{"time":"20:58:39","src":"assets/images/screenshots/WoWScrnShot_111726_205839.jpg","title":"Inside Ilgalar: Morganth, his followers and summoned minions ahead.","desc":"17 November 2026 · Original Full HD photograph from the expedition with Carro Steelcave and Broken Tooth.","anchor":"redridge-nov17-205839","group":"day17"},{"time":"21:02:59","src":"assets/images/screenshots/WoWScrnShot_111726_210259.jpg","title":"The Blackrock encampment on the northern road.","desc":"17 November 2026 · Original Full HD photograph from the expedition with Carro Steelcave and Broken Tooth.","anchor":"redridge-nov17-210259","group":"day17"},{"time":"21:03:45","src":"assets/images/screenshots/WoWScrnShot_111726_210345.jpg","title":"The cave entrance beneath the red rock.","desc":"17 November 2026 · Original Full HD photograph from the expedition with Carro Steelcave and Broken Tooth.","anchor":"redridge-nov17-210345","group":"day17"},{"time":"21:05:24","src":"assets/images/screenshots/WoWScrnShot_111726_210524.jpg","title":"Xuthar, Carro and Broken Tooth inside the cavern.","desc":"17 November 2026 · Original Full HD photograph from the expedition with Carro Steelcave and Broken Tooth.","anchor":"redridge-nov17-210524","group":"day17"},{"time":"21:05:32","src":"assets/images/screenshots/WoWScrnShot_111726_210532.jpg","title":"The narrow passage above the cavern’s blue-green depths.","desc":"17 November 2026 · Original Full HD photograph from the expedition with Carro Steelcave and Broken Tooth.","anchor":"redridge-nov17-210532","group":"day17"},{"time":"21:10:32","src":"assets/images/screenshots/WoWScrnShot_111726_211032.jpg","title":"Corporal Keeshan found alive in the cave.","desc":"17 November 2026 · Original Full HD photograph from the expedition with Carro Steelcave and Broken Tooth.","anchor":"redridge-nov17-211032","group":"day17"},{"time":"21:10:42","src":"assets/images/screenshots/WoWScrnShot_111726_211042.jpg","title":"Keeshan speaks of his wounds and asks forgiveness for his slow pace.","desc":"17 November 2026 · Original Full HD photograph from the expedition with Carro Steelcave and Broken Tooth.","anchor":"redridge-nov17-211042","group":"day17"},{"time":"21:11:40","src":"assets/images/screenshots/WoWScrnShot_111726_211140.jpg","title":"Escorting Keeshan along the water inside the cavern.","desc":"17 November 2026 · Original Full HD photograph from the expedition with Carro Steelcave and Broken Tooth.","anchor":"redridge-nov17-211140","group":"day17"},{"time":"21:14:39","src":"assets/images/screenshots/WoWScrnShot_111726_211439.jpg","title":"The company beyond the cave mouth.","desc":"17 November 2026 · Original Full HD photograph from the expedition with Carro Steelcave and Broken Tooth.","anchor":"redridge-nov17-211439","group":"day17"},{"time":"21:17:00","src":"assets/images/screenshots/WoWScrnShot_111726_211700.jpg","title":"Protecting the wounded corporal on the open road.","desc":"17 November 2026 · Original Full HD photograph from the expedition with Carro Steelcave and Broken Tooth.","anchor":"redridge-nov17-211700","group":"day17"},{"time":"21:20:55","src":"assets/images/screenshots/WoWScrnShot_111726_212055.jpg","title":"The later hillside road, with Redridge wildlife ahead.","desc":"17 November 2026 · Original Full HD photograph from the expedition with Carro Steelcave and Broken Tooth.","anchor":"redridge-nov17-212055","group":"day17"},{"time":"21:23:51","src":"assets/images/screenshots/WoWScrnShot_111726_212351.jpg","title":"Xuthar and Carro overlooking Lakeshire after the expedition.","desc":"17 November 2026 · Original Full HD photograph from the expedition with Carro Steelcave and Broken Tooth.","anchor":"redridge-nov17-212351","group":"day17"},{"time":"21:24:01","src":"assets/images/screenshots/WoWScrnShot_111726_212401.jpg","title":"Xuthar, Carro and Broken Tooth together above the red-roofed building.","desc":"17 November 2026 · Original Full HD photograph from the expedition with Carro Steelcave and Broken Tooth.","anchor":"redridge-nov17-212401","group":"day17"}]);
  photos.unshift(...[{"time":"20:59:40","src":"assets/images/screenshots/WoWScrnShot_112026_205940.jpg","title":"The lake-road climb","desc":"20 November 2026 · Untouched original 1920×1080 screenshot. Xuthar climbs a narrow hill beside Lake Everstill before reaching Stonewatch.","anchor":"stonewatch-nov20-205940","group":"day20"},{"time":"20:59:43","src":"assets/images/screenshots/WoWScrnShot_112026_205943.jpg","title":"Above the silent waters","desc":"20 November 2026 · Untouched original 1920×1080 screenshot. The Redridge shoreline route below the fortress, photographed in Full HD.","anchor":"stonewatch-nov20-205943","group":"day20"},{"time":"21:00:04","src":"assets/images/screenshots/WoWScrnShot_112026_210004.jpg","title":"The keep above the path","desc":"20 November 2026 · Untouched original 1920×1080 screenshot. Blackrock soldiers watching the road beneath Stonewatch Keep.","anchor":"stonewatch-nov20-210004","group":"day20"},{"time":"21:03:24","src":"assets/images/screenshots/WoWScrnShot_112026_210324.jpg","title":"The bridge into Stonewatch","desc":"20 November 2026 · Untouched original 1920×1080 screenshot. Carro Steelcave, Hawk and Broken Tooth ahead on the timber bridge.","anchor":"stonewatch-nov20-210324","group":"day20"},{"time":"21:05:44","src":"assets/images/screenshots/WoWScrnShot_112026_210544.jpg","title":"Before the final confrontation","desc":"20 November 2026 · Untouched original 1920×1080 screenshot. Tharil'zun, Blackrock guards and a Shadowcaster inside the keep.","anchor":"stonewatch-nov20-210544","group":"day20"},{"time":"21:06:47","src":"assets/images/screenshots/WoWScrnShot_112026_210647.jpg","title":"The Blackrock defeated","desc":"20 November 2026 · Untouched original 1920×1080 screenshot. Xuthar and Carro Steelcave beside the fallen fighters and Blackrock banner.","anchor":"stonewatch-nov20-210647","group":"day20"},{"time":"21:09:50","src":"assets/images/screenshots/WoWScrnShot_112026_210950.jpg","title":"Celebration by the lake","desc":"20 November 2026 · Untouched original 1920×1080 screenshot. Friends gathered near a bright fire at Lakeshire after the victory.","anchor":"stonewatch-nov20-210950","group":"day20"}]);
  photos.unshift({time:"21:33:38",src:"assets/images/screenshots/WoWScrnShot_112126_213338.jpg",title:"Darkshire · Where the Lanterns Hold",desc:"21 November 2026 · The Duskwood adventure begins beneath Darkshire’s clock. Untouched original 1920×1080 game screenshot.",anchor:"duskwood-nov21-213338",group:"day21"});
  photos.unshift(...[{"time": "22:44:05", "src": "assets/images/screenshots/WoWScrnShot_112126_224405.jpg", "title": "The bridge under watch", "desc": "2026-11-21 · A torch-lit stone bridge carries the road into the dark forest. · Original 1920×1080 game screenshot.", "anchor": "duskwood-112126_224405", "group": "duskwood-roads", "dateLabel": "21 Nov"}, {"time": "22:44:34", "src": "assets/images/screenshots/WoWScrnShot_112126_224434.jpg", "title": "Beyond the first lamp", "desc": "2026-11-21 · Xuthar pauses on a wooded path with a torch beside the road. · Original 1920×1080 game screenshot.", "anchor": "duskwood-112126_224434", "group": "duskwood-roads", "dateLabel": "21 Nov"}, {"time": "22:46:14", "src": "assets/images/screenshots/WoWScrnShot_112126_224614.jpg", "title": "Watcher Backus on the road", "desc": "2026-11-21 · Xuthar meets Watcher Backus of the Night Watch on the lit cobblestones. · Original 1920×1080 game screenshot.", "anchor": "duskwood-112126_224614", "group": "duskwood-roads", "dateLabel": "21 Nov"}, {"time": "22:51:43", "src": "assets/images/screenshots/WoWScrnShot_112126_225143.jpg", "title": "The Lost Stalker in the mist", "desc": "2026-11-21 · The original game interface identifies a level-24 Lost Stalker; the tracker is an older state, not the latest quest count. · Original 1920×1080 game screenshot.", "anchor": "duskwood-112126_225143", "group": "duskwood-roads", "dateLabel": "21 Nov"}, {"time": "22:51:44", "src": "assets/images/screenshots/WoWScrnShot_112126_225144.jpg", "title": "A name beyond the tree", "desc": "2026-11-21 · A second original view of the Lost Stalker beyond the dark tree trunk. · Original 1920×1080 game screenshot.", "anchor": "duskwood-112126_225144", "group": "duskwood-roads", "dateLabel": "21 Nov"}, {"time": "10:19:56", "src": "assets/images/screenshots/WoWScrnShot_112226_101956.jpg", "title": "The arches of Raven Hill", "desc": "2026-11-22 · The morning route reaches the ruined cemetery arches, with a torch in the foreground. · Original 1920×1080 game screenshot.", "anchor": "duskwood-112226_101956", "group": "duskwood-roads", "dateLabel": "22 Nov"}, {"time": "10:20:04", "src": "assets/images/screenshots/WoWScrnShot_112226_102004.jpg", "title": "The road below the graves", "desc": "2026-11-22 · The cobbled road curves beneath a wooded slope and another lonely light. · Original 1920×1080 game screenshot.", "anchor": "duskwood-112226_102004", "group": "duskwood-roads", "dateLabel": "22 Nov"}, {"time": "10:45:58", "src": "assets/images/screenshots/WoWScrnShot_112226_104558.jpg", "title": "The hermit’s clearing", "desc": "2026-11-22 · A weathered hut and scattered grave markers appear among the trees. · Original 1920×1080 game screenshot.", "anchor": "duskwood-112226_104558", "group": "duskwood-roads", "dateLabel": "22 Nov"}, {"time": "10:46:06", "src": "assets/images/screenshots/WoWScrnShot_112226_104606.jpg", "title": "Between the markers", "desc": "2026-11-22 · Xuthar crosses the clearing near the hermit’s shack and burial ground. · Original 1920×1080 game screenshot.", "anchor": "duskwood-112226_104606", "group": "duskwood-roads", "dateLabel": "22 Nov"}, {"time": "10:46:24", "src": "assets/images/screenshots/WoWScrnShot_112226_104624.jpg", "title": "Abercrombie at his door", "desc": "2026-11-22 · The nameplate identifies Abercrombie, The Hermit, beside his shack and large metal-bound chest. · Original 1920×1080 game screenshot.", "anchor": "duskwood-112226_104624", "group": "duskwood-roads", "dateLabel": "22 Nov"}, {"time": "10:47:20", "src": "assets/images/screenshots/WoWScrnShot_112226_104720.jpg", "title": "The shade of the great trunk", "desc": "2026-11-22 · The path continues between broad trees after the clearing. · Original 1920×1080 game screenshot.", "anchor": "duskwood-112226_104720", "group": "duskwood-roads", "dateLabel": "22 Nov"}, {"time": "10:47:23", "src": "assets/images/screenshots/WoWScrnShot_112226_104723.jpg", "title": "A second look toward the village", "desc": "2026-11-22 · A quieter angle along the same wooded road, preserved as a separate original frame. · Original 1920×1080 game screenshot.", "anchor": "duskwood-112226_104723", "group": "duskwood-roads", "dateLabel": "22 Nov"}, {"time": "10:47:49", "src": "assets/images/screenshots/WoWScrnShot_112226_104749.jpg", "title": "The abandoned house on the hill", "desc": "2026-11-22 · Xuthar approaches a large deserted building amid the gravestones and grass. · Original 1920×1080 game screenshot.", "anchor": "duskwood-112226_104749", "group": "duskwood-roads", "dateLabel": "22 Nov"}, {"time": "10:48:35", "src": "assets/images/screenshots/WoWScrnShot_112226_104835.jpg", "title": "Sven and Lars at the western camp", "desc": "2026-11-22 · Sven Yorgen and Lars stand by the tent and campfire; another adventurer is visible nearby. · Original 1920×1080 game screenshot.", "anchor": "duskwood-112226_104835", "group": "duskwood-roads", "dateLabel": "22 Nov"}, {"time": "11:41:34", "src": "assets/images/screenshots/WoWScrnShot_112226_114134.jpg", "title": "The western village road", "desc": "2026-11-22 · The cobbled way passes abandoned houses in the blue daylight. · Original 1920×1080 game screenshot.", "anchor": "duskwood-112226_114134", "group": "duskwood-roads", "dateLabel": "22 Nov"}, {"time": "11:42:14", "src": "assets/images/screenshots/WoWScrnShot_112226_114214.jpg", "title": "The silent square of Raven Hill", "desc": "2026-11-22 · Ruined houses and the monument in the village square face the traveler. · Original 1920×1080 game screenshot.", "anchor": "duskwood-112226_114214", "group": "duskwood-roads", "dateLabel": "22 Nov"}, {"time": "12:06:01", "src": "assets/images/screenshots/WoWScrnShot_112226_120601.jpg", "title": "The turn beyond the old houses", "desc": "2026-11-22 · The last supplied image follows the road among Raven Hill’s abandoned buildings. · Original 1920×1080 game screenshot.", "anchor": "duskwood-112226_120601", "group": "duskwood-roads", "dateLabel": "22 Nov"}]);
  photos.unshift(...[
  {
    "time": "19:49:15",
    "title": "The flight north",
    "desc": "A gryphon crosses a snowy valley. A mast and bare slopes emerge through the low cloud.",
    "src": "assets/images/screenshots/WoWScrnShot_112826_194915.jpg",
    "anchor": "gnomeregan-194915",
    "group": "gnomeregan",
    "dateLabel": "28 Nov"
  },
  {
    "time": "20:56:34",
    "title": "Beyond Ironforge’s gate",
    "desc": "A stone ramp descends between carved pillars and Ironforge guards, with snow visible beyond the threshold.",
    "src": "assets/images/screenshots/WoWScrnShot_112826_205634.jpg",
    "anchor": "gnomeregan-205634",
    "group": "gnomeregan",
    "dateLabel": "28 Nov"
  },
  {
    "time": "21:07:06",
    "title": "An island of firelight",
    "desc": "Travellers have gathered beside a tent. Firelight colours the canvas and the snow nearest the camp.",
    "src": "assets/images/screenshots/WoWScrnShot_112826_210706.jpg",
    "anchor": "gnomeregan-210706",
    "group": "gnomeregan",
    "dateLabel": "28 Nov"
  },
  {
    "time": "21:07:52",
    "title": "The westward road",
    "desc": "A narrow stretch of road leads between dark firs to a patch of warm light.",
    "src": "assets/images/screenshots/WoWScrnShot_112826_210752.jpg",
    "anchor": "gnomeregan-210752",
    "group": "gnomeregan",
    "dateLabel": "28 Nov"
  },
  {
    "time": "21:08:31",
    "title": "Tracks in the snowfall",
    "desc": "Snow blows over the road as Xuthar follows the cobbles between the mountains.",
    "src": "assets/images/screenshots/WoWScrnShot_112826_210831.jpg",
    "anchor": "gnomeregan-210831",
    "group": "gnomeregan",
    "dateLabel": "28 Nov"
  },
  {
    "time": "21:11:10",
    "title": "A meeting at the gates",
    "desc": "Carro Steelcave and Broken Tooth wait with other travellers on the snow outside Gnomeregan.",
    "src": "assets/images/screenshots/WoWScrnShot_112826_211110.jpg",
    "anchor": "gnomeregan-211110",
    "group": "gnomeregan",
    "dateLabel": "28 Nov"
  },
  {
    "time": "21:11:54",
    "title": "Hands on the brass rail",
    "desc": "Beside Xuthar and Carro, Broken Tooth stands on the iron lift inside a bright brass rail.",
    "src": "assets/images/screenshots/WoWScrnShot_112826_211154.jpg",
    "anchor": "gnomeregan-211154",
    "group": "gnomeregan",
    "dateLabel": "28 Nov"
  },
  {
    "time": "21:12:33",
    "title": "Lamps below the mountain",
    "desc": "A work lamp picks out the edge of a gantry as the travellers enter the industrial passages.",
    "src": "assets/images/screenshots/WoWScrnShot_112826_211233.jpg",
    "anchor": "gnomeregan-211233",
    "group": "gnomeregan",
    "dateLabel": "28 Nov"
  },
  {
    "time": "21:13:08",
    "title": "The long service corridor",
    "desc": "Through a riveted opening, Carro and Broken Tooth move ahead along the passage.",
    "src": "assets/images/screenshots/WoWScrnShot_112826_211308.jpg",
    "anchor": "gnomeregan-211308",
    "group": "gnomeregan",
    "dateLabel": "28 Nov"
  },
  {
    "time": "21:13:19",
    "title": "The blue threshold",
    "desc": "Two travellers stand in front of the swirling blue instance portal set into the metal corridor.",
    "src": "assets/images/screenshots/WoWScrnShot_112826_211319.jpg",
    "anchor": "gnomeregan-211319",
    "group": "gnomeregan",
    "dateLabel": "28 Nov"
  },
  {
    "time": "21:15:27",
    "title": "Green on the iron floor",
    "desc": "Xuthar follows Carro past a bright green spillage on the route inside.",
    "src": "assets/images/screenshots/WoWScrnShot_112826_211527.jpg",
    "anchor": "gnomeregan-211527",
    "group": "gnomeregan",
    "dateLabel": "28 Nov"
  },
  {
    "time": "21:16:12",
    "title": "Steps into the blast chamber",
    "desc": "A short flight of metal stairs rises towards the rough rock where the tunnels open.",
    "src": "assets/images/screenshots/WoWScrnShot_112826_211612.jpg",
    "anchor": "gnomeregan-211612",
    "group": "gnomeregan",
    "dateLabel": "28 Nov"
  },
  {
    "time": "21:20:58",
    "title": "Grubbis and Chomper fall",
    "desc": "The names of Grubbis and Chomper hang over their fallen forms among the troggs. Broken Tooth stands to the right.",
    "src": "assets/images/screenshots/WoWScrnShot_112826_212058.jpg",
    "anchor": "gnomeregan-212058",
    "group": "gnomeregan",
    "dateLabel": "28 Nov"
  },
  {
    "time": "21:23:46",
    "title": "A machine with a yellow marker",
    "desc": "In the furnished room, Xuthar faces a cylindrical machine beside a round table and stools.",
    "src": "assets/images/screenshots/WoWScrnShot_112826_212346.jpg",
    "anchor": "gnomeregan-212346",
    "group": "gnomeregan",
    "dateLabel": "28 Nov"
  },
  {
    "time": "21:26:58",
    "title": "Through the broken doorway",
    "desc": "An open iron frame gives a view of the vast green-lit chamber and the party ahead.",
    "src": "assets/images/screenshots/WoWScrnShot_112826_212658.jpg",
    "anchor": "gnomeregan-212658",
    "group": "gnomeregan",
    "dateLabel": "28 Nov"
  },
  {
    "time": "21:29:06",
    "title": "Viscous Fallout rises",
    "desc": "A bright green elemental towers above the party. Its red nameplate identifies Viscous Fallout.",
    "src": "assets/images/screenshots/WoWScrnShot_112826_212906.jpg",
    "anchor": "gnomeregan-212906",
    "group": "gnomeregan",
    "dateLabel": "28 Nov"
  },
  {
    "time": "21:29:29",
    "title": "The lower floor after the fight",
    "desc": "Viscous Fallout’s name has turned grey. On the far side of the broken machinery, green vapour hangs over the companions.",
    "src": "assets/images/screenshots/WoWScrnShot_112826_212929.jpg",
    "anchor": "gnomeregan-212929",
    "group": "gnomeregan",
    "dateLabel": "28 Nov"
  },
  {
    "time": "21:32:34",
    "title": "Looking into the Hall of Gears",
    "desc": "Xuthar stands on a high rim above a green shaft crossed by pipes and girders.",
    "src": "assets/images/screenshots/WoWScrnShot_112826_213234.jpg",
    "anchor": "gnomeregan-213234",
    "group": "gnomeregan",
    "dateLabel": "28 Nov"
  },
  {
    "time": "21:33:17",
    "title": "Kernobee in the Dormitory",
    "desc": "The wounded gnome lies at Xuthar’s feet. A yellow exclamation mark shines above his name.",
    "src": "assets/images/screenshots/WoWScrnShot_112826_213317.jpg",
    "anchor": "gnomeregan-213317",
    "group": "gnomeregan",
    "dateLabel": "28 Nov"
  },
  {
    "time": "21:34:31",
    "title": "Kernobee calls for a way out",
    "desc": "Kernobee is upright by the wall. His speech bubble asks to be taken out as the party gathers near him.",
    "src": "assets/images/screenshots/WoWScrnShot_112826_213431.jpg",
    "anchor": "gnomeregan-213431",
    "group": "gnomeregan",
    "dateLabel": "28 Nov"
  },
  {
    "time": "21:41:48",
    "title": "Movement beyond the doorway",
    "desc": "A gold-lit threshold frames a group of mechanical enemies across the floor.",
    "src": "assets/images/screenshots/WoWScrnShot_112826_214148.jpg",
    "anchor": "gnomeregan-214148",
    "group": "gnomeregan",
    "dateLabel": "28 Nov"
  },
  {
    "time": "21:46:05",
    "title": "Electrocutioner 6000 on the platform",
    "desc": "A narrow metal bridge leads to Electrocutioner 6000, whose red nameplate hangs over the raised platform.",
    "src": "assets/images/screenshots/WoWScrnShot_112826_214605.jpg",
    "anchor": "gnomeregan-214605",
    "group": "gnomeregan",
    "dateLabel": "28 Nov"
  },
  {
    "time": "21:50:59",
    "title": "Under the yellow pipes",
    "desc": "Xuthar follows the long corridor beneath yellow pipework, with a lit bend in the distance.",
    "src": "assets/images/screenshots/WoWScrnShot_112826_215059.jpg",
    "anchor": "gnomeregan-215059",
    "group": "gnomeregan",
    "dateLabel": "28 Nov"
  },
  {
    "time": "21:53:14",
    "title": "The Pummeler beyond the rail",
    "desc": "Xuthar looks out over an industrial drop. Crowd Pummeler’s nameplate is visible beyond the ledge.",
    "src": "assets/images/screenshots/WoWScrnShot_112826_215314.jpg",
    "anchor": "gnomeregan-215314",
    "group": "gnomeregan",
    "dateLabel": "28 Nov"
  },
  {
    "time": "21:54:08",
    "title": "Nine-Sixty falls silent",
    "desc": "Crowd Pummeler 9-60 lies motionless beneath the overhead pipes with its grey name visible beyond Xuthar.",
    "src": "assets/images/screenshots/WoWScrnShot_112826_215408.jpg",
    "anchor": "gnomeregan-215408",
    "group": "gnomeregan",
    "dateLabel": "28 Nov"
  },
  {
    "time": "22:04:56",
    "title": "Thermaplugg holds the court",
    "desc": "Xuthar, Carro and Broken Tooth face Mekgineer Thermaplugg on the many-sided dais inside Tinkers’ Court.",
    "src": "assets/images/screenshots/WoWScrnShot_112826_220456.jpg",
    "anchor": "gnomeregan-220456",
    "group": "gnomeregan",
    "dateLabel": "28 Nov"
  },
  {
    "time": "22:06:05",
    "title": "The last bell of Gnomeregan",
    "desc": "Xuthar stands beside the fallen Thermaplugg. Carro Steelcave and Broken Tooth remain at the right beneath the great metal faces.",
    "src": "assets/images/screenshots/WoWScrnShot_112826_220605.jpg",
    "anchor": "gnomeregan-220605",
    "group": "gnomeregan",
    "dateLabel": "28 Nov"
  },
  {
    "time": "22:25:04",
    "title": "Portrait beside the flying machine",
    "desc": "Xuthar and Carro stand side by side beside a toothed, propeller-driven aircraft, with Broken Tooth at the edge of the frame.",
    "src": "assets/images/screenshots/WoWScrnShot_112826_222504.jpg",
    "anchor": "gnomeregan-222504",
    "group": "gnomeregan",
    "dateLabel": "28 Nov"
  },
  {
    "time": "22:44:05",
    "title": "Open sky again",
    "desc": "Xuthar, Carro and Broken Tooth share a wet road with green hills open around them.",
    "src": "assets/images/screenshots/WoWScrnShot_112826_224405.jpg",
    "anchor": "gnomeregan-224405",
    "group": "gnomeregan",
    "dateLabel": "28 Nov"
  },
  {
    "time": "22:47:03",
    "title": "One fire before the inn",
    "desc": "The friends stand by a bright outdoor fire among other travellers as rain falls on the camp.",
    "src": "assets/images/screenshots/WoWScrnShot_112826_224703.jpg",
    "anchor": "gnomeregan-224703",
    "group": "gnomeregan",
    "dateLabel": "28 Nov"
  }
]);
  photos.unshift({"time": "16:44:50", "title": "Outside the Mistmantle cottage", "src": "assets/images/screenshots/WoWScrnShot_112926_164450.webp", "desc": "A bare tree shades the cottage in Duskwood. Hangrod Hunter and Bearminator stand near the fence. A figure by the doorway says “ty”.", "anchor": "stalvan-164450", "group": "stalvan", "dateLabel": "29 Nov"});
  photos.unshift(...[
    {"time": "20:28:09", "title": "The last plank before the sea", "desc": "A torch burns above the quay. Xuthar and Carro stand beside two barrels, looking out over a harbour grey with mist.", "src": "assets/images/screenshots/WoWScrnShot_113026_202809.jpg", "anchor": "wailing-caverns-202809", "group": "wailing-caverns", "dateLabel": "30 Nov", "part": {"id": "wc-the-approach", "title": "The harbour and the oasis"}},
    {"time": "21:28:14", "title": "Company on the Barrens road", "desc": "A long-legged plainstrider has the grass to itself until Xuthar, Carro and Broken Tooth come up beside it.", "src": "assets/images/screenshots/WoWScrnShot_113026_212814.jpg", "anchor": "wailing-caverns-212814", "group": "wailing-caverns", "dateLabel": "30 Nov"},
    {"time": "21:31:38", "title": "The green mark", "desc": "A curved rune shines on a dark stone. Carro and Broken Tooth wait at its foot while Xuthar comes up the slope.", "src": "assets/images/screenshots/WoWScrnShot_113026_213138.jpg", "anchor": "wailing-caverns-213138", "group": "wailing-caverns", "dateLabel": "30 Nov"},
    {"time": "21:32:21", "title": "The mouth in the hillside", "desc": "Two torches light the pale rock below the cavern mouth. The friends pause together among ferns and roots.", "src": "assets/images/screenshots/WoWScrnShot_113026_213221.jpg", "anchor": "wailing-caverns-213221", "group": "wailing-caverns", "dateLabel": "30 Nov"},
    {"time": "21:34:37", "title": "A patch of moving blue", "desc": "Farther down the green passage, an Evolving Ectoplasm catches the light. Xuthar looks along the tunnel towards his companions.", "src": "assets/images/screenshots/WoWScrnShot_113026_213437.jpg", "anchor": "wailing-caverns-213437", "group": "wailing-caverns", "dateLabel": "30 Nov", "part": {"id": "wc-western-passages", "title": "Anacondra and the western passages"}},
    {"time": "21:36:28", "title": "Anacondra and the clutches", "desc": "Lady Anacondra lies at Xuthar’s feet. Nests of purple eggs crowd her torchlit shelf above the water.", "src": "assets/images/screenshots/WoWScrnShot_113026_213628.jpg", "anchor": "wailing-caverns-213628", "group": "wailing-caverns", "dateLabel": "30 Nov"},
    {"time": "21:36:33", "title": "A bridge with no parapet", "desc": "Five seconds later the view turns across the natural bridge. Torches trace a narrow path among ledges on either side.", "src": "assets/images/screenshots/WoWScrnShot_113026_213633.jpg", "anchor": "wailing-caverns-213633", "group": "wailing-caverns", "dateLabel": "30 Nov"},
    {"time": "21:37:56", "title": "Between the stone teeth", "desc": "Columns of dark stone break up the party’s silhouettes. A Deviate Viper lies on the floor of the passage.", "src": "assets/images/screenshots/WoWScrnShot_113026_213756.jpg", "anchor": "wailing-caverns-213756", "group": "wailing-caverns", "dateLabel": "30 Nov"},
    {"time": "21:42:06", "title": "Cobrahn’s circle", "desc": "Lord Cobrahn and a striped python lie among the upright torches. Xuthar stands just inside the ring.", "src": "assets/images/screenshots/WoWScrnShot_113026_214206.jpg", "anchor": "wailing-caverns-214206", "group": "wailing-caverns", "dateLabel": "30 Nov"},
    {"time": "21:42:53", "title": "The shell of Kresh", "desc": "Pale ridges rise from Kresh’s blue shell. Xuthar has come close enough to stand in its shadow.", "src": "assets/images/screenshots/WoWScrnShot_113026_214253.jpg", "anchor": "wailing-caverns-214253", "group": "wailing-caverns", "dateLabel": "30 Nov", "part": {"id": "wc-eastern-coils", "title": "Kresh and the eastern coils"}},
    {"time": "21:45:23", "title": "A bend in the eastern tunnels", "desc": "The path curves past mushrooms and a small flame. Carro’s party is already at the far end of the green passage.", "src": "assets/images/screenshots/WoWScrnShot_113026_214523.jpg", "anchor": "wailing-caverns-214523", "group": "wailing-caverns", "dateLabel": "30 Nov"},
    {"time": "21:48:57", "title": "Pythas in the torchlight", "desc": "Xuthar stands beside the fallen Lord Pythas. Across the circle, Carro Steelcave and Broken Tooth are picked out in amber light.", "src": "assets/images/screenshots/WoWScrnShot_113026_214857.jpg", "anchor": "wailing-caverns-214857", "group": "wailing-caverns", "dateLabel": "30 Nov"},
    {"time": "21:52:08", "title": "Skum’s blue spines", "desc": "Skum’s thick plates and turquoise spines fill the chamber. Beside the thunder lizard, the priest looks very small.", "src": "assets/images/screenshots/WoWScrnShot_113026_215208.jpg", "anchor": "wailing-caverns-215208", "group": "wailing-caverns", "dateLabel": "30 Nov"},
    {"time": "21:56:00", "title": "The fourth Fanglord", "desc": "Xuthar stands by Lord Serpentis inside a ring of flames. A blue serpent lies curled on the stone.", "src": "assets/images/screenshots/WoWScrnShot_113026_215600.jpg", "anchor": "wailing-caverns-215600", "group": "wailing-caverns", "dateLabel": "30 Nov"},
    {"time": "21:56:12", "title": "Verdan the Everliving", "desc": "Dark limbs and red-veined roots lie across the floor. Verdan’s enormous body almost hides the two travellers.", "src": "assets/images/screenshots/WoWScrnShot_113026_215612.jpg", "anchor": "wailing-caverns-215612", "group": "wailing-caverns", "dateLabel": "30 Nov"},
    {"time": "22:01:47", "title": "The Disciple on the ledge", "desc": "A Deviate Ravager lies at Xuthar’s heels as he faces the Disciple of Naralex. Beyond them the ledge drops into darkness.", "src": "assets/images/screenshots/WoWScrnShot_113026_220147.jpg", "anchor": "wailing-caverns-220147", "group": "wailing-caverns", "dateLabel": "30 Nov", "part": {"id": "wc-dreamers-rock", "title": "The ritual at Dreamer’s Rock"}},
    {"time": "22:03:16", "title": "The way to Dreamer’s Rock", "desc": "Under hanging roots, the party fans out across the cavern floor. Warm lights gather around the rock ahead.", "src": "assets/images/screenshots/WoWScrnShot_113026_220316.jpg", "anchor": "wailing-caverns-220316", "group": "wailing-caverns", "dateLabel": "30 Nov"},
    {"time": "22:03:56", "title": "Hold the circle", "desc": "Green light winds around the Disciple as moccasins reach the platform. Broken Tooth and Carro hold the near side.", "src": "assets/images/screenshots/WoWScrnShot_113026_220356.jpg", "anchor": "wailing-caverns-220356", "group": "wailing-caverns", "dateLabel": "30 Nov"},
    {"time": "22:05:20", "title": "Mutanus comes to shore", "desc": "Xuthar, Carro and Broken Tooth face the pale, red-finned Mutanus across the water. The Disciple’s green spell is still alight.", "src": "assets/images/screenshots/WoWScrnShot_113026_220520.jpg", "anchor": "wailing-caverns-220520", "group": "wailing-caverns", "dateLabel": "30 Nov"},
    {"time": "22:06:07", "title": "At the water’s edge", "desc": "The great murloc is down at the lip of the platform. The friends stand between the fallen shapes and the line of torches.", "src": "assets/images/screenshots/WoWScrnShot_113026_220607.jpg", "anchor": "wailing-caverns-220607", "group": "wailing-caverns", "dateLabel": "30 Nov"},
    {"time": "22:06:10", "title": "The name above the water", "desc": "Three seconds later the pale flank and red fins are clear under Mutanus’s name. Carro and Broken Tooth are still beside Xuthar.", "src": "assets/images/screenshots/WoWScrnShot_113026_220610.jpg", "anchor": "wailing-caverns-220610", "group": "wailing-caverns", "dateLabel": "30 Nov"}
  ]);
  const groups = [
    {id:"xuthar-day-one-photos",label:"DAY ONE · 5 NOVEMBER 2026",heading:"From Northshire to Stormwind and Home",kind:"day1",note:"Twenty-four original Full HD screenshots"},
    {id:"xuthar-day-two-photos",label:"DAY TWO · 6 NOVEMBER 2026",heading:"Crystal Lake, the River & the Woods",kind:"day2",note:"Seven original Full HD screenshots"},
    {id:"xuthar-day-three-photos",label:"DAY THREE · 7 NOVEMBER 2026",heading:"Westfall, Eastvale and the Tower of Azora",kind:"day3",note:"Eight original Full HD screenshots"},
    {id:"xuthar-day-four-photos",label:"DAY FOUR · 8 NOVEMBER 2026",heading:"Westfall, Carro and the Night in Stormwind",kind:"day4",note:"Eight original Full HD screenshots"}
  ];
  groups.unshift({id:"redridge-triumph-photos",label:"17 NOVEMBER 2026 · HONOUR TO THE HEROES",heading:"The Night Redridge Answered",kind:"day17",note:"Nineteen original Full HD photographs · 20:35:52–21:24:01"});
  groups.unshift({id:"stonewatch-triumph-photos",label:"20 NOVEMBER 2026 · STONEWATCH VICTORY",heading:"The Blackrock Fall · The Fire by the Lake",kind:"day20",note:"Seven original 1920×1080 photos · 20:59:40–21:09:50 · Xuthar and Carro Steelcave"});
  groups.unshift({id:"duskwood-arrival-photos",label:"21 NOVEMBER 2026 · DUSKWOOD BEGINS",heading:"Darkshire · Where the Lanterns Hold",kind:"day21",note:"Original 1920×1080 screenshot · 21:33:38 · The new adventure begins"});
  groups.unshift({id:"duskwood-roads-photos",label:"21–22 NOVEMBER 2026 · LEVEL 25",heading:"The Roads Beyond Darkshire",kind:"duskwood-roads",note:"Seventeen original 1920×1080 photographs · Late 21 November and morning 22 November"});
  groups.unshift({id:"gnomeregan-photos",label:"28 November 2026 · Dungeon victory",heading:"Gnomeregan · The last bell",kind:"gnomeregan",note:"Thirty original 1920 × 1080 photographs · 19:49:15–22:47:03 · Xuthar, Carro Steelcave and Broken Tooth"});
  groups.unshift({id:"stalvan-photos",label:"29 November 2026 · Duskwood",heading:"The Legend of Stalvan",kind:"stalvan",note:"An original 1920 × 1080 photograph outside the Mistmantle cottage"});
  groups.unshift({id:"wailing-caverns-photos",label:"30 November 2026 · The Barrens",heading:"Wailing Caverns · Two knocks for home",kind:"wailing-caverns",note:"21 original Full HD photographs · 20:28:09–22:06:10"});
  const main = document.querySelector("#main");
  if(!main)return;
  main.className="xg-main";
  main.replaceChildren();
  const make=(tag,className,text)=>{
    const el=document.createElement(tag);
    if(className)el.className=className;
    if(text!==undefined)el.textContent=text;
    return el;
  };
  const wrap=make("div","wrap xg-wrap");
  const header=make("header","xg-heading");
  header.append(
    make("p","xg-eyebrow","CHRONICLES OF AZEROTH · XUTHAR MORVAYNE"),
    make("h1","","The Photographic Chronicle"),
    make("p","xg-intro","From the Northshire road to Dreamer’s Rock, these are Xuthar’s photographs as he took them. Choose a collection or open a frame at its original resolution.")
  );
  const stats=make("div","xg-summary");
  for(const [number,label] of [[photos.length,"Gameplay photographs"],[groups.length,"Travel collections"]]){
    const stat=make("span","");
    stat.append(make("b","",String(number)),document.createTextNode(label));
    stats.append(stat);
  }
  header.append(stats);
  const nav=make("nav","xg-tabs");
  nav.setAttribute("aria-label","Photo collections");
  for(const [anchor,label] of [
    ["#wailing-caverns-photos","Wailing Caverns · 30 Nov"],
    ["#stalvan-photos","Stalvan · 29 Nov"],
    ["#gnomeregan-photos","Gnomeregan · 28 Nov"],
    ["#duskwood-roads-photos","Duskwood Roads · 21–22 Nov"],
    ["#duskwood-arrival-photos","Duskwood Begins · 21 Nov"],
    ["#stonewatch-triumph-photos","Stonewatch Triumph · 20 Nov"],
    ["#redridge-triumph-photos","Redridge Triumph · 17 Nov"],
    ["#xuthar-day-one-photos","Day One · 5 Nov"],
    ["#xuthar-day-two-photos","Day Two · 6 Nov"],
    ["#xuthar-day-three-photos","Day Three · 7 Nov"],
    ["#xuthar-day-four-photos","Day Four · 8 Nov"]
  ]){
    const link=make("a","",label);link.href=anchor;nav.append(link);
  }
  wrap.append(header,nav);
  for(const group of groups){
    const section=make("section","xg-section");section.id=group.id;
    const sectionHead=make("div","xg-section-head");
    const titles=make("div","");
    titles.append(make("span","xg-eyebrow",group.label),make("h2","",group.heading));
    sectionHead.append(titles,make("p","",group.note));
    section.append(sectionHead);
    const collection = photos.filter(photo => photo.group === group.kind);
    const parts = collection.filter(photo => photo.part).map(photo => photo.part);
    let grid;
    if (parts.length) {
      const index = make("nav", "xg-album-index");
      index.setAttribute("aria-label", group.heading + " album sections");
      for (const part of parts) {
        const link = make("a", "", part.title);
        link.href = "#" + part.id;
        index.append(link);
      }
      section.append(index);
    } else {
      grid = make("div", "xg-photo-grid");
      section.append(grid);
    }
    for (const [i,p] of collection.entries()) {
      if (p.part) {
        const part = make("section", "xg-album-part");
        part.id = p.part.id;
        const heading = make("h3", "xg-part-title", p.part.title);
        grid = make("div", "xg-photo-grid");
        part.append(heading, grid);
        section.append(part);
      }
      const card=make("figure","xg-photo-card");
      if(p.anchor)card.id=p.anchor;
      const anchor=make("a","xg-photo-view");
      anchor.href=p.src;
      anchor.target="_blank";anchor.rel="noopener noreferrer";
      anchor.setAttribute("aria-label","View original photograph: "+p.title);
      const frame=make("span","xg-photo-frame");
      const img=make("img","xg-photo-img");
      img.src=p.src;img.alt=p.title+". "+p.desc;
      img.loading="lazy";img.decoding="async";
      img.width=1920;img.height=1080;
      img.addEventListener("error",()=>{
        frame.classList.add("xg-photo-error");
        img.remove();
        frame.append(make("span","xg-photo-error-message","Preview unavailable · open original file"));
      });
      frame.append(img);anchor.append(frame);
      const caption=make("figcaption","xg-photo-details");
      const label={day21:"21 Nov",day20:"20 Nov",day17:"17 Nov",day1:"5 Nov",day2:"6 Nov",day3:"7 Nov",day4:"8 Nov"};
      const meta=(p.dateLabel||label[group.kind]||"Azeroth")+" · "+p.time;
      caption.append(
        make("span","xg-photo-meta",String(i+1).padStart(2,"0")+" · "+meta),
        make(parts.length ? "h4" : "h3","",p.title),
        make("p","",p.desc)
      );
      const actions=make("div","xg-photo-actions");
      const full=make("a","xg-original-link","View full size");
      full.href=p.src;full.target="_blank";full.rel="noopener noreferrer";
      const save=make("a","xg-save-link","Save original");
      save.href=p.src;save.download=p.src.split("/").pop();
      actions.append(full,save);caption.append(actions);
      card.append(anchor,caption);grid.append(card);
    }
    wrap.append(section);
    if (group.kind === "gnomeregan") {
      const previous = make("div", "xg-expedition-archive");
      previous.id = "previous-expedition-albums";
      wrap.append(previous);
    }
  }
  // Legacy deep links continue to reach Day One, with no legacy photo atlas.
  const historic=wrap.querySelector("#xuthar-day-one-photos");
  for(const oldId of ["forever-first-night-gallery","goldshire-travel-gallery","lions-pride-inn-gallery"]){
    const marker=make("span","xg-legacy-anchor");marker.id=oldId;historic.prepend(marker);
  }
  wrap.append(make("p","xg-provenance",
    "Only original in-world gameplay photographs are published here. Quest trackers and journal screenshots are kept for writing the novel, not displayed in the gallery. Photographs retain their original proportions and are available at full size."
  ));
  main.append(wrap);
  const hash=location.hash.slice(1);
  if(hash){
    const target=document.getElementById(hash);
    if(target)requestAnimationFrame(()=>target.scrollIntoView({block:"start"}));
  }
})();
