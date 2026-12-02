(function () {
  'use strict';

  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  let prefersReducedMotion = reducedMotionQuery.matches;

  /* ------------------------------------------------------------------------
     1. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  const navToggle = document.getElementById('nav-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');

  function setDrawerOpen(open) {
    if (!navToggle || !mobileDrawer) return;
    mobileDrawer.classList.toggle('is-open', open);
    mobileDrawer.setAttribute('aria-hidden', String(!open));
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
    document.body.style.overflow = open ? 'hidden' : '';
  }

  if (navToggle && mobileDrawer) {
    navToggle.addEventListener('click', function () {
      const isOpen = mobileDrawer.classList.contains('is-open');
      setDrawerOpen(!isOpen);
    });

    mobileDrawer.querySelectorAll('[data-drawer-close]').forEach(function (el) {
      el.addEventListener('click', function () {
        setDrawerOpen(false);
      });
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && mobileDrawer.classList.contains('is-open')) {
        setDrawerOpen(false);
        navToggle.focus();
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 768 && mobileDrawer.classList.contains('is-open')) {
        setDrawerOpen(false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     2. Hero Ambient Glow & Lumen Embers Canvas
     ------------------------------------------------------------------------ */
  const hero = document.querySelector('.hero');
  const canvas = document.getElementById('lumen-embers');

  if (hero) {
    hero.addEventListener(
      'pointermove',
      function (event) {
        if (prefersReducedMotion || event.pointerType === 'touch') return;
        const rect = hero.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const x = (((event.clientX - rect.left) / rect.width) * 100).toFixed(2);
        const y = (((event.clientY - rect.top) / rect.height) * 100).toFixed(2);
        hero.style.setProperty('--glow-x', x + '%');
        hero.style.setProperty('--glow-y', y + '%');
      },
      { passive: true }
    );
  }

  function initEmberCanvas() {
    if (!canvas || !hero) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const palette = [
      { color: '251, 191, 36', weight: 0.52 },
      { color: '245, 158, 11', weight: 0.22 },
      { color: '56, 189, 248', weight: 0.16 },
      { color: '45, 212, 191', weight: 0.1 },
    ];

    let width = 0;
    let height = 0;
    let particles = [];
    let rafId = 0;
    let lastTime = 0;

    function pickColor() {
      const r = Math.random();
      let acc = 0;
      for (let i = 0; i < palette.length; i += 1) {
        acc += palette[i].weight;
        if (r <= acc) return palette[i].color;
      }
      return palette[0].color;
    }

    function createParticle(spawnAtBottom) {
      return {
        x: Math.random() * width,
        y: spawnAtBottom ? height + Math.random() * 40 : Math.random() * height,
        vy: -(12 + Math.random() * 22),
        vx: (Math.random() - 0.5) * 9,
        swayAmp: 6 + Math.random() * 14,
        swayFreq: 0.4 + Math.random() * 0.9,
        phase: Math.random() * Math.PI * 2,
        radius: 1.1 + Math.random() * 2.0,
        alpha: 0.28 + Math.random() * 0.48,
        rgb: pickColor(),
      };
    }

    function drawStaticFrame() {
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        const glowRadius = p.radius * 3.4;
        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, glowRadius);
        grad.addColorStop(0, 'rgba(' + p.rgb + ', ' + p.alpha.toFixed(3) + ')');
        grad.addColorStop(0.45, 'rgba(' + p.rgb + ', ' + (p.alpha * 0.35).toFixed(3) + ')');
        grad.addColorStop(1, 'rgba(' + p.rgb + ', 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, glowRadius, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function resize() {
      const rect = hero.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = width < 640 ? 20 : width < 1024 ? 30 : 40;
      particles = [];
      for (let i = 0; i < targetCount; i += 1) {
        particles.push(createParticle(false));
      }
      drawStaticFrame();
    }

    function tick(now) {
      if (prefersReducedMotion || document.hidden) {
        rafId = 0;
        return;
      }

      const dt = lastTime ? Math.min((now - lastTime) / 1000, 0.05) : 0.016;
      lastTime = now;
      const elapsedSec = now * 0.001;

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        p.y += p.vy * dt;
        p.x += (p.vx + Math.sin(elapsedSec * p.swayFreq + p.phase) * p.swayAmp) * dt;

        if (p.y < -20 || p.x < -30 || p.x > width + 30) {
          particles[i] = createParticle(true);
        }

        const fadeTop = Math.min(1, Math.max(0, p.y / (height * 0.25)));
        const currentAlpha = p.alpha * (0.25 + 0.75 * fadeTop);
        const glowRadius = p.radius * 3.4;
        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, glowRadius);
        grad.addColorStop(0, 'rgba(' + p.rgb + ', ' + currentAlpha.toFixed(3) + ')');
        grad.addColorStop(0.45, 'rgba(' + p.rgb + ', ' + (currentAlpha * 0.35).toFixed(3) + ')');
        grad.addColorStop(1, 'rgba(' + p.rgb + ', 0)');

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, glowRadius, 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = window.requestAnimationFrame(tick);
    }

    function start() {
      if (prefersReducedMotion || document.hidden || rafId) return;
      lastTime = 0;
      rafId = window.requestAnimationFrame(tick);
    }

    function stop() {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
      drawStaticFrame();
    }

    resize();
    if (!prefersReducedMotion) start();

    window.addEventListener('resize', resize, { passive: true });
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) stop();
      else start();
    });

    if (typeof reducedMotionQuery.addEventListener === 'function') {
      reducedMotionQuery.addEventListener('change', function (event) {
        prefersReducedMotion = event.matches;
        if (prefersReducedMotion) stop();
        else start();
      });
    }
  }

  initEmberCanvas();

  /* ------------------------------------------------------------------------
     3. Interactive Class Selector (#classes)
     ------------------------------------------------------------------------ */
  const CLASSES_DATA = {
    squire: {
      name: 'Squire',
      role: 'Frontline Melee',
      stronghold: 'Steel Watch',
      accent: 'var(--sky-400)',
      spotlightX: '15.5%',
      spotlightRgb: '56, 189, 248',
      desc:
        'Stalwart vanguard forged beneath the Ironspire smelters. Squires anchor every expedition with heavy armor, disciplined guard stances, and sweeping cleaves that break enemy lines.',
      specs: [
        {
          name: 'Aegis',
          focus: 'Shield & Barrier',
          desc: 'Command radiant wards, intercept lethal strikes, and hold the line while your squad turns the tide.',
        },
        {
          name: 'Reaver',
          focus: 'Heavy Cleave',
          desc: 'Channel raw iron fury into crushing overhead arcs that shatter armor and stagger elite guardians.',
        },
      ],
    },
    scout: {
      name: 'Scout',
      role: 'Agility Skirmisher',
      stronghold: 'Vesperwood',
      accent: 'var(--teal-400)',
      spotlightX: '39.5%',
      spotlightRgb: '45, 212, 191',
      desc:
        'Swift canopy skirmisher riding Vesperwood gales to weave through danger, accelerate combat tempo, and pierce marked targets with razor-sharp precision.',
      specs: [
        {
          name: 'Zephyr',
          focus: 'Gale Tempo',
          desc: 'Ride whistling updrafts to chain rapid slashes, outpace enemy counters, and strike before foes recover.',
        },
        {
          name: 'Wayfinder',
          focus: 'Precision Volley',
          desc: 'Draw enchanted longbows from afar, marking priority threats and unleashing piercing arrow storms.',
        },
      ],
    },
    arcanist: {
      name: 'Arcanist',
      role: 'Magic & Psychic Caster',
      stronghold: 'Runewick',
      accent: 'var(--violet-400)',
      spotlightX: '62%',
      spotlightRgb: '167, 139, 250',
      desc:
        'Scholar of Runewick crystalline spires refracting Fire, Ice, and psionic pressure to fracture elemental barriers and dictate the flow of battle.',
      specs: [
        {
          name: 'Prismancer',
          focus: 'Fire & Ice',
          desc: 'Blend searing ember cascades with glacial shards to trigger devastating elemental fractures.',
        },
        {
          name: 'Mindweaver',
          focus: 'Psionic Control',
          desc: 'Bend rift pressure to silence enemy casts, delay elite threats, and control crowded chambers.',
        },
      ],
    },
    acolyte: {
      name: 'Acolyte',
      role: 'Light & Support',
      stronghold: 'Sunhaven',
      accent: 'var(--amber-400)',
      spotlightX: '84.5%',
      spotlightRgb: '251, 191, 36',
      desc:
        'Devoted conduit of Sunhaven dawn-choirs weaving radiant healing surges, cleansing wards, and tidal light strikes that keep parties standing in deep rifts.',
      specs: [
        {
          name: 'Luminar',
          focus: 'Cleansing Choir',
          desc: 'Restore battered allies with resonant light hymns while purging curses and reinforcing party defenses.',
        },
        {
          name: 'Astralyst',
          focus: 'Radiant Hybrid',
          desc: 'Balance restorative dawnlight with searing astral beams that punish shadow-born horrors.',
        },
      ],
    },
  };

  const classTabs = Array.from(document.querySelectorAll('.class-tab[data-class]'));
  const classHotspots = Array.from(document.querySelectorAll('.lineup-hotspot[data-class]'));
  const lineupStage = document.getElementById('lineup-stage');
  const classDossier = document.getElementById('class-dossier');
  const dossierRole = document.getElementById('dossier-role');
  const dossierStronghold = document.getElementById('dossier-stronghold');
  const dossierName = document.getElementById('dossier-name');
  const dossierDesc = document.getElementById('dossier-desc');
  const spec1Name = document.getElementById('spec-1-name');
  const spec1Focus = document.getElementById('spec-1-focus');
  const spec1Desc = document.getElementById('spec-1-desc');
  const spec2Name = document.getElementById('spec-2-name');
  const spec2Focus = document.getElementById('spec-2-focus');
  const spec2Desc = document.getElementById('spec-2-desc');

  function selectClass(classKey) {
    const data = CLASSES_DATA[classKey];
    if (!data || !classDossier) return;

    classTabs.forEach(function (tab) {
      const active = tab.dataset.class === classKey;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
    });

    classHotspots.forEach(function (spot) {
      spot.classList.toggle('is-active', spot.dataset.class === classKey);
    });

    if (lineupStage) {
      lineupStage.style.setProperty('--spotlight-x', data.spotlightX);
      lineupStage.style.setProperty('--spotlight-rgb', data.spotlightRgb);
    }

    classDossier.style.setProperty('--dossier-accent', data.accent);
    classDossier.setAttribute('aria-labelledby', 'tab-' + classKey);

    if (dossierRole) dossierRole.textContent = data.role;
    if (dossierStronghold) dossierStronghold.textContent = 'Stronghold: ' + data.stronghold;
    if (dossierName) dossierName.textContent = data.name;
    if (dossierDesc) dossierDesc.textContent = data.desc;

    if (spec1Name) spec1Name.textContent = data.specs[0].name;
    if (spec1Focus) spec1Focus.textContent = data.specs[0].focus;
    if (spec1Desc) spec1Desc.textContent = data.specs[0].desc;

    if (spec2Name) spec2Name.textContent = data.specs[1].name;
    if (spec2Focus) spec2Focus.textContent = data.specs[1].focus;
    if (spec2Desc) spec2Desc.textContent = data.specs[1].desc;
  }

  classTabs.forEach(function (tab, index) {
    tab.addEventListener('click', function () {
      selectClass(tab.dataset.class);
    });

    tab.addEventListener('keydown', function (event) {
      if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
      event.preventDefault();
      const nextIndex =
        event.key === 'ArrowRight'
          ? (index + 1) % classTabs.length
          : (index - 1 + classTabs.length) % classTabs.length;
      const nextTab = classTabs[nextIndex];
      if (nextTab) {
        nextTab.focus();
        selectClass(nextTab.dataset.class);
      }
    });
  });

  classHotspots.forEach(function (spot) {
    spot.addEventListener('click', function () {
      selectClass(spot.dataset.class);
    });
  });

  /* ------------------------------------------------------------------------
     4. World & Realms Map Sync (#world)
     ------------------------------------------------------------------------ */
  const REALMS_DATA = {
    steel_watch: {
      eyebrow: 'Starter Stronghold • Squire',
      title: 'Steel Watch',
      sub: 'Gateway to Ironspire Vaults (Lv 1–5)',
    },
    vesperwood: {
      eyebrow: 'Starter Stronghold • Scout',
      title: 'Vesperwood',
      sub: 'Gateway to Galehollow Canopy (Lv 1–5)',
    },
    runewick: {
      eyebrow: 'Starter Stronghold • Arcanist',
      title: 'Runewick',
      sub: 'Gateway to Prism Vaults (Lv 1–5)',
    },
    sunhaven: {
      eyebrow: 'Starter Stronghold • Acolyte',
      title: 'Sunhaven',
      sub: 'Gateway to Dawnlit Sanctum (Lv 1–5)',
    },
    solstice: {
      eyebrow: 'Grand Convergence Nexus',
      title: 'Solstice',
      sub: 'Sunken Causeway, Emberroot Hollows & Shattered Lumenworks (Lv 6–100)',
    },
  };

  const realmCards = Array.from(document.querySelectorAll('.realm-card[data-realm]'));
  const mapEyebrow = document.getElementById('map-caption-eyebrow');
  const mapTitle = document.getElementById('map-caption-title');
  const mapSub = document.getElementById('map-caption-sub');

  function selectRealm(realmKey) {
    const info = REALMS_DATA[realmKey];
    if (!info) return;

    realmCards.forEach(function (card) {
      const selected = card.dataset.realm === realmKey;
      card.classList.toggle('is-selected', selected);
      card.setAttribute('aria-pressed', String(selected));
    });

    if (mapEyebrow) mapEyebrow.textContent = info.eyebrow;
    if (mapTitle) mapTitle.textContent = info.title;
    if (mapSub) mapSub.textContent = info.sub;
  }

  realmCards.forEach(function (card) {
    card.addEventListener('click', function () {
      selectRealm(card.dataset.realm);
    });
  });
})();
