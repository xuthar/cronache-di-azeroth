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
  photos.unshift(...[
    {"time": "19:57:27", "title": "Two errands marked complete", "desc": "Over the water, Questie marks Sven’s Camp and Business in Auberdine complete. Eight-Legged Menaces still shows five spiders out of fifteen.", "src": "assets/images/screenshots/WoWScrnShot_120326_195727.jpg", "anchor": "shadowfang-keep-195727", "group": "shadowfang-keep", "dateLabel": "3 December 2026", "part": {"id": "shadowfang-keep-northbound", "title": "The crossing and the road"}},
    {"time": "19:57:30", "title": "A lone rock at dusk", "desc": "Without the tracker, the whole sky opens around the gryphon and a single rock breaks the violet sea.", "src": "assets/images/screenshots/WoWScrnShot_120326_195730.jpg", "anchor": "shadowfang-keep-195730", "group": "shadowfang-keep", "dateLabel": "3 December 2026"},
    {"time": "20:00:22", "title": "The dry mile", "desc": "Carro and Broken Tooth take the cobbled road past fields, torch posts and the last trees in leaf.", "src": "assets/images/screenshots/WoWScrnShot_120326_200022.jpg", "anchor": "shadowfang-keep-200022", "group": "shadowfang-keep", "dateLabel": "3 December 2026"},
    {"time": "20:01:59", "title": "Rain in the pines", "desc": "Rain cuts across the fences. Ahead of Xuthar, hunter and cat have almost vanished into the blue of Silverpine.", "src": "assets/images/screenshots/WoWScrnShot_120326_200159.jpg", "anchor": "shadowfang-keep-200159", "group": "shadowfang-keep", "dateLabel": "3 December 2026"},
    {"time": "20:04:22", "title": "On the drawbridge", "desc": "Carro Steelcave and Broken Tooth pause in front of the turning blue portal at Shadowfang Keep.", "src": "assets/images/screenshots/WoWScrnShot_120326_200422.jpg", "anchor": "shadowfang-keep-200422", "group": "shadowfang-keep", "dateLabel": "3 December 2026", "part": {"id": "shadowfang-keep-prison", "title": "The drawbridge and the cells"}},
    {"time": "20:04:52", "title": "Red on the landing", "desc": "Xuthar follows the pull down from the entrance. A red glow spreads across a floor strewn with bones.", "src": "assets/images/screenshots/WoWScrnShot_120326_200452.jpg", "anchor": "shadowfang-keep-200452", "group": "shadowfang-keep", "dateLabel": "3 December 2026"},
    {"time": "20:05:11", "title": "Four on the stairs", "desc": "Priest, hunter, cat and hawk converge on a wooden landing above the cells.", "src": "assets/images/screenshots/WoWScrnShot_120326_200511.jpg", "anchor": "shadowfang-keep-200511", "group": "shadowfang-keep", "dateLabel": "3 December 2026"},
    {"time": "20:05:50", "title": "Rethilgore’s keys", "desc": "The Cell Keeper and the Bleak Worgs lie still by the barred doors.", "src": "assets/images/screenshots/WoWScrnShot_120326_200550.jpg", "anchor": "shadowfang-keep-200550", "group": "shadowfang-keep", "dateLabel": "3 December 2026"},
    {"time": "20:06:10", "title": "The prisoner in purple", "desc": "Xuthar faces Sorcerer Ashcrombe by a bed of straw. The Alliance route leads through his courtyard door.", "src": "assets/images/screenshots/WoWScrnShot_120326_200610.jpg", "anchor": "shadowfang-keep-200610", "group": "shadowfang-keep", "dateLabel": "3 December 2026"},
    {"time": "20:07:01", "title": "The well", "desc": "From the stairs, the priest can see the worgs gathering around the old courtyard well.", "src": "assets/images/screenshots/WoWScrnShot_120326_200701.jpg", "anchor": "shadowfang-keep-200701", "group": "shadowfang-keep", "dateLabel": "3 December 2026"},
    {"time": "20:09:27", "title": "Supper in the Keep", "desc": "The route through the kitchens passes two great hearths, barrels and tables still heavy with food.", "src": "assets/images/screenshots/WoWScrnShot_120326_200927.jpg", "anchor": "shadowfang-keep-200927", "group": "shadowfang-keep", "dateLabel": "3 December 2026", "part": {"id": "shadowfang-keep-household", "title": "The table and the chapel"}},
    {"time": "20:09:56", "title": "Silverlaine at table", "desc": "At the far end of the long board, Haunted Servitors flank Baron Silverlaine.", "src": "assets/images/screenshots/WoWScrnShot_120326_200956.jpg", "anchor": "shadowfang-keep-200956", "group": "shadowfang-keep", "dateLabel": "3 December 2026"},
    {"time": "20:10:52", "title": "Up from the hall", "desc": "A view back between the two flights of stairs shows the table and the remnants of the household below.", "src": "assets/images/screenshots/WoWScrnShot_120326_201052.jpg", "anchor": "shadowfang-keep-201052", "group": "shadowfang-keep", "dateLabel": "3 December 2026"},
    {"time": "20:12:13", "title": "Springvale’s chapel", "desc": "Red light crosses the broken benches. Commander Springvale waits between two tall windows with his guards.", "src": "assets/images/screenshots/WoWScrnShot_120326_201213.jpg", "anchor": "shadowfang-keep-201213", "group": "shadowfang-keep", "dateLabel": "3 December 2026"},
    {"time": "20:13:09", "title": "After the prayer", "desc": "The light in the glass stays bright above the fallen commander and the empty steps of the chapel.", "src": "assets/images/screenshots/WoWScrnShot_120326_201309.jpg", "anchor": "shadowfang-keep-201309", "group": "shadowfang-keep", "dateLabel": "3 December 2026"},
    {"time": "20:13:50", "title": "Air above Pyrewood", "desc": "After the close halls, the party steps out onto a high wooden walk above the firs.", "src": "assets/images/screenshots/WoWScrnShot_120326_201350.jpg", "anchor": "shadowfang-keep-201350", "group": "shadowfang-keep", "dateLabel": "3 December 2026", "part": {"id": "shadowfang-keep-battlements", "title": "The high walk and the loft"}},
    {"time": "20:13:55", "title": "The high walk", "desc": "Seen along the wet timbers of the bridge, Carro and Broken Tooth lead Xuthar towards the next tower.", "src": "assets/images/screenshots/WoWScrnShot_120326_201355.jpg", "anchor": "shadowfang-keep-201355", "group": "shadowfang-keep", "dateLabel": "3 December 2026"},
    {"time": "20:14:02", "title": "The view from the rail", "desc": "A turn at the top reveals the roofs of Shadowfang and the forest far below.", "src": "assets/images/screenshots/WoWScrnShot_120326_201402.jpg", "anchor": "shadowfang-keep-201402", "group": "shadowfang-keep", "dateLabel": "3 December 2026"},
    {"time": "20:15:56", "title": "Torch at the loft", "desc": "Xuthar rounds a wooden partition. Lamplight picks out the worn boards at his feet.", "src": "assets/images/screenshots/WoWScrnShot_120326_201556.jpg", "anchor": "shadowfang-keep-201556", "group": "shadowfang-keep", "dateLabel": "3 December 2026"},
    {"time": "20:16:05", "title": "Odo listening", "desc": "Bats and bales of straw surround Odo the Blindwatcher in his loft.", "src": "assets/images/screenshots/WoWScrnShot_120326_201605.jpg", "anchor": "shadowfang-keep-201605", "group": "shadowfang-keep", "dateLabel": "3 December 2026"},
    {"time": "20:16:41", "title": "Ash in the straw", "desc": "The friends regroup in the loft with the Blindwatcher down.", "src": "assets/images/screenshots/WoWScrnShot_120326_201641.jpg", "anchor": "shadowfang-keep-201641", "group": "shadowfang-keep", "dateLabel": "3 December 2026"},
    {"time": "20:17:56", "title": "A narrow turn", "desc": "A strip of purple carpet takes the priest into a cramped stairwell with a single wall light.", "src": "assets/images/screenshots/WoWScrnShot_120326_201756.jpg", "anchor": "shadowfang-keep-201756", "group": "shadowfang-keep", "dateLabel": "3 December 2026", "part": {"id": "shadowfang-keep-tower", "title": "Arugal’s tower and the road out"}},
    {"time": "20:18:31", "title": "The red stair", "desc": "High above Xuthar, the hunter has reached the next flight. Amber light cuts across the stone.", "src": "assets/images/screenshots/WoWScrnShot_120326_201831.jpg", "anchor": "shadowfang-keep-201831", "group": "shadowfang-keep", "dateLabel": "3 December 2026"},
    {"time": "20:18:58", "title": "Teeth in the dark", "desc": "Among straw bales and narrow arches, a fallen Lupine Horror marks the ascent.", "src": "assets/images/screenshots/WoWScrnShot_120326_201858.jpg", "anchor": "shadowfang-keep-201858", "group": "shadowfang-keep", "dateLabel": "3 December 2026"},
    {"time": "20:20:04", "title": "A Son of Arugal", "desc": "The name over the fallen worgen follows the friends almost to the tower.", "src": "assets/images/screenshots/WoWScrnShot_120326_202004.jpg", "anchor": "shadowfang-keep-202004", "group": "shadowfang-keep", "dateLabel": "3 December 2026"},
    {"time": "20:20:39", "title": "The mage appears", "desc": "Beyond Fenrus in the round library, an image of Archmage Arugal confronts the party. The final fight is still ahead.", "src": "assets/images/screenshots/WoWScrnShot_120326_202039.jpg", "anchor": "shadowfang-keep-202039", "group": "shadowfang-keep", "dateLabel": "3 December 2026"},
    {"time": "20:22:50", "title": "The wolf master falls", "desc": "Wolf Master Nandos lies before the torchlit doorway above the kennels.", "src": "assets/images/screenshots/WoWScrnShot_120326_202250.jpg", "anchor": "shadowfang-keep-202250", "group": "shadowfang-keep", "dateLabel": "3 December 2026"},
    {"time": "20:23:34", "title": "Arugal at the writing table", "desc": "Xuthar stands over the fallen archmage on the wooden platform. The first dungeon of the evening is won.", "src": "assets/images/screenshots/WoWScrnShot_120326_202334.jpg", "anchor": "shadowfang-keep-202334", "group": "shadowfang-keep", "dateLabel": "3 December 2026"},
    {"time": "20:25:55", "title": "Back in Silverpine", "desc": "Rain and the lights of a village take the place of Arugal’s tower as the friends set out again.", "src": "assets/images/screenshots/WoWScrnShot_120326_202555.jpg", "anchor": "shadowfang-keep-202555", "group": "shadowfang-keep", "dateLabel": "3 December 2026"},
    {"time": "20:33:26", "title": "Scaffolds in the violet dusk", "desc": "A line of scaffolding rises out of a purple haze on the way north.", "src": "assets/images/screenshots/WoWScrnShot_120326_203326.jpg", "anchor": "ruins-of-lordaeron-203326", "group": "ruins-of-lordaeron", "dateLabel": "3 December 2026", "part": {"id": "ruins-of-lordaeron-approach", "title": "Across the north"}},
    {"time": "20:33:59", "title": "The pass in the rain", "desc": "The party follows a narrow road between dark banks as the rain sweeps through.", "src": "assets/images/screenshots/WoWScrnShot_120326_203359.jpg", "anchor": "ruins-of-lordaeron-203359", "group": "ruins-of-lordaeron", "dateLabel": "3 December 2026"},
    {"time": "20:35:25", "title": "Lights by the water", "desc": "A waterside house and a little landing come briefly into view through the mist.", "src": "assets/images/screenshots/WoWScrnShot_120326_203525.jpg", "anchor": "ruins-of-lordaeron-203525", "group": "ruins-of-lordaeron", "dateLabel": "3 December 2026"},
    {"time": "20:39:34", "title": "Under the banners", "desc": "Torches mark the approach to the old city beneath two long hanging standards.", "src": "assets/images/screenshots/WoWScrnShot_120326_203934.jpg", "anchor": "ruins-of-lordaeron-203934", "group": "ruins-of-lordaeron", "dateLabel": "3 December 2026"},
    {"time": "20:40:44", "title": "A green light on the steps", "desc": "Priest, hunter and cat stand together on the high stone path inside the Ruins of Lordaeron.", "src": "assets/images/screenshots/WoWScrnShot_120326_204044.jpg", "anchor": "ruins-of-lordaeron-204044", "group": "ruins-of-lordaeron", "dateLabel": "3 December 2026", "part": {"id": "ruins-of-lordaeron-alley", "title": "King’s Alley and the Baron"}},
    {"time": "20:40:55", "title": "A captain still on duty", "desc": "Captain Truman waits under an arch with a new errand. He wants news of the Grand Marshal.", "src": "assets/images/screenshots/WoWScrnShot_120326_204055.jpg", "anchor": "ruins-of-lordaeron-204055", "group": "ruins-of-lordaeron", "dateLabel": "3 December 2026"},
    {"time": "20:41:25", "title": "Through King’s Alley", "desc": "Xuthar follows Carro past a rank of arched supports towards the soldiers in the grass.", "src": "assets/images/screenshots/WoWScrnShot_120326_204125.jpg", "anchor": "ruins-of-lordaeron-204125", "group": "ruins-of-lordaeron", "dateLabel": "3 December 2026"},
    {"time": "20:42:26", "title": "Spider on the cobbles", "desc": "A great spider and its brood fill the fight in the alley. Torchlight and red spell light meet on the stones.", "src": "assets/images/screenshots/WoWScrnShot_120326_204226.jpg", "anchor": "ruins-of-lordaeron-204226", "group": "ruins-of-lordaeron", "dateLabel": "3 December 2026"},
    {"time": "20:43:28", "title": "Windows without glass", "desc": "Between two green lamps the party works past the empty front of a house.", "src": "assets/images/screenshots/WoWScrnShot_120326_204328.jpg", "anchor": "ruins-of-lordaeron-204328", "group": "ruins-of-lordaeron", "dateLabel": "3 December 2026"},
    {"time": "20:45:11", "title": "The other Baron", "desc": "The abomination called the Baron lies in the grass. Truman’s post is close by.", "src": "assets/images/screenshots/WoWScrnShot_120326_204511.jpg", "anchor": "ruins-of-lordaeron-204511", "group": "ruins-of-lordaeron", "dateLabel": "3 December 2026"},
    {"time": "20:45:32", "title": "The broken ramp", "desc": "A solitary sickly lamp shines behind the twisted timbers on the way to the market.", "src": "assets/images/screenshots/WoWScrnShot_120326_204532.jpg", "anchor": "ruins-of-lordaeron-204532", "group": "ruins-of-lordaeron", "dateLabel": "3 December 2026", "part": {"id": "ruins-of-lordaeron-overlook", "title": "Market Street and the high paths"}},
    {"time": "20:48:02", "title": "The fallen mages", "desc": "The hunter fights by the lamplight. Fallen necromancers and the remnants of earlier waves lie across the street.", "src": "assets/images/screenshots/WoWScrnShot_120326_204802.jpg", "anchor": "ruins-of-lordaeron-204802", "group": "ruins-of-lordaeron", "dateLabel": "3 December 2026"},
    {"time": "20:49:45", "title": "Silence at the statue", "desc": "The Abandoned lies defeated near the arches of Market Street.", "src": "assets/images/screenshots/WoWScrnShot_120326_204945.jpg", "anchor": "ruins-of-lordaeron-204945", "group": "ruins-of-lordaeron", "dateLabel": "3 December 2026"},
    {"time": "20:50:28", "title": "The roof above the mist", "desc": "Two figures balance on a narrow ridge of tiles. A single lamp shines through the fog beneath the roofs of Lordaeron.", "src": "assets/images/screenshots/WoWScrnShot_120326_205028.jpg", "anchor": "ruins-of-lordaeron-205028", "group": "ruins-of-lordaeron", "dateLabel": "3 December 2026"},
    {"time": "20:51:39", "title": "Iron gates", "desc": "Broken Tooth and Carro approach the cemetery under the trees. A reddish light burns beyond the ironwork.", "src": "assets/images/screenshots/WoWScrnShot_120326_205139.jpg", "anchor": "ruins-of-lordaeron-205139", "group": "ruins-of-lordaeron", "dateLabel": "3 December 2026", "part": {"id": "ruins-of-lordaeron-cemetery", "title": "The graveyard and the last patrol"}},
    {"time": "20:52:28", "title": "Inside the graveyard", "desc": "Blue light and a small flame show among the stones in Rath’mael’s graveyard.", "src": "assets/images/screenshots/WoWScrnShot_120326_205228.jpg", "anchor": "ruins-of-lordaeron-205228", "group": "ruins-of-lordaeron", "dateLabel": "3 December 2026"},
    {"time": "20:54:00", "title": "The run and the roll", "desc": "Bjork is down. The journal shows six crossed portraits, 12:26 and zero deaths. Carro passes. Xuthar wins Bonerust Leggings with a Greed roll of 89.", "src": "assets/images/screenshots/WoWScrnShot_120326_205400.jpg", "anchor": "ruins-of-lordaeron-205400", "group": "ruins-of-lordaeron", "dateLabel": "3 December 2026"},
    {"time": "20:54:01", "title": "The same clearing, a second later", "desc": "With the interface hidden, the fallen wight lies between two trees under a green lamp.", "src": "assets/images/screenshots/WoWScrnShot_120326_205401.jpg", "anchor": "ruins-of-lordaeron-205401", "group": "ruins-of-lordaeron", "dateLabel": "3 December 2026"},
    {"time": "20:54:32", "title": "Beneath the old emblem", "desc": "Broken Tooth settles on the paving beside the two friends under the crest on the wall. This is the last photograph from the ruins.", "src": "assets/images/screenshots/WoWScrnShot_120326_205432.jpg", "anchor": "ruins-of-lordaeron-205432", "group": "ruins-of-lordaeron", "dateLabel": "3 December 2026"}
  ]);
  photos.push(...[
  {
    "time": "19:45:28",
    "title": "The first descent",
    "desc": "A robed figure approaches a web-covered passage.",
    "src": "assets/images/screenshots/WoWScrnShot_120426_194528.jpg",
    "anchor": "hall-of-thanes-194528",
    "group": "hall-of-thanes",
    "dateLabel": "4 December 2026"
  },
  {
    "time": "19:45:50",
    "title": "The company in the dark",
    "desc": "The party gathers in the torchlit tunnel.",
    "src": "assets/images/screenshots/WoWScrnShot_120426_194550.jpg",
    "anchor": "hall-of-thanes-194550",
    "group": "hall-of-thanes",
    "dateLabel": "4 December 2026"
  },
  {
    "time": "19:46:18",
    "title": "The blue chamber",
    "desc": "Steps descend between massive pillars into a blue-lit cavern.",
    "src": "assets/images/screenshots/WoWScrnShot_120426_194618.jpg",
    "anchor": "hall-of-thanes-194618",
    "group": "hall-of-thanes",
    "dateLabel": "4 December 2026"
  },
  {
    "time": "19:46:40",
    "title": "The stone doorway",
    "desc": "Torchlight illuminates the masonry above a dark drop.",
    "src": "assets/images/screenshots/WoWScrnShot_120426_194640.jpg",
    "anchor": "hall-of-thanes-194640",
    "group": "hall-of-thanes",
    "dateLabel": "4 December 2026"
  },
  {
    "time": "19:46:49",
    "title": "The spiral beneath the mountain",
    "desc": "A curved stone walkway winds around a deep shaft.",
    "src": "assets/images/screenshots/WoWScrnShot_120426_194649.jpg",
    "anchor": "hall-of-thanes-194649",
    "group": "hall-of-thanes",
    "dateLabel": "4 December 2026"
  },
  {
    "time": "19:47:18",
    "title": "The river of fire",
    "desc": "Xuthar faces a passage beside molten rock.",
    "src": "assets/images/screenshots/WoWScrnShot_120426_194718.jpg",
    "anchor": "hall-of-thanes-194718",
    "group": "hall-of-thanes",
    "dateLabel": "4 December 2026"
  },
  {
    "time": "19:47:33",
    "title": "The bridge over the furnace",
    "desc": "A narrow bridge crosses the glowing lava.",
    "src": "assets/images/screenshots/WoWScrnShot_120426_194733.jpg",
    "anchor": "hall-of-thanes-194733",
    "group": "hall-of-thanes",
    "dateLabel": "4 December 2026"
  },
  {
    "time": "19:47:47",
    "title": "The red carpet",
    "desc": "The party advances between pillars and torches.",
    "src": "assets/images/screenshots/WoWScrnShot_120426_194747.jpg",
    "anchor": "hall-of-thanes-194747",
    "group": "hall-of-thanes",
    "dateLabel": "4 December 2026"
  },
  {
    "time": "19:49:51",
    "title": "Candles for the dead",
    "desc": "A row of small flames lights the stone corridor.",
    "src": "assets/images/screenshots/WoWScrnShot_120426_194951.jpg",
    "anchor": "hall-of-thanes-194951",
    "group": "hall-of-thanes",
    "dateLabel": "4 December 2026"
  },
  {
    "time": "19:50:28",
    "title": "The opened vault",
    "desc": "The party stands beside a raised stone sarcophagus.",
    "src": "assets/images/screenshots/WoWScrnShot_120426_195028.jpg",
    "anchor": "hall-of-thanes-195028",
    "group": "hall-of-thanes",
    "dateLabel": "4 December 2026"
  },
  {
    "time": "19:53:49",
    "title": "The encampment",
    "desc": "Tents and figures loom in the dark cavern.",
    "src": "assets/images/screenshots/WoWScrnShot_120426_195349.jpg",
    "anchor": "hall-of-thanes-195349",
    "group": "hall-of-thanes",
    "dateLabel": "4 December 2026"
  },
  {
    "time": "19:54:36",
    "title": "Across the camp",
    "desc": "The companions fight among the tents.",
    "src": "assets/images/screenshots/WoWScrnShot_120426_195436.jpg",
    "anchor": "hall-of-thanes-195436",
    "group": "hall-of-thanes",
    "dateLabel": "4 December 2026"
  },
  {
    "time": "19:56:17",
    "title": "The next hall",
    "desc": "Enemies wait among the heavy pillars.",
    "src": "assets/images/screenshots/WoWScrnShot_120426_195617.jpg",
    "anchor": "hall-of-thanes-195617",
    "group": "hall-of-thanes",
    "dateLabel": "4 December 2026"
  },
  {
    "time": "19:56:43",
    "title": "The violet abyss",
    "desc": "The group crosses a bridge suspended above purple depths.",
    "src": "assets/images/screenshots/WoWScrnShot_120426_195643.jpg",
    "anchor": "hall-of-thanes-195643",
    "group": "hall-of-thanes",
    "dateLabel": "4 December 2026"
  },
  {
    "time": "19:57:27",
    "title": "The circle of stone",
    "desc": "Combat unfolds around a carved circular platform.",
    "src": "assets/images/screenshots/WoWScrnShot_120426_195727.jpg",
    "anchor": "hall-of-thanes-195727",
    "group": "hall-of-thanes",
    "dateLabel": "4 December 2026"
  },
  {
    "time": "19:58:51",
    "title": "The quiet circle",
    "desc": "A fallen figure lies beside the circular floor carving.",
    "src": "assets/images/screenshots/WoWScrnShot_120426_195851.jpg",
    "anchor": "hall-of-thanes-195851",
    "group": "hall-of-thanes",
    "dateLabel": "4 December 2026"
  },
  {
    "time": "20:02:41",
    "title": "The crystal vault",
    "desc": "Blue crystals fill a recess in the rock.",
    "src": "assets/images/screenshots/WoWScrnShot_120426_200241.jpg",
    "anchor": "hall-of-thanes-200241",
    "group": "hall-of-thanes",
    "dateLabel": "4 December 2026"
  },
  {
    "time": "20:02:45",
    "title": "The tomb at rest",
    "desc": "A final view of the raised sarcophagus.",
    "src": "assets/images/screenshots/WoWScrnShot_120426_200245.jpg",
    "anchor": "hall-of-thanes-200245",
    "group": "hall-of-thanes",
    "dateLabel": "4 December 2026"
  },
  {
    "time": "20:06:23",
    "title": "The golden chamber",
    "desc": "The last photograph shows the party before an ornate dwarven wall.",
    "src": "assets/images/screenshots/WoWScrnShot_120426_200623.jpg",
    "anchor": "hall-of-thanes-200623",
    "group": "hall-of-thanes",
    "dateLabel": "4 December 2026"
  }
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
  groups.unshift(...[{"id": "shadowfang-keep-photos", "label": "3 December 2026 · Silverpine Forest", "heading": "Shadowfang Keep · The high walk", "kind": "shadowfang-keep", "note": "29 original 1920 × 1080 photographs · 19:57:27–20:25:55"}, {"id": "ruins-of-lordaeron-photos", "label": "3 December 2026 · Tirisfal Glades", "heading": "Ruins of Lordaeron · Above the sleeping city", "kind": "ruins-of-lordaeron", "note": "19 original 1920 × 1080 photographs · 20:33:26–20:54:32"}]);
  groups.unshift({"id":"hall-of-thanes-photos","label":"4 December 2026 · Dun Morogh","heading":"The Hall of Thanes · The Oath Beneath the Mountain","kind":"hall-of-thanes","note":"19 original 1920 × 1080 photographs · 19:45:28–20:06:23"});
  photos.unshift(...[{"src": "assets/images/screenshots/southshore-2026-12-13-123146.webp", "time": "12:31:46", "title": "The harbour under the red banner", "desc": "Southshore’s harbour looking inland, with a red banner above the wooden pier.", "group": "southshore", "anchor": "southshore-123146"}, {"src": "assets/images/screenshots/southshore-2026-12-13-123156.webp", "time": "12:31:56", "title": "Looking out to sea", "desc": "The end of the pier, the bay and a rocky coastline receding into haze.", "group": "southshore", "anchor": "southshore-123156"}, {"src": "assets/images/screenshots/southshore-2026-12-13-134546.webp", "time": "13:45:46", "title": "The bridge below the trees", "desc": "From the wooded slope, a narrow river leads towards a low stone bridge.", "group": "southshore", "anchor": "southshore-134546"}, {"src": "assets/images/screenshots/southshore-2026-12-13-134552.webp", "time": "13:45:52", "title": "The way inland", "desc": "Xuthar on a grassy hillside among pines, boulders and autumn colour.", "group": "southshore", "anchor": "southshore-134552"}]);
  groups.unshift({id:"southshore-photos",label:"13 December 2026 · Hillsbrad Foothills",heading:"Southshore · Where the Salt Road Begins",kind:"southshore",note:"Four 1920 × 1080 screenshots · harbour and the inland road"});
  photos.unshift(...[{"src": "assets/images/screenshots/cookbook-2026-12-13-191917.webp", "time": "19:19:17", "title": "A sail off the pier", "desc": "A ship with gold sails approaches a wooden pier beneath a red banner.", "group": "cookbook", "anchor": "cookbook-191917"}, {"src": "assets/images/screenshots/cookbook-2026-12-13-191947.webp", "time": "19:19:47", "title": "Below deck", "desc": "Lanterns light the wooden tables, ropes and beams below deck.", "group": "cookbook", "anchor": "cookbook-191947"}, {"src": "assets/images/screenshots/cookbook-2026-12-13-192202.webp", "time": "19:22:02", "title": "Blue lights at the landing", "desc": "Blue lamps line a busy pier in the haze.", "group": "cookbook", "anchor": "cookbook-192202"}, {"src": "assets/images/screenshots/cookbook-2026-12-13-192747.webp", "time": "19:27:47", "title": "The last light over the water", "desc": "An empty stretch of pier framed by an arch and the low orange sun.", "group": "cookbook", "anchor": "cookbook-192747"}, {"src": "assets/images/screenshots/cookbook-2026-12-13-193459.webp", "time": "19:34:59", "title": "The first lamps in the woods", "desc": "A blue lamp stands by the dark forest path.", "group": "cookbook", "anchor": "cookbook-193459"}, {"src": "assets/images/screenshots/cookbook-2026-12-13-195753.webp", "time": "19:57:53", "title": "A light of his own", "desc": "An orange flame lights the stones beneath Xuthar on the forest road.", "group": "cookbook", "anchor": "cookbook-195753"}, {"src": "assets/images/screenshots/cookbook-2026-12-13-201039.webp", "time": "20:10:39", "title": "Shandrina at Silverwind Refuge", "desc": "Xuthar faces Shandrina on a balcony washed in blue light.", "group": "cookbook", "anchor": "cookbook-201039"}]);
  groups.unshift({id:"cookbook-photos",label:"13 December 2026 · Evening voyage",heading:"A Sea Crossing for Supper",kind:"cookbook",note:"Seven Full HD screenshots · the crossing, the forest road and Shandrina"});
  photos.unshift(...[
  {
    "time": "20:33:43",
    "src": "assets/images/screenshots/hillsbrad-2026-12-19-203343.webp",
    "title": "A lion on the ridge",
    "desc": "A Mountain Lion stands against the orange sky above Xuthar.",
    "group": "hillsbrad-night",
    "anchor": "hillsbrad-night-203343",
    "dateLabel": "19 Dec"
  },
  {
    "time": "20:34:23",
    "src": "assets/images/screenshots/hillsbrad-2026-12-19-203423.webp",
    "title": "Roofs below the ridge",
    "desc": "Blue roofs and autumn trees fill the valley beyond the fallen lion.",
    "group": "hillsbrad-night",
    "anchor": "hillsbrad-night-203423",
    "dateLabel": "19 Dec"
  },
  {
    "time": "20:34:27",
    "src": "assets/images/screenshots/hillsbrad-2026-12-19-203427.webp",
    "title": "The last of the sunset",
    "desc": "The same hillside from a wider angle, with red pines and the valley below.",
    "group": "hillsbrad-night",
    "anchor": "hillsbrad-night-203427",
    "dateLabel": "19 Dec"
  },
  {
    "time": "21:16:10",
    "src": "assets/images/screenshots/hillsbrad-2026-12-19-211610.webp",
    "title": "A lantern between the pines",
    "desc": "Snow drifts through the dark trees; a distant lantern and the blue tip of Xuthar’s staff are still visible.",
    "group": "hillsbrad-night",
    "anchor": "hillsbrad-night-211610",
    "dateLabel": "19 Dec"
  },
  {
    "time": "21:21:21",
    "src": "assets/images/screenshots/hillsbrad-2026-12-19-212121.webp",
    "title": "Fire among the stones",
    "desc": "Xuthar approaches a fire and a canvas shelter on the dark slope.",
    "group": "hillsbrad-night",
    "anchor": "hillsbrad-night-212121",
    "dateLabel": "19 Dec"
  }
]);
  groups.unshift({
  "id": "hillsbrad-night-photos",
  "label": "19 December 2026 · Hillsbrad and the Alterac road",
  "heading": "The Last Light on the Ridge",
  "kind": "hillsbrad-night",
  "note": "Five Full HD gameplay captures · sunset, snowfall and a campfire"
});
  photos.unshift(...[
  {
    "time": "12:57:55",
    "title": "A crowd beneath the evergreen",
    "desc": "Greatfather Winter sits beside wrapped presents, a tree with coloured lights and a crowd of adventurers; a huge striped mount passes in the foreground.",
    "n": "125755",
    "src": "assets/images/screenshots/winter-veil-2026-12-25-125755.webp",
    "group": "winter-veil-2026",
    "anchor": "winter-veil-125755",
    "dateLabel": "25 Dec"
  },
  {
    "time": "12:58:06",
    "title": "An audience with Greatfather Winter",
    "desc": "Xuthar faces the bearded Greatfather Winter, seated before red-and-green gift boxes amid the festive gathering.",
    "n": "125806",
    "src": "assets/images/screenshots/winter-veil-2026-12-25-125806.webp",
    "group": "winter-veil-2026",
    "anchor": "winter-veil-125806",
    "dateLabel": "25 Dec"
  },
  {
    "time": "12:58:28",
    "title": "A dwarven hall dressed for the feast",
    "desc": "A wide view of the decorated hall, golden stonework, the towering evergreen and the gathering around the gift stalls.",
    "n": "125828",
    "src": "assets/images/screenshots/winter-veil-2026-12-25-125828.webp",
    "group": "winter-veil-2026",
    "anchor": "winter-veil-125828",
    "dateLabel": "25 Dec"
  }
]);
  groups.unshift({"id":"winter-veil-photos","label":"25 December 2026 · Feast of Winter Veil","heading":"A Hearth for Every Traveller","kind":"winter-veil-2026","note":"Three Full HD gameplay photographs · Greatfather Winter and the Christmas festivities"});
  photos.unshift(...[
  {
    "n": "173209",
    "title": "The golden harbour",
    "desc": "A warm reflection crosses the bay beneath the sailing ships; brightly coloured murlocs lie on the grassy shore and broken timbers protrude from the water.",
    "time": "17:32:09",
    "src": "assets/images/screenshots/wetlands-2026-12-26-173209.jpg",
    "group": "wetlands-dec26",
    "anchor": "wetlands-173209",
    "dateLabel": "26 Dec"
  },
  {
    "n": "213423",
    "title": "Bluegill Marsh at night",
    "desc": "Bluegill murlocs and their reed huts stand beside a dark channel; the blue tip of Xuthar’s staff lights the foreground.",
    "time": "21:34:23",
    "src": "assets/images/screenshots/wetlands-2026-12-26-213423.jpg",
    "group": "wetlands-dec26",
    "anchor": "wetlands-213423",
    "dateLabel": "26 Dec"
  },
  {
    "n": "214312",
    "title": "The broken hulls",
    "desc": "The silhouettes of stranded ships rise beyond the Bluegill huts, under moonlit water and a deep blue sky.",
    "time": "21:43:12",
    "src": "assets/images/screenshots/wetlands-2026-12-26-214312.jpg",
    "group": "wetlands-dec26",
    "anchor": "wetlands-214312",
    "dateLabel": "26 Dec"
  },
  {
    "n": "215310",
    "title": "Into the drowned fleet",
    "desc": "Xuthar is in the water near an exposed shipwreck; other adventurers are visible beyond him.",
    "time": "21:53:10",
    "src": "assets/images/screenshots/wetlands-2026-12-26-215310.jpg",
    "group": "wetlands-dec26",
    "anchor": "wetlands-215310",
    "dateLabel": "26 Dec"
  },
  {
    "n": "221036",
    "title": "Lanterns in the Green Belt",
    "desc": "A rain-soaked stone road winds between huge trees, with warm lights ahead and creatures along the grassy margins.",
    "time": "22:10:36",
    "src": "assets/images/screenshots/wetlands-2026-12-26-221036.jpg",
    "group": "wetlands-dec26",
    "anchor": "wetlands-221036",
    "dateLabel": "26 Dec"
  },
  {
    "n": "221345",
    "title": "A place of remembrance",
    "desc": "A small walled cemetery stands against the rainy hillside, its entrance marked by two fires.",
    "time": "22:13:45",
    "src": "assets/images/screenshots/wetlands-2026-12-26-221345.jpg",
    "group": "wetlands-dec26",
    "anchor": "wetlands-221345",
    "dateLabel": "26 Dec"
  },
  {
    "n": "221628",
    "title": "A road returning to the harbour",
    "desc": "Rain falls across an empty cobbled road, punctuated by a lantern and the blue glow of Xuthar’s staff.",
    "time": "22:16:28",
    "src": "assets/images/screenshots/wetlands-2026-12-26-221628.jpg",
    "group": "wetlands-dec26",
    "anchor": "wetlands-221628",
    "dateLabel": "26 Dec"
  },
  {
    "n": "222129",
    "title": "Winter Veil in the rain",
    "desc": "An evergreen topped by a gold star stands beside a glowing Wonderform apparatus and its Smokywood Pastures attendant.",
    "time": "22:21:29",
    "src": "assets/images/screenshots/wetlands-2026-12-26-222129.jpg",
    "group": "wetlands-dec26",
    "anchor": "wetlands-222129",
    "dateLabel": "26 Dec"
  }
]);
  groups.unshift({"id":"wetlands-dec26-photos","label":"26 December 2026 · Wetlands and Menethil Harbor","heading":"Where the Tide Remembers","kind":"wetlands-dec26","note":"Eight Full HD gameplay photographs · golden harbour, Bluegill Marsh, drowned ships, rainy roads and the Winter Veil tree"});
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
    make("p","xg-intro","From the Northshire road to the towers of Shadowfang and rooftops of Lordaeron, these are Xuthar’s photographs as he took them. Choose a collection or open a frame at its original resolution.")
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
    ["#winter-veil-photos","Winter Veil · 25 Dec"],
    ["#hillsbrad-night-photos","Hillsbrad after dark · 19 Dec"],
    ["#cookbook-photos","The cookbook voyage · 13 Dec"],
    ["#southshore-photos","Southshore · 13 Dec"],
    ["#hall-of-thanes-photos","The Hall of Thanes · 4 Dec"],
    ["#shadowfang-keep-photos","Shadowfang Keep · 3 Dec"],
    ["#ruins-of-lordaeron-photos","Ruins of Lordaeron · 3 Dec"],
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
