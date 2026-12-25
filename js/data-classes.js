/**
 * Lumendelve — Playable Classes, Lv 50 Specializations, Official Symbols & Real In-Engine Gear
 * Skill names, tags, descriptions, symbols, and featured gear match verified game data.
 */
(function (global) {
  'use strict';

  var VER = '?v=20261225';

  var CLASSES_DATA = [
    {
      id: 'squire',
      name: 'Squire',
      archetype: 'Frontline Melee',
      role: 'Vanguard & Bruiser',
      homeCity: 'Steel Watch',
      cityId: 'steel_watch',
      weapons: 'Sword & Shield · Dual 1H Blades · Greatsword',
      accent: '#E59A3C',
      accentSoft: 'rgba(229, 154, 60, 0.22)',
      symbol: 'assets/symbols/squire.webp' + VER,
      portrait: 'assets/classes/squire.webp' + VER,
      featuredGear: {
        armorSet: 'Rampar Set (Lv 75)',
        backPiece: 'Relic Vanguard Mantle',
        weapons: 'Seraphic Choirblade & Seraphic Sanctuary',
        backdrop: 'Steel Watch · Day'
      },
      tagline: 'Tempered in the iron canyons of Steel Watch.',
      description:
        'Unshakeable frontline fighters who shatter enemy posture with timed Perfect Parries, twin blades, and sweeping heavy arcs. Hold the line for your party or cleave straight through hostile formations.',
      pillars: ['Perfect Parry Mastery', 'Shield, Dual Blades & Greatsword', 'Frontline Durability'],
      skills: [
        {
          id: 'heavy_slash',
          name: 'Heavy Slash',
          tag: 'Physical',
          desc: 'Reliable single-target steel strike forged for steady frontline pressure.',
          icon: 'assets/skills/heavy_slash.webp'
        },
        {
          id: 'squire_charge',
          name: 'Vanguard Crash',
          tag: 'Physical · Interrupt',
          desc: 'Charge forward into battle, interrupting enemy casts and applying 2 Sunder.',
          icon: 'assets/skills/squire_charge.webp'
        },
        {
          id: 'whirlwind_sweep',
          name: 'Whirlwind Sweep',
          tag: 'AoE · Bleed',
          desc: '360° spinning steel sweep that carves through surrounding foes with Bleed.',
          icon: 'assets/skills/whirlwind_sweep.webp'
        },
        {
          id: 'iron_guard',
          name: 'Iron Guard',
          tag: 'Guard · Defense',
          desc: 'Raise your iron defense, reducing incoming hit damage by 50%.',
          icon: 'assets/skills/iron_guard.webp'
        }
      ],
      specs: [
        {
          id: 'aegis',
          name: 'Aegis',
          role: 'Tank & Parry Bastion',
          unlock: 'Lv 50 Spec',
          weaponFocus: 'Sword & Tower Shield',
          symbol: 'assets/symbols/aegis.webp' + VER,
          portrait: 'assets/classes/spec-aegis.webp' + VER,
          featuredGear: {
            armorSet: 'Citadan Set (Lv 100)',
            backPiece: 'Seraphic Vanguard Mantle',
            weapons: 'Sovereign Dawnblade & Sovereign Crownwall',
            backdrop: 'Solstice · Day'
          },
          passiveName: 'Steadfast Bulwark',
          passiveDesc: 'Strengthens guard damage reduction and grants +15% Barrier on every Perfect Parry.',
          description:
            'Living fortresses who turn every boss windup into radiant counter-momentum. Aegis commanders anchor four-player delves with tectonic slams and impenetrable wards.',
          skills: [
            {
              id: 'bastion_cleave',
              name: 'Bastion Cleave',
              tag: 'Lv 50 · Sustain',
              desc: 'Wide frontline sweep restoring 8% Max HP as you hold aggro.',
              icon: 'assets/skills/bastion_cleave.webp'
            },
            {
              id: 'titans_guillotine',
              name: "Titan's Guillotine",
              tag: 'Lv 54 · Armor Pierce',
              desc: 'Blink into melee reach and unleash a 25% armor-piercing overhead slash.',
              icon: 'assets/skills/titans_guillotine.webp'
            },
            {
              id: 'juggernaut_vigor',
              name: 'Signet of the Bulwark',
              tag: 'Lv 62 · Counter',
              desc: 'Timed guard counter that detonates forward and weaves +14% Barrier.',
              icon: 'assets/skills/juggernaut_vigor.webp'
            },
            {
              id: 'worldbreaker_quake',
              name: 'Worldbreaker Quake',
              tag: 'Lv 82 Capstone',
              desc: '360° tectonic shield slam that ruptures stone and surrounds you in Barrier.',
              icon: 'assets/skills/worldbreaker_quake.webp'
            }
          ]
        },
        {
          id: 'reaver',
          name: 'Reaver',
          role: 'Dual-Wield & Heavy DPS',
          unlock: 'Lv 50 Spec',
          weaponFocus: 'Dual 1H Blades (Sword & Axe) · Greatsword',
          symbol: 'assets/symbols/reaver.webp' + VER,
          portrait: 'assets/classes/spec-reaver.webp' + VER,
          featuredGear: {
            armorSet: 'Ruinar Set (Lv 100)',
            backPiece: 'Sovereign Vanguard Mantle',
            weapons: 'Sovereign Dawnblade & Sovereign Skycleaver',
            backdrop: 'Steel Watch · Golden Hour'
          },
          passiveName: 'Relentless Edge',
          passiveDesc: 'Grants +12% armor penetration and refunds cooldown on devastating heavy cleaves.',
          description:
            'Relentless frontline executioners who dual-wield sword and axe or swing towering greatswords to stack crimson Bleeds and detonate them in swirling storms of steel.',
          skills: [
            {
              id: 'sanguine_sweep',
              name: 'Sanguine Sweep',
              tag: 'Lv 50 · Bleed',
              desc: 'Dual crimson arc slicing wide and inflicting heavy stacking Bleed.',
              icon: 'assets/skills/sanguine_sweep.webp'
            },
            {
              id: 'executioners_rend',
              name: "Executioner's Rend",
              tag: 'Lv 54 · Finisher',
              desc: 'Twin-slash single-target finisher engineered to sever staggered foes.',
              icon: 'assets/skills/executioners_rend.webp'
            },
            {
              id: 'ravenous_edge',
              name: 'Signet of Pursuit',
              tag: 'Lv 64 · Gap Closer',
              desc: 'Armor-piercing leap strike that closes distance in a single brutal arc.',
              icon: 'assets/skills/ravenous_edge.webp'
            },
            {
              id: 'bloodstorm_cyclone',
              name: 'Bloodstorm Cyclone',
              tag: 'Lv 80 Capstone',
              desc: '360° crimson cyclone that detonates active Bleeds across all nearby enemies.',
              icon: 'assets/skills/bloodstorm_cyclone.webp'
            }
          ]
        }
      ]
    },
    {
      id: 'scout',
      name: 'Scout',
      archetype: 'Agility & Tempo DPS',
      role: 'Skirmisher & Marksman',
      homeCity: 'Vesperwood',
      cityId: 'vesperwood',
      weapons: 'Longbow · Dual Razor Fans',
      accent: '#34D399',
      accentSoft: 'rgba(52, 211, 153, 0.22)',
      symbol: 'assets/symbols/scout.webp' + VER,
      portrait: 'assets/classes/scout.webp' + VER,
      featuredGear: {
        armorSet: 'Tempesta Set (Lv 90)',
        backPiece: 'Relic Strider Cloak',
        weapons: 'Seraphic Halobow',
        backdrop: 'Vesperwood · Day'
      },
      tagline: 'Swift as wind across the canopy skybridges of Vesperwood.',
      description:
        'Razor-sharp agility fighters who weave between danger with Perfect Evades and relentless critical strikes. Rain bodkin volleys from the high ground or dance close with twin razor fans.',
      pillars: ['Perfect Evade Tempo', 'Critical Strike Chains', 'Bow & Razor Fans'],
      skills: [
        {
          id: 'piercing_shot',
          name: 'Piercing Shot',
          tag: 'Bow · Pierce',
          desc: 'Bodkin arrow loosed with precision, ignoring 20% Physical Defense.',
          icon: 'assets/skills/piercing_shot.webp'
        },
        {
          id: 'twin_fang',
          name: 'Twin Fang',
          tag: 'Fans · Crit Refund',
          desc: 'Rapid 2-hit razor fan strike whose critical hits refund cooldown.',
          icon: 'assets/skills/twin_fang.webp'
        },
        {
          id: 'scatter_volley',
          name: 'Scatter Volley',
          tag: 'AoE · Wind',
          desc: 'Wide cone of gale-fletched arrows sweeping packs across the field.',
          icon: 'assets/skills/scatter_volley.webp'
        },
        {
          id: 'evasive_step',
          name: 'Evasive Step',
          tag: 'Evade · Mobility',
          desc: '4.5m agile dodge dash with a crisp Perfect Evade counter window.',
          icon: 'assets/skills/evasive_step.webp'
        }
      ],
      specs: [
        {
          id: 'zephyr',
          name: 'Zephyr',
          role: 'Tempo Blade Skirmisher',
          unlock: 'Lv 50 Spec',
          weaponFocus: 'Dual Razor Fans',
          symbol: 'assets/symbols/zephyr.webp' + VER,
          portrait: 'assets/classes/spec-zephyr.webp' + VER,
          featuredGear: {
            armorSet: 'Cyclara Set (Lv 100)',
            backPiece: 'Seraphic Strider Cloak',
            weapons: 'Sovereign Zenithfans',
            backdrop: 'Vesperwood · Sunrise'
          },
          passiveName: 'Gale Momentum',
          passiveDesc: 'Critical strikes surge your tempo, granting +15% Haste to keep flurries unbroken.',
          description:
            'Whirlwind duelists who turn steel fans into howling tempests. Zephyrs thrive inside melee chaos, chaining rapid crits and spinning deflect vortices.',
          skills: [
            {
              id: 'gale_fan_arc',
              name: 'Gale Fan Arc',
              tag: 'Lv 50 · Wind',
              desc: 'Razor-fan crescent slicing forward on a pressurized blade of wind.',
              icon: 'assets/skills/gale_fan_arc.webp'
            },
            {
              id: 'cyclone_fang',
              name: 'Cyclone Fang',
              tag: 'Lv 54 · Bleed Flurry',
              desc: '3-hit rapid razor fan flurry that carves stacking Bleed into targets.',
              icon: 'assets/skills/cyclone_fang.webp'
            },
            {
              id: 'phantom_edge',
              name: 'Signet of the Cyclone',
              tag: 'Lv 66 · Deflect',
              desc: 'Spinning gale vortex that deflects pressure while punishing close threats.',
              icon: 'assets/skills/phantom_edge.webp'
            },
            {
              id: 'tempest_spiral',
              name: 'Tempest Spiral',
              tag: 'Lv 79 Capstone',
              desc: 'Howling wind-blade vortex tearing through every enemy in the storm.',
              icon: 'assets/skills/tempest_spiral.webp'
            }
          ]
        },
        {
          id: 'wayfinder',
          name: 'Wayfinder',
          role: 'Long-Range Marksman',
          unlock: 'Lv 50 Spec',
          weaponFocus: 'Radiant Longbow',
          symbol: 'assets/symbols/wayfinder.webp' + VER,
          portrait: 'assets/classes/spec-wayfinder.webp' + VER,
          featuredGear: {
            armorSet: 'Vespar Set (Lv 100)',
            backPiece: 'Sovereign Strider Cloak',
            weapons: 'Sovereign Starbow',
            backdrop: 'Vesperwood · Golden Hour'
          },
          passiveName: 'Farshot Precision',
          passiveDesc: 'Grants +15% critical chance and +20% damage against targets beyond 6 meters.',
          description:
            'Horizon-eyed archers who command distance with vaulting retreats and luminous arrow rains. Rewarding clean positioning with star-forged sniper shots.',
          skills: [
            {
              id: 'lumen_volley',
              name: 'Lumen Volley',
              tag: 'Lv 50 · AoE Bow',
              desc: 'Radiant arrow rain showering the field while bypassing 20% Defense.',
              icon: 'assets/skills/lumen_volley.webp'
            },
            {
              id: 'starfall_piercer',
              name: 'Starfall Piercer',
              tag: 'Lv 54 · Sniper',
              desc: 'Charged long-range sniper shot with +30% armor penetration.',
              icon: 'assets/skills/starfall_piercer.webp'
            },
            {
              id: 'windrunner_quiver',
              name: 'Signet of the Horizon',
              tag: 'Lv 63 · Vault',
              desc: '5.5m acrobatic back-vault paired with a chilling counter arrow.',
              icon: 'assets/skills/windrunner_quiver.webp'
            },
            {
              id: 'astral_railshot',
              name: 'Astral Railshot',
              tag: 'Lv 81 Capstone',
              desc: 'Star-forged lance arrow blazing cleanly through distant priority targets.',
              icon: 'assets/skills/astral_railshot.webp'
            }
          ]
        }
      ]
    },
    {
      id: 'arcanist',
      name: 'Arcanist',
      archetype: 'Elemental & Psionic Caster',
      role: 'Arcane Weaver & Controller',
      homeCity: 'Runewick',
      cityId: 'runewick',
      weapons: 'Arcane Staff · Wand + Focus Shield',
      accent: '#38BDF8',
      accentSoft: 'rgba(56, 189, 248, 0.24)',
      symbol: 'assets/symbols/arcanist.webp' + VER,
      portrait: 'assets/classes/arcanist.webp' + VER,
      featuredGear: {
        armorSet: 'Emberan Set (Lv 75)',
        backPiece: 'Relic Arcane Shroud',
        weapons: 'Seraphic Seraphstaff',
        backdrop: 'Runewick · Day'
      },
      tagline: 'Calculated precision from the crystalline observatories of Runewick.',
      description:
        'Masters of elemental affinities and resonant fracture magic. Chain Fire, Ice, Water, and Psychic spells across wide battlefields while blinking cleanly past incoming blows.',
      pillars: ['Elemental Resonance', 'Crowd Control & Chill', 'Phase Blink Mobility'],
      skills: [
        {
          id: 'ember_bolt',
          name: 'Ember Bolt',
          tag: 'Fire · Core',
          desc: 'Reliable searing Fire bolt built to weave swiftly between high-impact casts.',
          icon: 'assets/skills/ember_bolt.webp'
        },
        {
          id: 'frost_lance',
          name: 'Frost Lance',
          tag: 'Ice · Chill',
          desc: 'Crisp Ice and Water lance that punctures foes and applies Chill.',
          icon: 'assets/skills/frost_lance.webp'
        },
        {
          id: 'tidal_vortex',
          name: 'Tidal Vortex',
          tag: 'AoE · Water',
          desc: 'Swirling arcane torrent pulling chaos together and applying Chill.',
          icon: 'assets/skills/tidal_vortex.webp'
        },
        {
          id: 'phase_blink',
          name: 'Phase Blink',
          tag: 'Mobility · Haste',
          desc: '7.5m instant arcane teleport leaving an echo burst and boosting Cast Speed.',
          icon: 'assets/skills/phase_blink.webp'
        }
      ],
      specs: [
        {
          id: 'prismancer',
          name: 'Prismancer',
          role: 'Elemental Convergence DPS',
          unlock: 'Lv 50 Spec',
          weaponFocus: 'Grand Elemental Staff',
          symbol: 'assets/symbols/prismancer.webp' + VER,
          portrait: 'assets/classes/spec-prismancer.webp' + VER,
          featuredGear: {
            armorSet: 'Spectra Set (Lv 100)',
            backPiece: 'Seraphic Arcane Shroud',
            weapons: 'Sovereign Crownstaff',
            backdrop: 'Runewick · Golden Hour'
          },
          passiveName: 'Prismatic Resonance',
          passiveDesc: 'Alternating Fire and Ice spells amplifies elemental potency by +14%.',
          description:
            'Conductors of lightning, flame, and maelstrom who balance opposing elements to detonate Burn and Chill simultaneously across entire delve chambers.',
          skills: [
            {
              id: 'thunderstrike',
              name: 'Chain Thunderstrike',
              tag: 'Lv 50 · Storm',
              desc: 'Arcing lightning storm jumping briskly from target to target.',
              icon: 'assets/skills/thunderstrike.webp'
            },
            {
              id: 'gale_tempest',
              name: 'Gale Tempest',
              tag: 'Lv 52 · Wind & Chill',
              desc: 'Howling elemental cyclone engulfing groups in biting Chill.',
              icon: 'assets/skills/gale_tempest.webp'
            },
            {
              id: 'abyssal_maelstrom',
              name: 'Abyssal Maelstrom',
              tag: 'Lv 78 Capstone',
              desc: 'Crushing arcane whirlpool that violently detonates active Chill.',
              icon: 'assets/skills/abyssal_maelstrom.webp'
            },
            {
              id: 'solstice_supernova',
              name: 'Solstice Supernova',
              tag: 'Lv 83 Capstone',
              desc: 'Blinding solar convergence that detonates Burn in a massive flare.',
              icon: 'assets/skills/solstice_supernova.webp'
            }
          ]
        },
        {
          id: 'mindweaver',
          name: 'Mindweaver',
          role: 'Psionic Control & Shred',
          unlock: 'Lv 50 Spec',
          weaponFocus: 'Resonant Wand & Focus',
          symbol: 'assets/symbols/mindweaver.webp' + VER,
          portrait: 'assets/classes/spec-mindweaver.webp' + VER,
          featuredGear: {
            armorSet: 'Oracla Set (Lv 100)',
            backPiece: 'Sovereign Arcane Shroud',
            weapons: 'Sovereign Astralwand',
            backdrop: 'Runewick · Twilight'
          },
          passiveName: 'Psychic Pierce',
          passiveDesc: 'Ignores 20% Special Defense and extends the duration of Chill and slowing fields.',
          description:
            'Cerebral tacticians who bend enemy defenses, fracture casts mid-chant, and collapse gravity wells over Mind-Shackled foes.',
          skills: [
            {
              id: 'psychic_pulse',
              name: 'Psychic Pulse',
              tag: 'Lv 50 · Control',
              desc: 'Wide psionic shockwave binding foes with Mind-Shackle and Chill.',
              icon: 'assets/skills/psychic_pulse.webp'
            },
            {
              id: 'psyche_lance',
              name: 'Psyche Lance',
              tag: 'Lv 54 · Shred',
              desc: 'Focused psychic beam that shreds both Magic and Physical Defense by 20%.',
              icon: 'assets/skills/psyche_lance.webp'
            },
            {
              id: 'temporal_warp',
              name: 'Signet of Fracture',
              tag: 'Lv 65 · Interrupt',
              desc: 'Psychic cast-interrupt that empowers your next spell by +30%.',
              icon: 'assets/skills/temporal_warp.webp'
            },
            {
              id: 'eclipse_singularity',
              name: 'Eclipse Singularity',
              tag: 'Lv 80 Capstone',
              desc: 'Gravity collapse that detonates Mind-Shackle in a crushing void surge.',
              icon: 'assets/skills/eclipse_singularity.webp'
            }
          ]
        }
      ]
    },
    {
      id: 'acolyte',
      name: 'Acolyte',
      archetype: 'Light & Support',
      role: 'Warden & Battle-Cleric',
      homeCity: 'Sunhaven',
      cityId: 'sunhaven',
      weapons: 'Lumen Rod · Runic Gauntlets',
      accent: '#F4C542',
      accentSoft: 'rgba(244, 197, 66, 0.24)',
      symbol: 'assets/symbols/acolyte.webp' + VER,
      portrait: 'assets/classes/acolyte.webp' + VER,
      featuredGear: {
        armorSet: 'Cantora Set (Lv 75)',
        backPiece: 'Seraphic Vanguard Mantle',
        weapons: 'Seraphic Benediction',
        backdrop: 'Sunhaven · Golden Hour'
      },
      tagline: 'Born beneath the sunlit terraces and lighthouse of Sunhaven.',
      description:
        'Radiant protectors who mend allies mid-fight, weave shared party Barriers, and smite shadow threats with solar flame. Equally decisive behind a Lumen Rod or forged runic gauntlets.',
      pillars: ['Party Heals & Barriers', 'Radiant Smite', 'Rod or Battle Gauntlets'],
      skills: [
        {
          id: 'light_smite',
          name: 'Light Smite',
          tag: 'Light · Core',
          desc: 'Swift, spammable radiant bolt keeping offensive pressure between wards.',
          icon: 'assets/skills/light_smite.webp'
        },
        {
          id: 'mend',
          name: 'Mend',
          tag: 'Heal · Regen',
          desc: 'Warm surge of restorative Light that heals and leaves lingering Regen.',
          icon: 'assets/skills/mend.webp'
        },
        {
          id: 'sanctuary',
          name: 'Sanctuary Hymn',
          tag: 'Party Heal',
          desc: 'Resonant chime restoring health and Regen to nearby allies.',
          icon: 'assets/skills/sanctuary.webp'
        },
        {
          id: 'shared_aegis',
          name: 'Shared Aegis',
          tag: 'Party Ward',
          desc: 'Projects 65% damage reduction and a 14% Barrier across your party.',
          icon: 'assets/skills/shared_aegis.webp'
        }
      ],
      specs: [
        {
          id: 'luminar',
          name: 'Luminar',
          role: 'Radiant Healer & Ward',
          unlock: 'Lv 50 Spec',
          weaponFocus: 'Sunlit Lumen Rod',
          symbol: 'assets/symbols/luminar.webp' + VER,
          portrait: 'assets/classes/spec-luminar.webp' + VER,
          featuredGear: {
            armorSet: 'Solara Set (Lv 100)',
            backPiece: 'Seraphic Vanguard Mantle',
            weapons: 'Sovereign Zenithpole',
            backdrop: 'Sunhaven · Sunrise'
          },
          passiveName: 'Radiant Conduit',
          passiveDesc: 'Amplifies all healing by +18% and fortifies allies with a cleansing ward.',
          description:
            'Beacons of unyielding daylight who turn lethal boss phases into effortless recoveries. Luminars pair cleansing hymns with pillars of solar judgment.',
          skills: [
            {
              id: 'sanctum_ward',
              name: 'Signet of Sanctuary',
              tag: 'Lv 50 · Party Ward',
              desc: 'Envelops your party in Barrier, +15% Defense, and steady Regen.',
              icon: 'assets/skills/sanctum_ward.webp'
            },
            {
              id: 'solar_verdict',
              name: 'Solar Verdict',
              tag: 'Lv 54 · Light Burst',
              desc: 'Calls down a searing pillar of light that punishes Marked foes.',
              icon: 'assets/skills/solar_verdict.webp'
            },
            {
              id: 'sunburst_hymn',
              name: 'Sunburst Hymn',
              tag: 'Lv 60 · Cleanse',
              desc: 'Clutch party-wide burst heal with status cleanse and protective Barrier.',
              icon: 'assets/skills/sunburst_hymn.webp'
            },
            {
              id: 'dawnbreak_aphelion',
              name: 'Dawnbreak Aphelion',
              tag: 'Lv 82 Capstone',
              desc: 'Radiant solar scourge that scorches foes while shielding the squad.',
              icon: 'assets/skills/dawnbreak_aphelion.webp'
            }
          ]
        },
        {
          id: 'astralyst',
          name: 'Astralyst',
          role: 'Battle-Cleric Hybrid',
          unlock: 'Lv 50 Spec',
          weaponFocus: 'Starforged Gauntlets',
          symbol: 'assets/symbols/astralyst.webp' + VER,
          portrait: 'assets/classes/spec-astralyst.webp' + VER,
          featuredGear: {
            armorSet: 'Astran Set (Lv 100)',
            backPiece: 'Seraphic Vanguard Mantle',
            weapons: 'Sovereign Crownfists',
            backdrop: 'Solstice · Golden Hour'
          },
          passiveName: 'Astral Light Field',
          passiveDesc: 'Boosts Light and Water damage by +12% and pulses an 8% Lifesteal aura on crits.',
          description:
            'Close-quarters brawlers channeling starlight through heavy runic gauntlets. Every knuckle combo sustains the squad through resonant lifesteal shockwaves.',
          skills: [
            {
              id: 'astral_combination',
              name: 'Astral Combination',
              tag: 'Lv 50 · Gauntlets',
              desc: 'Rapid 2-hit starlight gauntlet arc striking cleanly at melee tempo.',
              icon: 'assets/skills/astral_combination.webp'
            },
            {
              id: 'meteor_breaker',
              name: 'Meteor Breaker',
              tag: 'Lv 54 · Sunder Combo',
              desc: '3-hit celestial knuckle combo shattering enemy armor with Sunder.',
              icon: 'assets/skills/meteor_breaker.webp'
            },
            {
              id: 'celestial_vigor',
              name: 'Signet of Resonance',
              tag: 'Lv 62 · Parry Burst',
              desc: 'Runic parry-burst shockwave punishing incoming strikes at point-blank range.',
              icon: 'assets/skills/celestial_vigor.webp'
            },
            {
              id: 'astral_nova_slam',
              name: 'Astral Nova Slam',
              tag: 'Lv 78 Capstone',
              desc: 'Overhead supernova gauntlet slam detonating active Burn in blinding light.',
              icon: 'assets/skills/astral_nova_slam.webp'
            }
          ]
        }
      ]
    }
  ];

  global.CLASSES_DATA = CLASSES_DATA;
})(window);
