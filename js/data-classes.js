/**
 * Lumendelve — Classes & Level 50 Specializations
 * Authoritative 4->8 progression tree, official emblems, and 16:9 in-engine shots.
 */
(function (global) {
  'use strict';

  var VER = '?v=20261225c';
  var SYM_VER = '?v=20261225c';

  var CLASS_TREE = [
    {
      id: 'squire',
      name: 'Squire',
      kind: 'base',
      baseId: 'squire',
      meta: 'Starter Class · Sword & Shield · Greatsword',
      summary: 'Frontline fighter who holds the line with Perfect Parries and sweeping steel.',
      symbol: 'assets/symbols/squire.webp' + SYM_VER,
      shot: 'assets/shots/specs/squire.webp' + VER,
      codexUrl: 'wiki/#/class/squire',
      specs: [
        {
          id: 'aegis',
          name: 'Aegis',
          kind: 'spec',
          baseId: 'squire',
          meta: 'Level 50 Specialization · Sword & Tower Shield',
          summary: 'Shield-bearing bastion anchoring co-op delves with heavy barriers and seismic slams.',
          symbol: 'assets/symbols/aegis.webp' + SYM_VER,
          shot: 'assets/shots/specs/aegis.webp' + VER,
          codexUrl: 'wiki/#/class/squire'
        },
        {
          id: 'reaver',
          name: 'Reaver',
          kind: 'spec',
          baseId: 'squire',
          meta: 'Level 50 Specialization · Dual Blades & Greatsword',
          summary: 'Dual-wielding frontline striker built for heavy bleeds and relentless armor-breaking pressure.',
          symbol: 'assets/symbols/reaver.webp' + SYM_VER,
          shot: 'assets/shots/specs/reaver.webp' + VER,
          codexUrl: 'wiki/#/class/squire'
        }
      ]
    },
    {
      id: 'scout',
      name: 'Scout',
      kind: 'base',
      baseId: 'scout',
      meta: 'Starter Class · Longbow & Dual Razor Fans',
      summary: 'Agile skirmisher weaving Perfect Evades between bodkin volleys and swift fan strikes.',
      symbol: 'assets/symbols/scout.webp' + SYM_VER,
      shot: 'assets/shots/specs/scout.webp' + VER,
      codexUrl: 'wiki/#/class/scout',
      specs: [
        {
          id: 'zephyr',
          name: 'Zephyr',
          kind: 'spec',
          baseId: 'scout',
          meta: 'Level 50 Specialization · Dual Razor Fans',
          summary: 'Whirlwind melee duelist chaining critical fan flurries and pressurized wind vortices.',
          symbol: 'assets/symbols/zephyr.webp' + SYM_VER,
          shot: 'assets/shots/specs/zephyr.webp' + VER,
          codexUrl: 'wiki/#/class/scout'
        },
        {
          id: 'wayfinder',
          name: 'Wayfinder',
          kind: 'spec',
          baseId: 'scout',
          meta: 'Level 50 Specialization · Radiant Longbow',
          summary: 'Long-range marksman controlling distance with vaulting retreats and armor-piercing shots.',
          symbol: 'assets/symbols/wayfinder.webp' + SYM_VER,
          shot: 'assets/shots/specs/wayfinder.webp' + VER,
          codexUrl: 'wiki/#/class/scout'
        }
      ]
    },
    {
      id: 'arcanist',
      name: 'Arcanist',
      kind: 'base',
      baseId: 'arcanist',
      meta: 'Starter Class · Arcane Staff & Focus',
      summary: 'Elemental caster chaining fire, ice, and instant blinks across wide battlefields.',
      symbol: 'assets/symbols/arcanist.webp' + SYM_VER,
      shot: 'assets/shots/specs/arcanist.webp' + VER,
      codexUrl: 'wiki/#/class/arcanist',
      specs: [
        {
          id: 'prismancer',
          name: 'Prismancer',
          kind: 'spec',
          baseId: 'arcanist',
          meta: 'Level 50 Specialization · Elemental Staff',
          summary: 'Elemental convergence mage detonating burn, chill, and chain lightning across whole rooms.',
          symbol: 'assets/symbols/prismancer.webp' + SYM_VER,
          shot: 'assets/shots/specs/prismancer.webp' + VER,
          codexUrl: 'wiki/#/class/arcanist'
        },
        {
          id: 'mindweaver',
          name: 'Mindweaver',
          kind: 'spec',
          baseId: 'arcanist',
          meta: 'Level 50 Specialization · Wand & Focus',
          summary: 'Psionic controller shattering defenses, interrupting casts, and collapsing gravity wells.',
          symbol: 'assets/symbols/mindweaver.webp' + SYM_VER,
          shot: 'assets/shots/specs/mindweaver.webp' + VER,
          codexUrl: 'wiki/#/class/arcanist'
        }
      ]
    },
    {
      id: 'acolyte',
      name: 'Acolyte',
      kind: 'base',
      baseId: 'acolyte',
      meta: 'Starter Class · Lumen Rod & Gauntlets',
      summary: 'Radiant protector weaving shared party barriers, steady heals, and solar smites.',
      symbol: 'assets/symbols/acolyte.webp' + SYM_VER,
      shot: 'assets/shots/specs/acolyte.webp' + VER,
      codexUrl: 'wiki/#/class/acolyte',
      specs: [
        {
          id: 'luminar',
          name: 'Luminar',
          kind: 'spec',
          baseId: 'acolyte',
          meta: 'Level 50 Specialization · Lumen Rod',
          summary: 'Radiant healer fortifying parties with cleansing hymns, barriers, and pillars of light.',
          symbol: 'assets/symbols/luminar.webp' + SYM_VER,
          shot: 'assets/shots/specs/luminar.webp' + VER,
          codexUrl: 'wiki/#/class/acolyte'
        },
        {
          id: 'astralyst',
          name: 'Astralyst',
          kind: 'spec',
          baseId: 'acolyte',
          meta: 'Level 50 Specialization · Starforged Gauntlets',
          summary: 'Close-quarters battle-cleric sustaining allies through starlight knuckle combos and lifesteal.',
          symbol: 'assets/symbols/astralyst.webp' + SYM_VER,
          shot: 'assets/shots/specs/astralyst.webp' + VER,
          codexUrl: 'wiki/#/class/acolyte'
        }
      ]
    }
  ];

  var SPECIALIZATIONS = [];
  var ALL_NODES = {};

  CLASS_TREE.forEach(function (base) {
    ALL_NODES[base.id] = base;
    base.specs.forEach(function (spec) {
      ALL_NODES[spec.id] = spec;
      SPECIALIZATIONS.push(spec);
    });
  });

  global.CLASS_DATA = Object.freeze({
    defaultId: 'reaver',
    tree: CLASS_TREE,
    specs: SPECIALIZATIONS,
    byId: ALL_NODES
  });
})(window);
