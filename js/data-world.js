/**
 * Lumendelve — Interactive World Atlas, Time-of-Day Showcase, Delves & Gallery Data
 * All 19 world-map pin coordinates are visually calibrated to assets/map/world-map.webp.
 * Public-facing lore only (strictly spoiler-free).
 */
(function (global) {
  'use strict';

  var CITIES = [
    {
      id: 'solstice',
      type: 'city',
      name: 'Solstice',
      subtitle: 'Central Crossroads Citadel',
      badge: 'Grand Hub · 4-Way Exits',
      x: 41.0,
      y: 45.8,
      artImg: 'assets/cities/solstice.webp',
      liveImg: 'assets/ingame/live/solstice_plaza.webp',
      motto: '"The gates are open. The gates have always been open."',
      chronicle: 'Official Solstice Charter: all four rival city chronicles were reviewed and "found to agree."',
      places: ['Grand Bazaar', 'High Acropolis', 'Two Chasms & Four Bridges', 'Census Office'],
      summary:
        'A golden-domed citadel suspended across sunlit waterfalls and twin chasms. Adventurers from every academy gather here to trade at the Marketplace, form delve squads, and pass through the central Lumen Gate.'
    },
    {
      id: 'glaris',
      type: 'city',
      name: 'Glaris',
      subtitle: 'Hearth Village of First Steps',
      badge: 'Starter Village · Lv 1',
      x: 19.5,
      y: 65.5,
      artImg: 'assets/cities/glaris.webp',
      liveImg: 'assets/ingame/live/glaris_village.webp',
      motto: '"Everyone is welcome. Everyone has always been welcome."',
      chronicle: 'Village Ledger: keeps no chronicle of the old war—only lanterns on the fence posts and warm hearth bread.',
      places: ['Turning Watermill', 'Founding Stone', 'Pumpkin Row', 'North Gate to Ironwood'],
      summary:
        'A cozy timber-and-cobble frontier village framed by turning watermills and autumn pumpkins. Every delver claims their first blade, lantern, and field map here before crossing north into the pines.'
    },
    {
      id: 'steel_watch',
      type: 'city',
      name: 'Steel Watch',
      subtitle: 'Iron Canyon Bastion',
      badge: 'Squire Academy · Forge Hub',
      x: 80.5,
      y: 14.2,
      artImg: 'assets/cities/steel_watch.webp',
      liveImg: 'assets/ingame/live/steel_watch_crucible.webp',
      motto: '"The wall holds. The wall has always held."',
      chronicle: 'Wall Tablet (Year 412): records that Runewick lowered the eastern wards without warning.',
      places: ['The Great Crucible', 'Steel Suspension Bridges', 'Bastion Mess Hall', 'Steppe Road'],
      summary:
        'Carved straight into dark mountain iron above roaring ravines. Anvils ring day and night around the Great Crucible where Squires temper steel, test parries, and march south toward the Windcarved Steppe.'
    },
    {
      id: 'vesperwood',
      type: 'city',
      name: 'Vesperwood',
      subtitle: 'Canopy Skybridge Town',
      badge: 'Scout Academy · Forest Hub',
      x: 13.5,
      y: 31.0,
      artImg: 'assets/cities/vesperwood.webp',
      liveImg: 'assets/ingame/live/vesperwood_canopy.webp',
      motto: '"The boughs remember. We do not need to."',
      chronicle: 'Canopy Marker (Year 409): blames Steel Watch for marching early across the Burned Mile.',
      places: ['High Boughs', 'Twin Ravine Skybridges', 'Root Hollow Brewhouse', 'Whispering Trail'],
      summary:
        'An elevated timber town woven through towering evergreens and mist-filled gorges. Scouts string longbows along swaying skybridges before vanishing into the emerald trails of Whispering Boughs.'
    },
    {
      id: 'runewick',
      type: 'city',
      name: 'Runewick',
      subtitle: 'Crystalline Observatory Citadel',
      badge: 'Arcanist Academy · Arcane Hub',
      x: 66.0,
      y: 77.5,
      artImg: 'assets/cities/runewick.webp',
      liveImg: 'assets/ingame/live/runewick_observatory.webp',
      motto: '"The figures agree. The figures have always agreed."',
      chronicle: 'Observatory Folio (Year 415): insists Sunhaven\'s choir sang past the appointed hour.',
      places: ['Observatory Plazas', 'Void Crossings', 'The Reading Room', 'Spire Ascent'],
      summary:
        'Sleek prism spires and floating astrolabes perched above sapphire chasms. Arcanists chart star-aligned leylines inside the Reading Room and study the flickering resonance of the Lumen Gates.'
    },
    {
      id: 'sunhaven',
      type: 'city',
      name: 'Sunhaven',
      subtitle: 'Dawnlit Coastal Villas',
      badge: 'Acolyte Academy · Light Hub',
      x: 86.5,
      y: 60.5,
      artImg: 'assets/cities/sunhaven.webp',
      liveImg: 'assets/ingame/live/sunhaven_courtyard.webp',
      motto: '"The light is here. It was never anywhere else."',
      chronicle: 'Dawn Inscription (Year 407): testifies that Vesperwood and Runewick abandoned the Light.',
      places: ['Sunlit Hillside Villas', 'Dawn Courtyard', 'Lighthouse Keep', 'Saltflat Causeway'],
      summary:
        'Terraced white-stone villas cascading toward golden coves beneath a radiant beacon tower. Acolytes kindle healing wards in the Dawn Courtyard before crossing west onto the Gilded Saltflats.'
    }
  ];

  var ZONES = [
    {
      id: 'ironwood_outskirts',
      type: 'zone',
      name: 'Ironwood Outskirts',
      levelRange: 'Lv 1–10',
      biome: 'Pine Borderlands',
      landmark: 'The Leaning Watch',
      event: 'Timber Run',
      x: 24.0,
      y: 58.0,
      artImg: 'assets/zones/ironwood_outskirts.webp',
      summary:
        'Sun-dappled pine ridges and mossy watchtowers bordering Glaris. Ideal hunting ground to test new skills, scale your first ridge for summit packs, and escort loggers during Timber Run.'
    },
    {
      id: 'crossroads_basin',
      type: 'zone',
      name: 'Crossroads Basin',
      levelRange: 'Lv 11–20',
      biome: 'Aqueduct Caravan Valley',
      landmark: 'The Great Cistern',
      event: 'Five Banners',
      x: 33.5,
      y: 29.0,
      artImg: 'assets/zones/crossroads_basin.webp',
      summary:
        'Rolling golden hills spanned by ancient stone aqueducts feeding the Great Cistern. Merchants and scouts converge along its caravan roads whenever the Five Banners rally sounds.'
    },
    {
      id: 'sunken_marshlands',
      type: 'zone',
      name: 'Sunken Marshlands',
      levelRange: 'Lv 21–30',
      biome: 'Misty Flooded Reedlands',
      landmark: 'The Drowned Belfry',
      event: 'Lantern Line',
      x: 47.5,
      y: 23.5,
      artImg: 'assets/zones/sunken_marshlands.webp',
      summary:
        'Shallow emerald channels and willow islets echoing with distant bronze bells. Follow the floating lantern piers across boggy ruins and kindle beacons during Lantern Line.'
    },
    {
      id: 'emberroot_thicket',
      type: 'zone',
      name: 'Emberroot Thicket',
      levelRange: 'Lv 31–40',
      biome: 'Volcanic Amber-Root Redwoods',
      landmark: 'The Heartroot',
      event: 'Rootfire',
      x: 61.5,
      y: 20.5,
      artImg: 'assets/zones/emberroot_thicket.webp',
      summary:
        'Colossal crimson redwoods rooted directly into smoldering basalt veins. Sparks drift through the canopy around the Heartroot as volcanic gusts ignite the Rootfire event.'
    },
    {
      id: 'windcarved_steppe',
      type: 'zone',
      name: 'Windcarved Steppe',
      levelRange: 'Lv 41–50',
      biome: 'Highland Bronze-Grass Plateau',
      landmark: 'The Howling Arch',
      event: 'Stampede',
      x: 78.0,
      y: 35.5,
      artImg: 'assets/zones/windcarved_steppe.webp',
      summary:
        'Sweeping bronze-grass plateaus sculpted by high-altitude gales and crimson poppy fields. Climb the natural stone spans around the Howling Arch before thunderous Stampede herds cross the plain.'
    },
    {
      id: 'gilded_saltflats',
      type: 'zone',
      name: 'Gilded Saltflats',
      levelRange: 'Lv 51–60',
      biome: 'White-Gold Crystal Salt Plains',
      landmark: 'The Sundial',
      event: 'High Noon',
      x: 83.0,
      y: 50.0,
      artImg: 'assets/zones/gilded_saltflats.webp',
      summary:
        'Blinding mirrors of crystallized salt and amber spires reflecting an endless sky. Ancient brass gnomons cast razor shadows across the Sundial when High Noon awakens crystalline guardians.'
    },
    {
      id: 'frostveil_tundra',
      type: 'zone',
      name: 'Frostveil Tundra',
      levelRange: 'Lv 61–70',
      biome: 'Sapphire Glacier Fissures',
      landmark: 'The Frozen Wave',
      event: 'Whiteout',
      x: 69.5,
      y: 61.5,
      artImg: 'assets/zones/frostveil_tundra.webp',
      summary:
        'Towering translucent glacier ridges and wind-scoured snowfields lit by midnight auroras. Scale frozen crests above the Frozen Wave and brave the blinding squalls of Whiteout.'
    },
    {
      id: 'umbral_riftwood',
      type: 'zone',
      name: 'Umbral Riftwood',
      levelRange: 'Lv 71–80',
      biome: 'Dusk Petrified Rift-Forest',
      landmark: 'The Hollow',
      event: 'Three Tears',
      x: 53.5,
      y: 56.5,
      artImg: 'assets/zones/umbral_riftwood.webp',
      summary:
        'A twilight grove of petrified violet trunks where drifting rifts hum beneath the mist. Delvers rally around the Hollow whenever Three Tears fracture the forest floor.'
    },
    {
      id: 'starfall_spire',
      type: 'zone',
      name: 'Starfall Spire',
      levelRange: 'Lv 81–90',
      biome: 'High-Altitude Astral Crater',
      landmark: 'The Fallen Star',
      event: 'Meteor Shower',
      x: 46.5,
      y: 70.5,
      artImg: 'assets/zones/starfall_spire.webp',
      summary:
        'A luminous alpine caldera surrounding a shattered celestial core. Nebula Wyrms patrol the upper crater rims while golden fragments rain down during Meteor Shower.'
    },
    {
      id: 'shattered_zaria',
      type: 'zone',
      name: 'Shattered Zaria',
      levelRange: 'Lv 91–100',
      biome: 'Floating Sky-Islands & Bridges',
      landmark: 'The Broken Crown',
      event: 'The Span',
      x: 83.0,
      y: 82.0,
      artImg: 'assets/zones/shattered_zaria.webp',
      summary:
        'Suspended sky-islands drifting above starry clouds, chained together by crystal bridges. Traverse sheer cliffside heights toward the Broken Crown and defend the crossings during The Span.'
    },
    {
      id: 'whispering_boughs',
      type: 'zone',
      name: 'Whispering Boughs',
      levelRange: 'Lv 100–110',
      biome: 'Bioluminescent Emerald Forest',
      landmark: 'The Listening Tree',
      event: 'Whisper Hunt',
      x: 22.5,
      y: 34.5,
      artImg: 'assets/zones/whispering_boughs.webp',
      summary:
        'An endgame sanctuary of glowing emerald ferns, towering root arches, and ancient flora beyond Vesperwood. Track elusive apex beasts beneath the Listening Tree in Whisper Hunt.'
    },
    {
      id: 'astral_quarry',
      type: 'zone',
      name: 'Astral Quarry',
      levelRange: 'Lv 100–110',
      biome: 'Stepped Amethyst Excavation',
      landmark: 'The Prism Drill',
      event: 'Overload',
      x: 57.5,
      y: 74.0,
      artImg: 'assets/zones/astral_quarry.webp',
      summary:
        'Monumental terraced mines cut deep into resonant violet crystal veins. Climb sheer amethyst ledges around the Prism Drill and stabilize surging energy cores during Overload.'
    },
    {
      id: 'sunbleached_dunes',
      type: 'zone',
      name: 'Sunbleached Dunes',
      levelRange: 'Lv 100–110',
      biome: 'Sandstone Oasis & Ruins',
      landmark: 'The Buried Colossus',
      event: 'Sandstorm',
      x: 20.0,
      y: 76.5,
      artImg: 'assets/zones/sunbleached_dunes.webp',
      summary:
        'Wind-rippled sandstone ridges hiding emerald oases and half-submerged titan statues. Outlast fierce desert squalls around the Buried Colossus when Sandstorm rolls across the dunes.'
    }
  ];

  var TOD_ZONES = [
    {
      id: 'crossroads_basin',
      name: 'Crossroads Basin',
      landmark: 'The Great Cistern',
      level: 'Lv 11–20',
      moods: {
        day: {
          img: 'assets/ingame/tod/crossroads_basin_day.webp',
          label: 'Sunlit Day',
          caption: 'Bright caravan skies over the limestone arches and aqueduct terraces of the Great Cistern.'
        },
        dusk: {
          img: 'assets/ingame/tod/crossroads_basin_dusk.webp',
          label: 'Golden Dusk',
          caption: 'Amber horizon light settles over the basin as travelers gather beside glowing roadside campfires.'
        },
        night: {
          img: 'assets/ingame/tod/crossroads_basin_night.webp',
          label: 'Starlit Night',
          caption: 'Indigo starlight washes the stone reservoir while crystal lanterns guide nocturnal scouting parties.'
        }
      }
    },
    {
      id: 'emberroot_thicket',
      name: 'Emberroot Thicket',
      landmark: 'The Heartroot',
      level: 'Lv 31–40',
      moods: {
        day: {
          img: 'assets/ingame/tod/emberroot_thicket_day.webp',
          label: 'Sunlit Day',
          caption: 'Warm shafts of daylight slice through towering amber redwoods anchored in volcanic stone.'
        },
        dusk: {
          img: 'assets/ingame/tod/emberroot_thicket_dusk.webp',
          label: 'Golden Dusk',
          caption: 'Sunset ignites the copper canopy while molten embers begin pulsing beneath the Heartroot.'
        },
        night: {
          img: 'assets/ingame/tod/emberroot_thicket_night.webp',
          label: 'Starlit Night',
          caption: 'Glowing magma roots illuminate the dark thicket floor like veins of living lantern fire.'
        }
      }
    },
    {
      id: 'frostveil_tundra',
      name: 'Frostveil Tundra',
      landmark: 'The Frozen Wave',
      level: 'Lv 61–70',
      moods: {
        day: {
          img: 'assets/ingame/tod/frostveil_tundra_day.webp',
          label: 'Sunlit Day',
          caption: 'Crisp highland sun sparkles across sapphire glacier ridges and wind-carved ice crests.'
        },
        dusk: {
          img: 'assets/ingame/tod/frostveil_tundra_dusk.webp',
          label: 'Golden Dusk',
          caption: 'Rose-gold twilight paints the snowpack as cold blue shadows lengthen across the glacier basin.'
        },
        night: {
          img: 'assets/ingame/tod/frostveil_tundra_night.webp',
          label: 'Starlit Night',
          caption: 'Shifting emerald and cyan auroras shimmer directly overhead above the Frozen Wave.'
        }
      }
    },
    {
      id: 'starfall_spire',
      name: 'Starfall Spire',
      landmark: 'The Fallen Star',
      level: 'Lv 81–90',
      moods: {
        day: {
          img: 'assets/ingame/tod/starfall_spire_day.webp',
          label: 'Sunlit Day',
          caption: 'Thin mountain air crowns the golden crater surrounding the radiant core of the Fallen Star.'
        },
        dusk: {
          img: 'assets/ingame/tod/starfall_spire_dusk.webp',
          label: 'Golden Dusk',
          caption: 'Copper rimlight sweeps across the alpine ridges as the crater shard hums louder at dusk.'
        },
        night: {
          img: 'assets/ingame/tod/starfall_spire_night.webp',
          label: 'Starlit Night',
          caption: 'Deep celestial skies mirror the golden meteor glow across high-altitude obsidian spires.'
        }
      }
    }
  ];

  var DELVES = [
    {
      id: 'ironspire_vaults',
      name: 'The Ironspire Vaults',
      theme: 'Forged Foundry & Automaton Halls',
      img: 'assets/delves/ironspire_vaults.webp'
    },
    {
      id: 'galehollow_canopy',
      name: 'The Galehollow Canopy',
      theme: 'Wind-Swept Root Sanctuaries',
      img: 'assets/delves/galehollow_canopy.webp'
    },
    {
      id: 'prism_vaults',
      name: 'The Prism Vaults',
      theme: 'Refracted Leyline Chambers',
      img: 'assets/delves/prism_vaults.webp'
    },
    {
      id: 'dawnlit_sanctum',
      name: 'The Dawnlit Sanctum',
      theme: 'Sun-Scored Marble Nave',
      img: 'assets/delves/dawnlit_sanctum.webp'
    },
    {
      id: 'sunken_causeway',
      name: 'Sunken Causeway',
      theme: 'Flooded Catacombs & Sluiceways',
      img: 'assets/delves/sunken_causeway.webp'
    },
    {
      id: 'emberroot_hollows',
      name: 'Emberroot Hollows',
      theme: 'Magma-Lit Subterranean Roots',
      img: 'assets/delves/emberroot_hollows.webp'
    },
    {
      id: 'shattered_lumenworks',
      name: 'Shattered Lumenworks',
      theme: 'High-Tier Astral Rift Machinery',
      img: 'assets/delves/shattered_lumenworks.webp'
    }
  ];

  var GALLERY_ITEMS = [
    // --- In-Engine 3D Captures (15) ---
    {
      id: 'live-solstice',
      category: 'ingame',
      categoryLabel: 'In-Engine 3D',
      aspect: 'landscape',
      featured: true,
      src: 'assets/ingame/live/solstice_plaza.webp',
      title: 'Solstice Grand Plaza',
      caption: 'Live 3D capture of the golden central hub with townsfolk, guild envoys, and luminous crystal banners.'
    },
    {
      id: 'live-ironspire',
      category: 'ingame',
      categoryLabel: 'In-Engine 3D',
      aspect: 'landscape',
      featured: true,
      src: 'assets/ingame/live/ironspire_delve_hud.webp',
      title: 'Ironspire Vaults — Live Co-op Delve',
      caption: 'Authentic live delve capture showing the forged-gold 6-slot skill bar, minimap, and subterranean chamber lighting.'
    },
    {
      id: 'live-steel-watch',
      category: 'ingame',
      categoryLabel: 'In-Engine 3D',
      aspect: 'landscape',
      featured: true,
      src: 'assets/ingame/live/steel_watch_crucible.webp',
      title: 'Steel Watch — The Great Crucible',
      caption: 'Iron canyon foundry plaza featuring blacksmiths, market patrols, and a loyal auto-loot companion pet.'
    },
    {
      id: 'live-glaris',
      category: 'ingame',
      categoryLabel: 'In-Engine 3D',
      aspect: 'landscape',
      featured: false,
      src: 'assets/ingame/live/glaris_village.webp',
      title: 'Glaris Hearth Village',
      caption: 'Warm sunlit starter village where new delvers begin their journey north into Ironwood Outskirts.'
    },
    {
      id: 'live-vesperwood',
      category: 'ingame',
      categoryLabel: 'In-Engine 3D',
      aspect: 'landscape',
      featured: false,
      src: 'assets/ingame/live/vesperwood_canopy.webp',
      title: 'Vesperwood Canopy Town',
      caption: 'Elevated timber walkways and lantern-lined bridges spanning the forested Scout academy.'
    },
    {
      id: 'live-runewick',
      category: 'ingame',
      categoryLabel: 'In-Engine 3D',
      aspect: 'landscape',
      featured: false,
      src: 'assets/ingame/live/runewick_observatory.webp',
      title: 'Runewick Observatory Plaza',
      caption: 'Crystalline spires and scholarly plazas where Arcanists chart the shifting Lumen Gates.'
    },
    {
      id: 'live-sunhaven',
      category: 'ingame',
      categoryLabel: 'In-Engine 3D',
      aspect: 'landscape',
      featured: false,
      src: 'assets/ingame/live/sunhaven_courtyard.webp',
      title: 'Sunhaven Dawn Courtyard',
      caption: 'Sun-drenched hillside villas and warm coastal masonry at the heart of the Acolyte academy.'
    },
    {
      id: 'gal-shattered-zaria',
      category: 'ingame',
      categoryLabel: 'In-Engine 3D',
      aspect: 'landscape',
      featured: true,
      src: 'assets/ingame/gallery/shattered_zaria_vista.webp',
      title: 'Shattered Zaria Sky-Islands',
      caption: 'In-engine vista looking out over floating crystal islands high above the cloud sea.'
    },
    {
      id: 'gal-frostveil-peak',
      category: 'ingame',
      categoryLabel: 'In-Engine 3D',
      aspect: 'landscape',
      featured: true,
      src: 'assets/ingame/gallery/frostveil_peak.webp',
      title: 'Frostveil Summit — Cryocore Sentinels',
      caption: 'Climbed glacial peak overlooking crystalline guardians patrolling the Frostveil Tundra.'
    },
    {
      id: 'gal-starfall-peak',
      category: 'ingame',
      categoryLabel: 'In-Engine 3D',
      aspect: 'landscape',
      featured: true,
      src: 'assets/ingame/gallery/starfall_peak.webp',
      title: 'Starfall Spire — Nebula Wyrms',
      caption: 'High-altitude summit look-out where Nebula Wyrms circle the celestial crater.'
    },
    {
      id: 'gal-umbral-night',
      category: 'ingame',
      categoryLabel: 'In-Engine 3D',
      aspect: 'landscape',
      featured: true,
      src: 'assets/ingame/gallery/umbral_rift_night.webp',
      title: 'Umbral Riftwood at Night',
      caption: 'Glowing rift portals illuminate the petrified forest floor after dusk.'
    },
    {
      id: 'gal-windcarved-dusk',
      category: 'ingame',
      categoryLabel: 'In-Engine 3D',
      aspect: 'landscape',
      featured: true,
      src: 'assets/ingame/gallery/windcarved_dusk.webp',
      title: 'Windcarved Steppe at Dusk',
      caption: 'Bronze grasses, wild crimson poppies, and the natural span of the Howling Arch.'
    },
    {
      id: 'gal-crossroads-vista',
      category: 'ingame',
      categoryLabel: 'In-Engine 3D',
      aspect: 'landscape',
      featured: false,
      src: 'assets/ingame/gallery/crossroads_vista.webp',
      title: 'Crossroads Basin Vista',
      caption: 'Sunlit valley overlook framing the ancient stone aqueducts of the Great Cistern.'
    },
    {
      id: 'gal-crossroads-peak',
      category: 'ingame',
      categoryLabel: 'In-Engine 3D',
      aspect: 'landscape',
      featured: false,
      src: 'assets/ingame/gallery/crossroads_peak.webp',
      title: 'Crossroads Highland Peak',
      caption: 'Climbable rocky crags rewarding explorers with summit packs and sweeping valley views.'
    },
    {
      id: 'gal-sunbleached-peak',
      category: 'ingame',
      categoryLabel: 'In-Engine 3D',
      aspect: 'landscape',
      featured: false,
      src: 'assets/ingame/gallery/sunbleached_dunes_peak.webp',
      title: 'Sunbleached Dunes — Apex Riftstalkers',
      caption: 'Endgame sandstone ridges prowled by Apex Riftstalkers above desert ruins.'
    },

    // --- 13 Frontiers Paintings (13) ---
    {
      id: 'zone-ironwood',
      category: 'frontiers',
      categoryLabel: '13 Frontiers',
      aspect: 'landscape',
      featured: false,
      src: 'assets/zones/ironwood_outskirts.webp',
      title: 'Ironwood Outskirts (Lv 1–10)',
      caption: 'Pine borderlands and the Leaning Watch standing guard above the road from Glaris.'
    },
    {
      id: 'zone-crossroads',
      category: 'frontiers',
      categoryLabel: '13 Frontiers',
      aspect: 'landscape',
      featured: true,
      src: 'assets/zones/crossroads_basin.webp',
      title: 'Crossroads Basin (Lv 11–20)',
      caption: 'Aqueduct caravan valley anchored by the monumental Great Cistern.'
    },
    {
      id: 'zone-sunken',
      category: 'frontiers',
      categoryLabel: '13 Frontiers',
      aspect: 'landscape',
      featured: false,
      src: 'assets/zones/sunken_marshlands.webp',
      title: 'Sunken Marshlands (Lv 21–30)',
      caption: 'Misty flooded reedlands surrounding the half-submerged Drowned Belfry.'
    },
    {
      id: 'zone-emberroot',
      category: 'frontiers',
      categoryLabel: '13 Frontiers',
      aspect: 'landscape',
      featured: true,
      src: 'assets/zones/emberroot_thicket.webp',
      title: 'Emberroot Thicket (Lv 31–40)',
      caption: 'Volcanic amber-root redwoods glowing around the towering Heartroot.'
    },
    {
      id: 'zone-windcarved',
      category: 'frontiers',
      categoryLabel: '13 Frontiers',
      aspect: 'landscape',
      featured: false,
      src: 'assets/zones/windcarved_steppe.webp',
      title: 'Windcarved Steppe (Lv 41–50)',
      caption: 'Highland bronze-grass plateau swept by canyon winds beneath the Howling Arch.'
    },
    {
      id: 'zone-gilded',
      category: 'frontiers',
      categoryLabel: '13 Frontiers',
      aspect: 'landscape',
      featured: false,
      src: 'assets/zones/gilded_saltflats.webp',
      title: 'Gilded Saltflats (Lv 51–60)',
      caption: 'White-gold crystal salt plains radiating outward from the towering Sundial.'
    },
    {
      id: 'zone-frostveil',
      category: 'frontiers',
      categoryLabel: '13 Frontiers',
      aspect: 'landscape',
      featured: true,
      src: 'assets/zones/frostveil_tundra.webp',
      title: 'Frostveil Tundra (Lv 61–70)',
      caption: 'Sapphire glacier fissures and frozen spires crowned by the Frozen Wave.'
    },
    {
      id: 'zone-umbral',
      category: 'frontiers',
      categoryLabel: '13 Frontiers',
      aspect: 'landscape',
      featured: false,
      src: 'assets/zones/umbral_riftwood.webp',
      title: 'Umbral Riftwood (Lv 71–80)',
      caption: 'Dusk-lit petrified rift-forest closing in around the ancient Hollow.'
    },
    {
      id: 'zone-starfall',
      category: 'frontiers',
      categoryLabel: '13 Frontiers',
      aspect: 'landscape',
      featured: false,
      src: 'assets/zones/starfall_spire.webp',
      title: 'Starfall Spire (Lv 81–90)',
      caption: 'High-altitude astral crater resting beneath the radiance of the Fallen Star.'
    },
    {
      id: 'zone-zaria',
      category: 'frontiers',
      categoryLabel: '13 Frontiers',
      aspect: 'landscape',
      featured: true,
      src: 'assets/zones/shattered_zaria.webp',
      title: 'Shattered Zaria (Lv 91–100)',
      caption: 'Floating sky-islands and crystal spans leading toward the Broken Crown.'
    },
    {
      id: 'zone-whispering',
      category: 'frontiers',
      categoryLabel: '13 Frontiers',
      aspect: 'landscape',
      featured: false,
      src: 'assets/zones/whispering_boughs.webp',
      title: 'Whispering Boughs (Lv 100–110)',
      caption: 'Bioluminescent emerald forest surrounding the ancient Listening Tree.'
    },
    {
      id: 'zone-quarry',
      category: 'frontiers',
      categoryLabel: '13 Frontiers',
      aspect: 'landscape',
      featured: false,
      src: 'assets/zones/astral_quarry.webp',
      title: 'Astral Quarry (Lv 100–110)',
      caption: 'Stepped amethyst excavations centered on the monumental Prism Drill.'
    },
    {
      id: 'zone-dunes',
      category: 'frontiers',
      categoryLabel: '13 Frontiers',
      aspect: 'landscape',
      featured: false,
      src: 'assets/zones/sunbleached_dunes.webp',
      title: 'Sunbleached Dunes (Lv 100–110)',
      caption: 'Sandstone oasis and forgotten ruins rising around the Buried Colossus.'
    },

    // --- Cities & Delves (13) ---
    {
      id: 'city-solstice',
      category: 'cities_delves',
      categoryLabel: 'Cities & Delves',
      aspect: 'portrait',
      featured: true,
      src: 'assets/cities/solstice.webp',
      title: 'Solstice — Central Citadel',
      caption: 'Golden domes, four stone bridges, and the bustling Grand Bazaar at the realm\'s crossroads.'
    },
    {
      id: 'city-glaris',
      category: 'cities_delves',
      categoryLabel: 'Cities & Delves',
      aspect: 'portrait',
      featured: false,
      src: 'assets/cities/glaris.webp',
      title: 'Glaris — Starter Village',
      caption: 'Warm hearthstone roofs, turning watermills, and welcoming lanterns along the frontier road.'
    },
    {
      id: 'city-steel-watch',
      category: 'cities_delves',
      categoryLabel: 'Cities & Delves',
      aspect: 'portrait',
      featured: false,
      src: 'assets/cities/steel_watch.webp',
      title: 'Steel Watch — Squire Bastion',
      caption: 'Fortified iron terraces and forged foundry plumes overlooking sheer mountain ravines.'
    },
    {
      id: 'city-vesperwood',
      category: 'cities_delves',
      categoryLabel: 'Cities & Delves',
      aspect: 'portrait',
      featured: false,
      src: 'assets/cities/vesperwood.webp',
      title: 'Vesperwood — Scout Canopy',
      caption: 'High-bough timber lodges suspended across misty emerald gorges.'
    },
    {
      id: 'city-runewick',
      category: 'cities_delves',
      categoryLabel: 'Cities & Delves',
      aspect: 'portrait',
      featured: false,
      src: 'assets/cities/runewick.webp',
      title: 'Runewick — Arcanist Citadel',
      caption: 'Crystalline observatory towers balanced above luminous astral chasms.'
    },
    {
      id: 'city-sunhaven',
      category: 'cities_delves',
      categoryLabel: 'Cities & Delves',
      aspect: 'portrait',
      featured: false,
      src: 'assets/cities/sunhaven.webp',
      title: 'Sunhaven — Acolyte Haven',
      caption: 'Sunlit coastal villas rising toward the beacon of Lighthouse Keep.'
    },
    {
      id: 'delve-ironspire',
      category: 'cities_delves',
      categoryLabel: 'Cities & Delves',
      aspect: 'portrait',
      featured: false,
      src: 'assets/delves/ironspire_vaults.webp',
      title: 'Delve: The Ironspire Vaults',
      caption: 'Ancient subterranean foundries guarded by clockwork constructs and molten grates.'
    },
    {
      id: 'delve-galehollow',
      category: 'cities_delves',
      categoryLabel: 'Cities & Delves',
      aspect: 'portrait',
      featured: false,
      src: 'assets/delves/galehollow_canopy.webp',
      title: 'Delve: The Galehollow Canopy',
      caption: 'Hollowed great-tree chambers humming with canyon updrafts and primal beasts.'
    },
    {
      id: 'delve-prism',
      category: 'cities_delves',
      categoryLabel: 'Cities & Delves',
      aspect: 'portrait',
      featured: true,
      src: 'assets/delves/prism_vaults.webp',
      title: 'Delve: The Prism Vaults',
      caption: 'Refracted crystal halls channeling unstable elemental arcs across sealed vaults.'
    },
    {
      id: 'delve-dawnlit',
      category: 'cities_delves',
      categoryLabel: 'Cities & Delves',
      aspect: 'portrait',
      featured: false,
      src: 'assets/delves/dawnlit_sanctum.webp',
      title: 'Delve: The Dawnlit Sanctum',
      caption: 'Sun-pierced marble cathedrals preserving relics of forgotten radiant orders.'
    },
    {
      id: 'delve-sunken',
      category: 'cities_delves',
      categoryLabel: 'Cities & Delves',
      aspect: 'portrait',
      featured: false,
      src: 'assets/delves/sunken_causeway.webp',
      title: 'Delve: Sunken Causeway',
      caption: 'Moss-draped floodgates and submerged arches beneath the marshlands.'
    },
    {
      id: 'delve-emberroot',
      category: 'cities_delves',
      categoryLabel: 'Cities & Delves',
      aspect: 'portrait',
      featured: false,
      src: 'assets/delves/emberroot_hollows.webp',
      title: 'Delve: Emberroot Hollows',
      caption: 'Volcanic root caverns glowing with trapped magma and smoldering timber.'
    },
    {
      id: 'delve-lumenworks',
      category: 'cities_delves',
      categoryLabel: 'Cities & Delves',
      aspect: 'portrait',
      featured: false,
      src: 'assets/delves/shattered_lumenworks.webp',
      title: 'Delve: Shattered Lumenworks',
      caption: 'Endgame fractured machinery spinning suspended above an endless astral rift.'
    },

    // --- Classes & Specializations (12 In-Engine 3D Gear Showcases) ---
    {
      id: 'cls-squire',
      category: 'classes',
      categoryLabel: 'In-Engine 3D Gear',
      aspect: 'portrait',
      featured: false,
      src: 'assets/classes/squire.webp?v=20261225',
      title: 'Squire — Rampar Set (Lv 75)',
      caption: 'In-engine 3D showcase in Steel Watch: Rampar Set, Relic Vanguard Mantle, Seraphic Choirblade & Seraphic Sanctuary.'
    },
    {
      id: 'cls-aegis',
      category: 'classes',
      categoryLabel: 'In-Engine 3D Gear',
      aspect: 'portrait',
      featured: false,
      src: 'assets/classes/spec-aegis.webp?v=20261225',
      title: 'Aegis — Citadan Set (Lv 100)',
      caption: 'In-engine 3D showcase in Solstice: Citadan Set, Seraphic Vanguard Mantle, Sovereign Dawnblade & Sovereign Crownwall.'
    },
    {
      id: 'cls-reaver',
      category: 'classes',
      categoryLabel: 'In-Engine 3D Gear',
      aspect: 'portrait',
      featured: true,
      src: 'assets/classes/spec-reaver.webp?v=20261225',
      title: 'Reaver — Ruinar Set (Lv 100)',
      caption: 'In-engine 3D dual-wield showcase in Steel Watch: Ruinar Set, Sovereign Vanguard Mantle, Sovereign Dawnblade & Sovereign Skycleaver.'
    },
    {
      id: 'cls-scout',
      category: 'classes',
      categoryLabel: 'In-Engine 3D Gear',
      aspect: 'portrait',
      featured: false,
      src: 'assets/classes/scout.webp?v=20261225',
      title: 'Scout — Tempesta Set (Lv 90)',
      caption: 'In-engine 3D showcase in Vesperwood: Tempesta Set, Relic Strider Cloak & Seraphic Halobow.'
    },
    {
      id: 'cls-zephyr',
      category: 'classes',
      categoryLabel: 'In-Engine 3D Gear',
      aspect: 'portrait',
      featured: false,
      src: 'assets/classes/spec-zephyr.webp?v=20261225',
      title: 'Zephyr — Cyclara Set (Lv 100)',
      caption: 'In-engine 3D showcase in Vesperwood: Cyclara Set, Seraphic Strider Cloak & Sovereign Zenithfans.'
    },
    {
      id: 'cls-wayfinder',
      category: 'classes',
      categoryLabel: 'In-Engine 3D Gear',
      aspect: 'portrait',
      featured: false,
      src: 'assets/classes/spec-wayfinder.webp?v=20261225',
      title: 'Wayfinder — Vespar Set (Lv 100)',
      caption: 'In-engine 3D showcase in Vesperwood: Vespar Set, Sovereign Strider Cloak & Sovereign Starbow.'
    },
    {
      id: 'cls-arcanist',
      category: 'classes',
      categoryLabel: 'In-Engine 3D Gear',
      aspect: 'portrait',
      featured: false,
      src: 'assets/classes/arcanist.webp?v=20261225',
      title: 'Arcanist — Emberan Set (Lv 75)',
      caption: 'In-engine 3D showcase in Runewick: Emberan Set, Relic Arcane Shroud & Seraphic Seraphstaff.'
    },
    {
      id: 'cls-prismancer',
      category: 'classes',
      categoryLabel: 'In-Engine 3D Gear',
      aspect: 'portrait',
      featured: true,
      src: 'assets/classes/spec-prismancer.webp?v=20261225',
      title: 'Prismancer — Spectra Set (Lv 100)',
      caption: 'In-engine 3D showcase in Runewick: Spectra Set, Seraphic Arcane Shroud & Sovereign Crownstaff.'
    },
    {
      id: 'cls-mindweaver',
      category: 'classes',
      categoryLabel: 'In-Engine 3D Gear',
      aspect: 'portrait',
      featured: false,
      src: 'assets/classes/spec-mindweaver.webp?v=20261225',
      title: 'Mindweaver — Oracla Set (Lv 100)',
      caption: 'In-engine 3D showcase in Runewick at twilight: Oracla Set, Sovereign Arcane Shroud & Sovereign Astralwand.'
    },
    {
      id: 'cls-acolyte',
      category: 'classes',
      categoryLabel: 'In-Engine 3D Gear',
      aspect: 'portrait',
      featured: false,
      src: 'assets/classes/acolyte.webp?v=20261225',
      title: 'Acolyte — Cantora Set (Lv 75)',
      caption: 'In-engine 3D showcase in Sunhaven: Cantora Set, Seraphic Vanguard Mantle & Seraphic Benediction.'
    },
    {
      id: 'cls-luminar',
      category: 'classes',
      categoryLabel: 'In-Engine 3D Gear',
      aspect: 'portrait',
      featured: false,
      src: 'assets/classes/spec-luminar.webp?v=20261225',
      title: 'Luminar — Solara Set (Lv 100)',
      caption: 'In-engine 3D showcase in Sunhaven: Solara Set, Seraphic Vanguard Mantle & Sovereign Zenithpole.'
    },
    {
      id: 'cls-astralyst',
      category: 'classes',
      categoryLabel: 'In-Engine 3D Gear',
      aspect: 'portrait',
      featured: false,
      src: 'assets/classes/spec-astralyst.webp?v=20261225',
      title: 'Astralyst — Astran Set (Lv 100)',
      caption: 'In-engine 3D showcase in Solstice: Astran Set, Seraphic Vanguard Mantle & Sovereign Crownfists.'
    }
  ];

  global.WORLD_DATA = {
    cities: CITIES,
    zones: ZONES,
    todZones: TOD_ZONES,
    delves: DELVES,
    gallery: GALLERY_ITEMS
  };
})(window);
