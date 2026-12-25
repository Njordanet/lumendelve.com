/**
 * Lumendelve — Six Cities, Thirteen Field Maps & Calibrated World Map Markers
 * All 19 screenshots are real-engine, player-free 16:9 scenic captures.
 */
(function (global) {
  'use strict';

  var VER = '?v=20261225c';

  var CITIES = [
    {
      id: 'solstice',
      type: 'city',
      name: 'Solstice',
      summary: 'Central crossroads citadel linking every region through the Lumen Gates.',
      shot: 'assets/shots/cities/solstice.webp' + VER,
      x: 41.0,
      y: 45.8
    },
    {
      id: 'glaris',
      type: 'city',
      name: 'Glaris',
      summary: 'Sunlit starter village of turning windmills, blossom bridges, and quiet roads.',
      shot: 'assets/shots/cities/glaris.webp' + VER,
      x: 19.5,
      y: 65.5
    },
    {
      id: 'steel_watch',
      type: 'city',
      name: 'Steel Watch',
      summary: 'Mountain iron fortress built around the molten pour of the Great Crucible.',
      shot: 'assets/shots/cities/steel_watch.webp' + VER,
      x: 80.5,
      y: 14.2
    },
    {
      id: 'vesperwood',
      type: 'city',
      name: 'Vesperwood',
      summary: 'Elevated canopy town woven around the branches of the World Tree.',
      shot: 'assets/shots/cities/vesperwood.webp' + VER,
      x: 13.5,
      y: 31.0
    },
    {
      id: 'runewick',
      type: 'city',
      name: 'Runewick',
      summary: 'Arcane observatory citadel of glowing leylines, floating rings, and crystal spires.',
      shot: 'assets/shots/cities/runewick.webp' + VER,
      x: 66.0,
      y: 77.5
    },
    {
      id: 'sunhaven',
      type: 'city',
      name: 'Sunhaven',
      summary: 'Coastal marble villas and twin lighthouses overlooking turquoise waters.',
      shot: 'assets/shots/cities/sunhaven.webp' + VER,
      x: 86.5,
      y: 60.5
    }
  ];

  var MAPS = [
    {
      id: 'ironwood_outskirts',
      type: 'map',
      name: 'Ironwood Outskirts',
      level: 'Lv 1–10',
      summary: 'Golden pine hills, curving rivers, and the Leaning Watch overlooking Glaris.',
      shot: 'assets/shots/maps/ironwood_outskirts.webp' + VER,
      x: 24.0,
      y: 58.0
    },
    {
      id: 'crossroads_basin',
      type: 'map',
      name: 'Crossroads Basin',
      level: 'Lv 11–20',
      summary: 'Sunlit caravan plains crowned by the waterfalls of the Great Cistern.',
      shot: 'assets/shots/maps/crossroads_basin.webp' + VER,
      x: 33.5,
      y: 29.0
    },
    {
      id: 'sunken_marshlands',
      type: 'map',
      name: 'Sunken Marshlands',
      level: 'Lv 21–30',
      summary: 'Flooded reed waters encircling the weathered stonework of the Drowned Belfry.',
      shot: 'assets/shots/maps/sunken_marshlands.webp' + VER,
      x: 47.5,
      y: 23.5
    },
    {
      id: 'emberroot_thicket',
      type: 'map',
      name: 'Emberroot Thicket',
      level: 'Lv 31–40',
      summary: 'Ash-lit groves rooted around the molten fissures of the Heartroot.',
      shot: 'assets/shots/maps/emberroot_thicket.webp' + VER,
      x: 61.5,
      y: 20.5
    },
    {
      id: 'windcarved_steppe',
      type: 'map',
      name: 'Windcarved Steppe',
      level: 'Lv 41–50',
      summary: 'Ribbon-draped bronze highlands sweeping beneath the sandstone span of the Howling Arch.',
      shot: 'assets/shots/maps/windcarved_steppe.webp' + VER,
      x: 78.0,
      y: 35.5
    },
    {
      id: 'gilded_saltflats',
      type: 'map',
      name: 'Gilded Saltflats',
      level: 'Lv 51–60',
      summary: 'Sunlit salt plains anchored by the crystal gnomon of the Sundial.',
      shot: 'assets/shots/maps/gilded_saltflats.webp' + VER,
      x: 83.0,
      y: 50.0
    },
    {
      id: 'frostveil_tundra',
      type: 'map',
      name: 'Frostveil Tundra',
      level: 'Lv 61–70',
      summary: 'Aurora-lit glaciers and ice bridges surrounding the crest of the Frozen Wave.',
      shot: 'assets/shots/maps/frostveil_tundra.webp' + VER,
      x: 69.5,
      y: 61.5
    },
    {
      id: 'umbral_riftwood',
      type: 'map',
      name: 'Umbral Riftwood',
      level: 'Lv 71–80',
      summary: 'Twilight forest of floating stones ringing the turquoise chasm of the Hollow.',
      shot: 'assets/shots/maps/umbral_riftwood.webp' + VER,
      x: 53.5,
      y: 56.5
    },
    {
      id: 'starfall_spire',
      type: 'map',
      name: 'Starfall Spire',
      level: 'Lv 81–90',
      summary: 'Starlit highland caldera radiating from the golden shard of the Fallen Star.',
      shot: 'assets/shots/maps/starfall_spire.webp' + VER,
      x: 46.5,
      y: 70.5
    },
    {
      id: 'shattered_zaria',
      type: 'map',
      name: 'Shattered Zaria',
      level: 'Lv 91–100',
      summary: 'Floating sky-islands and crystal spans suspended around the Broken Crown.',
      shot: 'assets/shots/maps/shattered_zaria.webp' + VER,
      x: 83.0,
      y: 82.0
    },
    {
      id: 'whispering_boughs',
      type: 'map',
      name: 'Whispering Boughs',
      level: 'Lv 100–110',
      summary: 'Sun-dappled emerald glades gathered beneath the lantern-lit branches of the Listening Tree.',
      shot: 'assets/shots/maps/whispering_boughs.webp' + VER,
      x: 22.5,
      y: 34.5
    },
    {
      id: 'astral_quarry',
      type: 'map',
      name: 'Astral Quarry',
      level: 'Lv 100–110',
      summary: 'Amethyst terraces excavated around the glowing crystal shaft of the Prism Drill.',
      shot: 'assets/shots/maps/astral_quarry.webp' + VER,
      x: 57.5,
      y: 74.0
    },
    {
      id: 'sunbleached_dunes',
      type: 'map',
      name: 'Sunbleached Dunes',
      level: 'Lv 100–110',
      summary: 'Sunset desert ridges half-burying the ancient helm of the Buried Colossus.',
      shot: 'assets/shots/maps/sunbleached_dunes.webp' + VER,
      x: 20.0,
      y: 76.5
    }
  ];

  global.WORLD_DATA = Object.freeze({
    cities: CITIES,
    maps: MAPS,
    mapImage: 'assets/map/world-map.webp' + VER
  });
})(window);
