# Profession Atlas · WoW Forever

Twelve professions, compact recipe data, faction-specific trainer and rank cards, ingredient catalogue and original leveling plans for each faction. Professions are independent of character skill level. A local browser value is only the owner's manually entered skill; it is not a Blizzard API reading. Existing character / quest data is not changed.

## Sources and scope

- EverlookDB bulk game tables (https://everlookdb.com/data.html), build `1.60.1.71619`, retrieved 2027-01-02. Download `https://everlookdb.com/downloads/spells.json`, `items.json` and `npcs.json`. Derived **factual metadata only**, including skill thresholds, recipes, ingredient names/counts, NPC names, locations, faction inferred from *which faction can fight the NPC* (see https://everlookdb.com/api/v1/schema), source labels and links. WoW Forever data is from Blizzard Entertainment; this fan site is not affiliated with Blizzard. No quest prose, spell descriptions, screenshots or guide text is incorporated. Original provider credits: https://everlookdb.com/credits.html (Classic-DB GPL-3.0, AllTheThings MIT, EG Link CC BY 4.0, other community sources listed there). Derived data GPL-3.0; license in `assets/data/professions/LICENSE-GPL-3.0.txt`.
- Peligaming client table data (https://github.com/peligwen/peligaming), `public/tools/wow-forever/data/professions/professions.json`, build `1.60.1.70888`, only used to corroborate auto-learn thresholds when a recipe id matches the newer client data. This prevents a starter recipe's yellow threshold being mistaken for its learn requirement. No Peligaming source code or routes copied.
- Blizzard Forever information https://worldofwarcraft.blizzard.com/en-us/forever/ and Icy Veins `https://www.icy-veins.com/wow-forever/professions-overview`, each profession's `-leveling-guide` page (`first-aid` for First Aid), trainers.tsv contains independently organized selected factual NPC names, rank, map position, faction and location. Trainer directory additionally displays data flagged as Classic-derived and may need checking in Forever. Secondary rank quests and books checked against the Forever guides and existing quest atlas. Gathering route brackets use currently documented gathering requirements, descriptions written independently.
- The recipe plans are calculated independently by `build.py`, point by point, using a materials complexity proxy and estimated success factors of 1/0.65/0.28 for orange/yellow/green. These are planning assumptions, not measured success chances or prices. Gray grants no skill. Prefer explicit trainer/auto or available faction vendor recipes; some endgame steps have only partial source evidence and are marked conditional, not guaranteed cheap or immediately obtainable. Need to check the learned recipe, actual station, tools, reputation/specialization, and stock before buying materials. No real-time market pricing or actual in-game execution predicted. Skill cap 300 is a goal, not a promise the user can reach it at current character level.

## Refresh

Save the three EverlookDB JSON files and Peligaming `professions.json` renamed `peli-prof.json` in an input directory, then run:

```
python scripts/profession-atlas/build.py /path/to/inputs assets/data/professions
```

This produces `index.json` and per-profession metadata/recipe shards, but preserves `guide.json` and `trainers.tsv`. Review rank and quest notes before updating them. The generator and guide are original code and prose. No secrets or authentication required. The site uses exact latest known game build; if game data changes, rebuild and verify instead of claiming an automatic update occurred.

## Teaching-item / pattern catalogue
Run `python scripts/profession-atlas/patterns.py /path/to/inputs assets/data/professions` with the items, spells, NPCs and quests bulk JSONs from EverlookDB. Then gzip deterministically each *-patterns.json and pattern-refs.json (mtime=0); publish the .json.gz files and pattern-index.json. Catalog includes non-internal profession Recipe items and items linked to profession spells, including gathering manuals. Default view excludes items not marked obtainable. Source pairs are retained in full with item, quest and NPC names/locations resolved by ID; unnamed source types remain explicitly unknown. NPC evidence is not evidence of the item drop relationship; classic-only and community NPC data are labeled. No drop percentages or exact coordinates are invented.
