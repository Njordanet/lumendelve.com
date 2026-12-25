/**
 * Lumendelve — Flagship Homepage Interactivity
 * Vanilla ES6, zero runtime dependencies, full keyboard & reduced-motion support.
 */
(function () {
  'use strict';

  var CONFIG = window.SITE_CONFIG || {};
  var CLASSES = window.CLASSES_DATA || [];
  var WORLD = window.WORLD_DATA || { cities: [], zones: [], todZones: [], delves: [], gallery: [] };

  var prefersReducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function qs(sel, root) {
    return (root || document).querySelector(sel);
  }

  function qsa(sel, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(sel));
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /* ------------------------------------------------------------------------
     1. Apply Centralized Site Config (Discord URL, Support Email)
     ------------------------------------------------------------------------ */
  function initSiteConfig() {
    if (CONFIG.discordInviteUrl) {
      qsa('[data-discord-link]').forEach(function (el) {
        el.setAttribute('href', CONFIG.discordInviteUrl);
      });
    }
    if (CONFIG.supportEmail) {
      qsa('[data-support-email]').forEach(function (el) {
        el.setAttribute('href', 'mailto:' + CONFIG.supportEmail);
        if (el.hasAttribute('data-support-email-text')) {
          el.textContent = CONFIG.supportEmail;
        }
      });
    }
  }

  /* ------------------------------------------------------------------------
     2. Sticky Header Scroll State & Active Nav Highlight
     ------------------------------------------------------------------------ */
  function initHeader() {
    var header = qs('.site-header');
    if (!header) return;

    var navLinks = qsa('.site-nav .nav-link[href^="#"]');
    function clearActiveNav() {
      navLinks.forEach(function (l) {
        l.classList.remove('is-active');
      });
    }

    var onScroll = function () {
      header.classList.toggle('is-scrolled', window.scrollY > 36);
      if (window.scrollY < 200) {
        clearActiveNav();
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    // Active anchor tracking
    var hero = qs('.hero');
    var sections = navLinks
      .map(function (link) {
        return qs(link.getAttribute('href'));
      })
      .filter(Boolean);

    if ('IntersectionObserver' in window && sections.length) {
      var map = {};
      navLinks.forEach(function (link) {
        map[link.getAttribute('href').slice(1)] = link;
      });
      var obs = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            if (entry.target === hero || window.scrollY < 200) {
              clearActiveNav();
              return;
            }
            clearActiveNav();
            var active = map[entry.target.id];
            if (active) active.classList.add('is-active');
          });
        },
        { rootMargin: '-28% 0px -60% 0px' }
      );
      if (hero) obs.observe(hero);
      sections.forEach(function (sec) {
        obs.observe(sec);
      });
    }
  }

  /* ------------------------------------------------------------------------
     3. Responsive Mobile Drawer
     ------------------------------------------------------------------------ */
  function initMobileDrawer() {
    var toggle = qs('#nav-toggle');
    var drawer = qs('#mobile-drawer');
    if (!toggle || !drawer) return;

    var lastFocused = null;

    function setOpen(open) {
      drawer.classList.toggle('is-open', open);
      drawer.setAttribute('aria-hidden', String(!open));
      toggle.setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : '';

      if (open) {
        lastFocused = document.activeElement;
        var closeBtn = qs('.mobile-drawer-close', drawer);
        if (closeBtn) closeBtn.focus();
      } else if (lastFocused && typeof lastFocused.focus === 'function') {
        lastFocused.focus();
      }
    }

    toggle.addEventListener('click', function () {
      setOpen(!drawer.classList.contains('is-open'));
    });

    qsa('[data-drawer-close]', drawer).forEach(function (el) {
      el.addEventListener('click', function () {
        setOpen(false);
      });
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
        setOpen(false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     4. Hero Sunlit Solstice <-> Starry Lumen Gate Toggle + Ambient Motes
     ------------------------------------------------------------------------ */
  function initHeroVista() {
    var hero = qs('.hero');
    var buttons = qsa('.mood-btn', hero);
    var sunlitVista = qs('.hero-vista-sunlit', hero);
    var starryVista = qs('.hero-vista-starry', hero);
    var moodNote = qs('#hero-mood-note');

    if (!hero || !buttons.length) return;

    var MOOD_NOTES = {
      sunlit: 'Vista · Solstice Citadel under High Daylight',
      starry: 'Vista · The Lumen Gate at Starlit Midnight'
    };

    function setVista(mode) {
      var isStarry = mode === 'starry';
      hero.setAttribute('data-mood', isStarry ? 'starry' : 'sunlit');
      if (sunlitVista) sunlitVista.classList.toggle('is-active', !isStarry);
      if (starryVista) starryVista.classList.toggle('is-active', isStarry);
      buttons.forEach(function (btn) {
        var active = btn.getAttribute('data-vista') === mode;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', String(active));
      });
      if (moodNote) {
        moodNote.textContent = MOOD_NOTES[mode] || MOOD_NOTES.sunlit;
      }
    }

    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        setVista(btn.getAttribute('data-vista'));
      });
    });

    setVista('sunlit');
  }

  function initHeroMotes() {
    var canvas = qs('#hero-motes');
    if (!canvas || prefersReducedMotion) return;
    var ctx = canvas.getContext('2d');
    if (!ctx) return;

    var width = 0;
    var height = 0;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var motes = [];
    var count = window.innerWidth < 768 ? 22 : 38;
    var rafId = 0;
    var visible = true;

    function resize() {
      width = canvas.clientWidth || window.innerWidth;
      height = canvas.clientHeight || window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function createMote(randomY) {
      var isCyan = Math.random() < 0.45;
      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : height + 16,
        r: 1.2 + Math.random() * 2.4,
        vy: -(0.14 + Math.random() * 0.34),
        vx: (Math.random() - 0.5) * 0.22,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.25 + Math.random() * 0.55,
        color: isCyan ? '125, 211, 252' : '250, 214, 114'
      };
    }

    resize();
    for (var i = 0; i < count; i++) {
      motes.push(createMote(true));
    }

    function frame() {
      if (!visible || document.hidden) {
        rafId = 0;
        return;
      }
      ctx.clearRect(0, 0, width, height);
      for (var i = 0; i < motes.length; i++) {
        var m = motes[i];
        m.phase += 0.014;
        m.x += m.vx + Math.sin(m.phase) * 0.16;
        m.y += m.vy;

        if (m.y < -20 || m.x < -20 || m.x > width + 20) {
          motes[i] = createMote(false);
          continue;
        }

        var twinkle = m.alpha * (0.65 + 0.35 * Math.sin(m.phase * 1.6));
        var grad = ctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, m.r * 3.2);
        grad.addColorStop(0, 'rgba(' + m.color + ', ' + twinkle.toFixed(3) + ')');
        grad.addColorStop(1, 'rgba(' + m.color + ', 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r * 3.2, 0, Math.PI * 2);
        ctx.fill();
      }
      rafId = window.requestAnimationFrame(frame);
    }

    function start() {
      if (!rafId && visible && !document.hidden) {
        rafId = window.requestAnimationFrame(frame);
      }
    }

    window.addEventListener('resize', resize, { passive: true });
    document.addEventListener('visibilitychange', function () {
      if (!document.hidden) start();
    });

    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        visible = entries[0] && entries[0].isIntersecting;
        if (visible) start();
      });
      io.observe(canvas);
    }

    start();
  }

  /* ------------------------------------------------------------------------
     5. Section 2 — Class & Lv 50 Specialization Stage
     ------------------------------------------------------------------------ */
  function initClassStage() {
    var section = qs('#classes');
    var medallionHost = qs('#class-medallions');
    var branchHost = qs('#branch-switcher');
    var portraitImg = qs('#class-portrait-img');
    var gearBackdropEl = qs('#gear-plaque-backdrop');
    var gearSetEl = qs('#gear-plaque-set');
    var gearWeaponsEl = qs('#gear-plaque-weapons');
    var badgesEl = qs('#class-badges');
    var symbolEl = qs('#class-stage-symbol');
    var titleEl = qs('#class-stage-title');
    var weaponsEl = qs('#class-stage-weapons');
    var descEl = qs('#class-stage-desc');
    var passiveKicker = qs('#class-passive-kicker');
    var passiveTitle = qs('#class-passive-title');
    var passiveText = qs('#class-passive-text');
    var socketsHost = qs('#class-skill-sockets');
    var inspectName = qs('#skill-inspect-name');
    var inspectTag = qs('#skill-inspect-tag');
    var inspectDesc = qs('#skill-inspect-desc');

    if (!section || !medallionHost || !CLASSES.length) return;

    var state = {
      classIndex: 0,
      branchIndex: 0, // 0 = Base Class, 1 = Spec A, 2 = Spec B
      skillIndex: 0
    };

    // Build 4 Official Symbol Medallion Selectors
    medallionHost.innerHTML = CLASSES.map(function (cls, idx) {
      return (
        '<button type="button" class="class-medallion' +
        (idx === 0 ? ' is-active' : '') +
        '" data-class-idx="' +
        idx +
        '" role="tab" aria-selected="' +
        (idx === 0 ? 'true' : 'false') +
        '">' +
        '<span class="medallion-coin">' +
        '<img src="' +
        escapeHtml(cls.symbol) +
        '" alt="" width="50" height="50" />' +
        '</span>' +
        '<span class="medallion-meta">' +
        '<span class="medallion-name">' +
        escapeHtml(cls.name) +
        '</span>' +
        '<span class="medallion-city">' +
        escapeHtml(cls.homeCity) +
        '</span>' +
        '</span>' +
        '</button>'
      );
    }).join('');

    function getActiveProfile() {
      var base = CLASSES[state.classIndex];
      if (state.branchIndex === 0) {
        return {
          isSpec: false,
          base: base,
          name: base.name,
          tierBadge: 'Base Class · Lv 1',
          role: base.role,
          weapons: base.weapons,
          symbol: base.symbol,
          portrait: base.portrait,
          portraitAlt: base.name + ' in-engine 3D gear showcase wearing ' + base.featuredGear.armorSet,
          featuredGear: base.featuredGear,
          description: base.description,
          passiveKicker: 'Lv 50 Ascension Path',
          passiveTitle: base.specs[0].name + ' or ' + base.specs[1].name,
          passiveText:
            base.tagline + ' Ascend at Level 50 into ' + base.specs[0].name + ' (' + base.specs[0].role + ') or ' + base.specs[1].name + ' (' + base.specs[1].role + ').',
          skills: base.skills
        };
      }
      var spec = base.specs[state.branchIndex - 1];
      return {
        isSpec: true,
        base: base,
        name: spec.name,
        tierBadge: spec.unlock + ' · ' + base.name,
        role: spec.role,
        weapons: spec.weaponFocus,
        symbol: spec.symbol,
        portrait: spec.portrait,
        portraitAlt: spec.name + ' Level 50 ' + base.name + ' in-engine 3D gear showcase wearing ' + spec.featuredGear.armorSet,
        featuredGear: spec.featuredGear,
        description: spec.description,
        passiveKicker: 'Signature Passive Perk',
        passiveTitle: spec.passiveName,
        passiveText: spec.passiveDesc,
        skills: spec.skills
      };
    }

    function renderSkillInspection(skills, idx) {
      state.skillIndex = idx;
      var sk = skills[idx] || skills[0];
      if (!sk) return;

      qsa('.skill-socket', socketsHost).forEach(function (btn, i) {
        var active = i === idx;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', String(active));
      });

      if (inspectName) inspectName.textContent = sk.name;
      if (inspectTag) inspectTag.textContent = sk.tag;
      if (inspectDesc) inspectDesc.textContent = sk.desc;
    }

    function renderStage(animatePortrait) {
      var cls = CLASSES[state.classIndex];
      var profile = getActiveProfile();

      // Update ambient class accent glow
      section.style.setProperty('--class-accent', cls.accent);
      section.style.setProperty('--class-accent-soft', cls.accentSoft);

      // Update medallion active state
      qsa('.class-medallion', medallionHost).forEach(function (btn, idx) {
        var active = idx === state.classIndex;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-selected', String(active));
      });

      // Render branch tabs with official circular symbols for active base class & specs
      branchHost.innerHTML =
        '<button type="button" class="branch-tab' +
        (state.branchIndex === 0 ? ' is-active' : '') +
        '" data-branch="0" role="tab" aria-selected="' +
        (state.branchIndex === 0 ? 'true' : 'false') +
        '">' +
        '<img class="branch-tab-symbol" src="' +
        escapeHtml(cls.symbol) +
        '" alt="" width="30" height="30" />' +
        '<span class="branch-tab-meta">' +
        '<span class="branch-tab-tier">Base · Lv 1</span>' +
        '<span class="branch-tab-name">' +
        escapeHtml(cls.name) +
        '</span>' +
        '</span>' +
        '</button>' +
        cls.specs
          .map(function (sp, sIdx) {
            var bIdx = sIdx + 1;
            var active = state.branchIndex === bIdx;
            return (
              '<button type="button" class="branch-tab' +
              (active ? ' is-active' : '') +
              '" data-branch="' +
              bIdx +
              '" role="tab" aria-selected="' +
              (active ? 'true' : 'false') +
              '">' +
              '<img class="branch-tab-symbol" src="' +
              escapeHtml(sp.symbol) +
              '" alt="" width="30" height="30" />' +
              '<span class="branch-tab-meta">' +
              '<span class="branch-tab-tier">Lv 50 Spec</span>' +
              '<span class="branch-tab-name">' +
              escapeHtml(sp.name) +
              '</span>' +
              '</span>' +
              '</button>'
            );
          })
          .join('');

      // Portrait swap with smooth crossfade
      if (portraitImg) {
        if (animatePortrait && !prefersReducedMotion) {
          portraitImg.classList.add('is-swapping');
          window.setTimeout(function () {
            portraitImg.src = profile.portrait;
            portraitImg.alt = profile.portraitAlt;
            portraitImg.classList.remove('is-swapping');
          }, 120);
        } else {
          portraitImg.src = profile.portrait;
          portraitImg.alt = profile.portraitAlt;
        }
      }

      // Anchored In-Engine 3D Gear Plaque below portrait
      if (profile.featuredGear) {
        if (gearBackdropEl) gearBackdropEl.textContent = profile.featuredGear.backdrop;
        if (gearSetEl) {
          gearSetEl.textContent =
            profile.featuredGear.armorSet + ' · ' + profile.featuredGear.backPiece;
        }
        if (gearWeaponsEl) gearWeaponsEl.textContent = profile.featuredGear.weapons;
      }

      if (badgesEl) {
        badgesEl.innerHTML =
          '<span class="mono-tag badge-gold">' +
          escapeHtml(profile.tierBadge) +
          '</span>' +
          '<span class="mono-tag badge-cyan">' +
          escapeHtml(profile.role) +
          '</span>' +
          '<span class="mono-tag badge-gold">' +
          escapeHtml(cls.homeCity) +
          '</span>';
      }

      if (symbolEl) {
        symbolEl.src = profile.symbol;
        symbolEl.alt = profile.name + ' official emblem';
      }

      if (titleEl) titleEl.textContent = profile.name;
      if (weaponsEl) weaponsEl.textContent = 'Weapons · ' + profile.weapons;
      if (descEl) descEl.textContent = profile.description;
      if (passiveKicker) passiveKicker.textContent = profile.passiveKicker;
      if (passiveTitle) passiveTitle.textContent = profile.passiveTitle;
      if (passiveText) passiveText.textContent = profile.passiveText;

      // Render 4 real painted skill sockets
      socketsHost.innerHTML = profile.skills
        .map(function (sk, idx) {
          return (
            '<button type="button" class="skill-socket' +
            (idx === 0 ? ' is-active' : '') +
            '" data-skill-idx="' +
            idx +
            '" aria-pressed="' +
            (idx === 0 ? 'true' : 'false') +
            '">' +
            '<span class="skill-icon-ring"><img src="' +
            escapeHtml(sk.icon) +
            '" alt="' +
            escapeHtml(sk.name) +
            ' skill icon" width="56" height="56" loading="lazy" /></span>' +
            '<span class="skill-socket-name">' +
            escapeHtml(sk.name) +
            '</span>' +
            '</button>'
          );
        })
        .join('');

      renderSkillInspection(profile.skills, 0);
    }

    medallionHost.addEventListener('click', function (e) {
      var btn = e.target.closest('.class-medallion');
      if (!btn) return;
      var idx = Number(btn.getAttribute('data-class-idx'));
      if (idx === state.classIndex) return;
      state.classIndex = idx;
      state.branchIndex = 0;
      renderStage(true);
    });

    branchHost.addEventListener('click', function (e) {
      var btn = e.target.closest('.branch-tab');
      if (!btn) return;
      var bIdx = Number(btn.getAttribute('data-branch'));
      if (bIdx === state.branchIndex) return;
      state.branchIndex = bIdx;
      renderStage(true);
    });

    socketsHost.addEventListener('click', function (e) {
      var btn = e.target.closest('.skill-socket');
      if (!btn) return;
      renderSkillInspection(getActiveProfile().skills, Number(btn.getAttribute('data-skill-idx')));
    });

    socketsHost.addEventListener('mouseover', function (e) {
      var btn = e.target.closest('.skill-socket');
      if (!btn) return;
      var idx = Number(btn.getAttribute('data-skill-idx'));
      if (idx !== state.skillIndex) {
        renderSkillInspection(getActiveProfile().skills, idx);
      }
    });

    socketsHost.addEventListener('focusin', function (e) {
      var btn = e.target.closest('.skill-socket');
      if (!btn) return;
      renderSkillInspection(getActiveProfile().skills, Number(btn.getAttribute('data-skill-idx')));
    });

    renderStage(false);
  }

  /* ------------------------------------------------------------------------
     6. Section 3 — Interactive Parchment World Atlas (19 Verified Pins)
     ------------------------------------------------------------------------ */
  function initWorldAtlas() {
    var mapStage = qs('#atlas-map-stage');
    var chronicleEl = qs('#atlas-chronicle');
    var filterBtns = qsa('.parchment-filter[data-atlas-filter]');
    var citiesIndexEl = qs('#atlas-jump-cities');
    var zonesIndexEl = qs('#atlas-jump-zones');

    if (!mapStage || !chronicleEl) return;

    var allLandmarks = WORLD.cities.concat(WORLD.zones);
    var byId = {};
    allLandmarks.forEach(function (item) {
      byId[item.id] = item;
    });

    var state = {
      filter: 'all', // 'all' | 'city' | 'zone'
      activeId: 'solstice',
      cityView: 'art' // 'art' | 'live'
    };

    function getEdgeHint(item) {
      if (item.y < 20) return 'top';
      if (item.x < 22) return 'left';
      if (item.x > 78) return 'right';
      return '';
    }

    // Render all 19 pins
    var pinsFrag = document.createDocumentFragment();
    allLandmarks.forEach(function (item) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'map-pin ' + (item.type === 'city' ? 'map-pin-city' : 'map-pin-zone');
      btn.style.left = item.x + '%';
      btn.style.top = item.y + '%';
      btn.setAttribute('data-pin-id', item.id);
      btn.setAttribute('data-pin-type', item.type);
      var edge = getEdgeHint(item);
      if (edge) btn.setAttribute('data-edge', edge);
      btn.setAttribute(
        'aria-label',
        item.name + (item.type === 'zone' ? ' (' + item.levelRange + ')' : ' — Walkable City')
      );

      var tipLabel = item.type === 'zone' ? item.name + ' · ' + item.levelRange : item.name;
      btn.innerHTML =
        '<span class="map-pin-core" aria-hidden="true"></span>' +
        '<span class="map-pin-tip">' +
        escapeHtml(tipLabel) +
        '</span>';

      pinsFrag.appendChild(btn);
    });
    mapStage.appendChild(pinsFrag);

    // Render Quick-Jump Index rows
    if (citiesIndexEl) {
      citiesIndexEl.innerHTML =
        '<span class="atlas-index-label">6 Cities</span>' +
        WORLD.cities
          .map(function (c) {
            return (
              '<button type="button" class="atlas-jump-btn" data-jump-id="' +
              escapeHtml(c.id) +
              '">' +
              escapeHtml(c.name) +
              '</button>'
            );
          })
          .join('');
    }
    if (zonesIndexEl) {
      zonesIndexEl.innerHTML =
        '<span class="atlas-index-label">13 Frontiers</span>' +
        WORLD.zones
          .map(function (z) {
            return (
              '<button type="button" class="atlas-jump-btn" data-jump-id="' +
              escapeHtml(z.id) +
              '">' +
              escapeHtml(z.name) +
              ' <span class="atlas-jump-lv">' +
              escapeHtml(z.levelRange) +
              '</span></button>'
            );
          })
          .join('');
    }

    function renderChronicle() {
      var item = byId[state.activeId] || allLandmarks[0];
      if (!item) return;

      // Update pin & quick-jump active classes
      qsa('.map-pin', mapStage).forEach(function (pin) {
        var id = pin.getAttribute('data-pin-id');
        var type = pin.getAttribute('data-pin-type');
        var active = id === item.id;
        var dimmed = state.filter !== 'all' && state.filter !== type;
        pin.classList.toggle('is-active', active);
        pin.classList.toggle('is-dimmed', dimmed);
        pin.setAttribute('aria-pressed', String(active));
        pin.tabIndex = dimmed ? -1 : 0;
      });

      qsa('.atlas-jump-btn').forEach(function (btn) {
        btn.classList.toggle('is-active', btn.getAttribute('data-jump-id') === item.id);
      });

      if (item.type === 'city') {
        var useLive = state.cityView === 'live';
        var imgSrc = useLive ? item.liveImg : item.artImg;
        var imgAlt = useLive
          ? item.name + ' sunlit in-engine 3D city plaza'
          : item.name + ' painterly city artwork';

        chronicleEl.innerHTML =
          '<div class="chronicle-media-wrap">' +
          '<img class="chronicle-media' +
          (useLive ? '' : ' is-city-art') +
          '" src="' +
          escapeHtml(imgSrc) +
          '" alt="' +
          escapeHtml(imgAlt) +
          '" loading="lazy" />' +
          '<div class="chronicle-art-toggle" role="group" aria-label="City visual mode">' +
          '<button type="button" class="chronicle-view-btn' +
          (!useLive ? ' is-active' : '') +
          '" data-city-view="art" aria-pressed="' +
          String(!useLive) +
          '">Painted Art</button>' +
          '<button type="button" class="chronicle-view-btn' +
          (useLive ? ' is-active' : '') +
          '" data-city-view="live" aria-pressed="' +
          String(useLive) +
          '">In-Engine 3D</button>' +
          '</div>' +
          '<span class="chronicle-media-badge">' +
          escapeHtml(item.badge) +
          '</span>' +
          '</div>' +
          '<div class="chronicle-body">' +
          '<div>' +
          '<div class="chronicle-kicker">Walkable City · ' +
          escapeHtml(item.subtitle) +
          '</div>' +
          '<h3 class="chronicle-title">' +
          escapeHtml(item.name) +
          '</h3>' +
          '</div>' +
          '<p class="chronicle-summary">' +
          escapeHtml(item.summary) +
          '</p>' +
          '<div class="chronicle-places">' +
          item.places
            .map(function (pl) {
              return '<span class="place-chip">' + escapeHtml(pl) + '</span>';
            })
            .join('') +
          '</div>' +
          '<blockquote class="chronicle-quote">' +
          escapeHtml(item.motto) +
          '</blockquote>' +
          '<p class="chronicle-note">' +
          escapeHtml(item.chronicle) +
          '</p>' +
          '</div>';
      } else {
        chronicleEl.innerHTML =
          '<div class="chronicle-media-wrap">' +
          '<img class="chronicle-media" src="' +
          escapeHtml(item.artImg) +
          '" alt="' +
          escapeHtml(item.name) +
          ' landscape painting" loading="lazy" />' +
          '<span class="chronicle-media-badge">' +
          escapeHtml(item.levelRange) +
          '</span>' +
          '</div>' +
          '<div class="chronicle-body">' +
          '<div>' +
          '<div class="chronicle-kicker">Open-Field Frontier · ' +
          escapeHtml(item.biome) +
          '</div>' +
          '<h3 class="chronicle-title">' +
          escapeHtml(item.name) +
          '</h3>' +
          '</div>' +
          '<p class="chronicle-summary">' +
          escapeHtml(item.summary) +
          '</p>' +
          '<div class="chronicle-ledger">' +
          '<div class="ledger-row">' +
          '<span class="ledger-label">Signature Landmark</span>' +
          '<span class="ledger-value">' +
          escapeHtml(item.landmark) +
          '</span>' +
          '</div>' +
          '<div class="ledger-row">' +
          '<span class="ledger-label">Dynamic Field Event</span>' +
          '<span class="ledger-value">' +
          escapeHtml(item.event) +
          '</span>' +
          '</div>' +
          '<div class="ledger-row">' +
          '<span class="ledger-label">Field Exploration</span>' +
          '<span class="ledger-value">Auto-Climb Peaks · 2 Vistas · Campfire, Fishing &amp; Notorious Monster</span>' +
          '</div>' +
          '</div>' +
          '</div>';
      }
    }

    mapStage.addEventListener('click', function (e) {
      var pin = e.target.closest('.map-pin');
      if (!pin || pin.classList.contains('is-dimmed')) return;
      state.activeId = pin.getAttribute('data-pin-id');
      renderChronicle();
    });

    chronicleEl.addEventListener('click', function (e) {
      var viewBtn = e.target.closest('.chronicle-view-btn');
      if (!viewBtn) return;
      state.cityView = viewBtn.getAttribute('data-city-view');
      renderChronicle();
    });

    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var filter = btn.getAttribute('data-atlas-filter');
        state.filter = filter;
        filterBtns.forEach(function (b) {
          var active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', String(active));
        });
        var current = byId[state.activeId];
        if (filter !== 'all' && current && current.type !== filter) {
          state.activeId = filter === 'city' ? WORLD.cities[0].id : WORLD.zones[0].id;
        }
        renderChronicle();
      });
    });

    document.addEventListener('click', function (e) {
      var jump = e.target.closest('.atlas-jump-btn');
      if (!jump) return;
      var id = jump.getAttribute('data-jump-id');
      var target = byId[id];
      if (!target) return;
      // If current filter hides the chosen item, reset to All cleanly
      if (state.filter !== 'all' && target.type !== state.filter) {
        state.filter = 'all';
        filterBtns.forEach(function (b) {
          var isAll = b.getAttribute('data-atlas-filter') === 'all';
          b.classList.toggle('is-active', isAll);
          b.setAttribute('aria-pressed', String(isAll));
        });
      }
      state.activeId = id;
      renderChronicle();
    });

    renderChronicle();
  }

  /* ------------------------------------------------------------------------
     7. Section 4 — In-Engine Day / Dusk / Night Stage + Climb Video Toggle
     ------------------------------------------------------------------------ */
  function initLivingWorld() {
    var zoneTabsHost = qs('#tod-zone-tabs');
    var timeBtns = qsa('.tod-time-btn');
    var stageImg = qs('#tod-stage-img');
    var capTitle = qs('#tod-caption-title');
    var capText = qs('#tod-caption-text');

    if (zoneTabsHost && WORLD.todZones.length) {
      var state = { zoneIdx: 0, time: 'day' };

      zoneTabsHost.innerHTML = WORLD.todZones
        .map(function (z, idx) {
          return (
            '<button type="button" class="tod-zone-btn' +
            (idx === 0 ? ' is-active' : '') +
            '" data-tod-zone="' +
            idx +
            '" aria-pressed="' +
            (idx === 0 ? 'true' : 'false') +
            '">' +
            escapeHtml(z.name) +
            '</button>'
          );
        })
        .join('');

      function renderTod(animate) {
        var zone = WORLD.todZones[state.zoneIdx];
        var mood = zone.moods[state.time];

        qsa('.tod-zone-btn', zoneTabsHost).forEach(function (b, idx) {
          var active = idx === state.zoneIdx;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', String(active));
        });

        timeBtns.forEach(function (b) {
          var active = b.getAttribute('data-time') === state.time;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', String(active));
        });

        if (stageImg) {
          if (animate && !prefersReducedMotion) {
            stageImg.classList.add('is-fading');
            window.setTimeout(function () {
              stageImg.src = mood.img;
              stageImg.alt = zone.name + ' (' + zone.landmark + ') during ' + mood.label;
              stageImg.classList.remove('is-fading');
            }, 110);
          } else {
            stageImg.src = mood.img;
            stageImg.alt = zone.name + ' (' + zone.landmark + ') during ' + mood.label;
          }
        }

        if (capTitle) {
          capTitle.textContent = zone.name + ' · ' + zone.landmark + ' (' + mood.label + ')';
        }
        if (capText) {
          capText.textContent = mood.caption;
        }

        // Preload sibling times for zero-flicker clicks
        ['day', 'dusk', 'night'].forEach(function (t) {
          if (t !== state.time) {
            var pre = new Image();
            pre.src = zone.moods[t].img;
          }
        });
      }

      zoneTabsHost.addEventListener('click', function (e) {
        var btn = e.target.closest('.tod-zone-btn');
        if (!btn) return;
        state.zoneIdx = Number(btn.getAttribute('data-tod-zone'));
        renderTod(true);
      });

      timeBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
          state.time = btn.getAttribute('data-time');
          renderTod(true);
        });
      });

      renderTod(false);
    }

    // Auto-Climb video play/pause accessibility control
    var video = qs('#climb-video');
    var videoBtn = qs('#climb-video-toggle');
    if (video && videoBtn) {
      if (prefersReducedMotion) {
        video.pause();
        videoBtn.textContent = 'Play Clip';
        videoBtn.setAttribute('aria-pressed', 'true');
      }
      videoBtn.addEventListener('click', function () {
        if (video.paused) {
          video.play().catch(function () {});
          videoBtn.textContent = 'Pause Clip';
          videoBtn.setAttribute('aria-pressed', 'false');
        } else {
          video.pause();
          videoBtn.textContent = 'Play Clip';
          videoBtn.setAttribute('aria-pressed', 'true');
        }
      });
    }
  }

  /* ------------------------------------------------------------------------
     8. Section 5 — Editorial Pillar Switchers & 7 Delve Biome Strip
     ------------------------------------------------------------------------ */
  function initEditorialPillars(openLightboxWithList) {
    // Subtab photo switchers (Row 2 Cities & Row 3 Town Life)
    qsa('[data-photo-switcher]').forEach(function (group) {
      var imgId = group.getAttribute('data-target-img');
      var capId = group.getAttribute('data-target-cap');
      var imgEl = qs('#' + imgId);
      var capEl = qs('#' + capId);
      var btns = qsa('.media-subtab', group);

      btns.forEach(function (btn) {
        btn.addEventListener('click', function () {
          var src = btn.getAttribute('data-src');
          var caption = btn.getAttribute('data-caption');
          var alt = btn.getAttribute('data-alt');
          btns.forEach(function (b) {
            var active = b === btn;
            b.classList.toggle('is-active', active);
            b.setAttribute('aria-pressed', String(active));
          });
          if (imgEl && src) {
            imgEl.src = src;
            if (alt) imgEl.alt = alt;
          }
          if (capEl && caption) {
            capEl.textContent = caption;
          }
        });
      });
    });

    // 7 Delve Biome Thumbnail Strip in Row 1
    var delveStrip = qs('#delve-biome-strip');
    var delveHoverName = qs('#delve-strip-active');
    if (delveStrip && WORLD.delves.length) {
      var delveItems = WORLD.delves.map(function (d) {
        return {
          src: d.img,
          title: d.name,
          caption: d.theme + ' — 1–4 player co-op delve biome ascending to Ascended Tier 6 (Lv 100).',
          categoryLabel: '7 Delve Biomes'
        };
      });

      delveStrip.innerHTML = WORLD.delves
        .map(function (d, idx) {
          return (
            '<button type="button" class="delve-thumb" data-delve-idx="' +
            idx +
            '" aria-label="Inspect ' +
            escapeHtml(d.name) +
            '">' +
            '<img src="' +
            escapeHtml(d.img) +
            '" alt="' +
            escapeHtml(d.name) +
            '" loading="lazy" />' +
            '</button>'
          );
        })
        .join('');

      delveStrip.addEventListener('mouseover', function (e) {
        var btn = e.target.closest('.delve-thumb');
        if (!btn || !delveHoverName) return;
        var d = WORLD.delves[Number(btn.getAttribute('data-delve-idx'))];
        if (d) delveHoverName.textContent = d.name;
      });

      delveStrip.addEventListener('focusin', function (e) {
        var btn = e.target.closest('.delve-thumb');
        if (!btn || !delveHoverName) return;
        var d = WORLD.delves[Number(btn.getAttribute('data-delve-idx'))];
        if (d) delveHoverName.textContent = d.name;
      });

      delveStrip.addEventListener('click', function (e) {
        var btn = e.target.closest('.delve-thumb');
        if (!btn) return;
        openLightboxWithList(delveItems, Number(btn.getAttribute('data-delve-idx')));
      });
    }
  }

  /* ------------------------------------------------------------------------
     9. Section 6 — Filterable Media Gallery & Fullscreen Lightbox
     ------------------------------------------------------------------------ */
  function initGalleryAndLightbox() {
    var grid = qs('#gallery-grid');
    var filterBtns = qsa('.gallery-filter-btn');
    var lightbox = qs('#lightbox');
    var lbImg = qs('#lightbox-img');
    var lbCat = qs('#lightbox-cat');
    var lbTitle = qs('#lightbox-title');
    var lbDesc = qs('#lightbox-desc');
    var lbCounter = qs('#lightbox-counter');
    var lbPrev = qs('#lightbox-prev');
    var lbNext = qs('#lightbox-next');
    var lbClose = qs('#lightbox-close');

    var activeList = [];
    var lbList = [];
    var lbIndex = 0;
    var lastTrigger = null;
    var touchStartX = 0;

    function getFilteredList(cat) {
      if (cat === 'all') {
        return WORLD.gallery.filter(function (item) {
          return item.featured;
        });
      }
      return WORLD.gallery.filter(function (item) {
        return item.category === cat;
      });
    }

    function renderGallery(cat) {
      if (!grid) return;
      activeList = getFilteredList(cat);

      var isMixed = cat === 'all';
      var isPortrait = cat === 'cities_delves' || cat === 'classes';

      grid.classList.toggle('is-masonry', isMixed);
      grid.classList.toggle('is-portrait-grid', isPortrait);

      grid.innerHTML = activeList
        .map(function (item, idx) {
          return (
            '<button type="button" class="gallery-card" data-aspect="' +
            escapeHtml(item.aspect) +
            '" data-gallery-idx="' +
            idx +
            '" aria-label="View ' +
            escapeHtml(item.title) +
            ' fullscreen">' +
            '<div class="gallery-card-media">' +
            '<img src="' +
            escapeHtml(item.src) +
            '" alt="' +
            escapeHtml(item.title) +
            '" loading="lazy" />' +
            '</div>' +
            '<div class="gallery-card-overlay">' +
            '<span class="gallery-card-cat">' +
            escapeHtml(item.categoryLabel) +
            '</span>' +
            '<span class="gallery-card-title">' +
            escapeHtml(item.title) +
            '</span>' +
            '</div>' +
            '</button>'
          );
        })
        .join('');
    }

    function updateLightbox() {
      var item = lbList[lbIndex];
      if (!item || !lightbox) return;
      lbImg.src = item.src;
      lbImg.alt = item.title;
      lbCat.textContent = item.categoryLabel || '';
      lbTitle.textContent = item.title;
      lbDesc.textContent = item.caption || '';
      lbCounter.textContent = lbIndex + 1 + ' / ' + lbList.length;
    }

    function openLightbox(list, idx) {
      if (!lightbox || !list.length) return;
      lastTrigger = document.activeElement;
      lbList = list;
      lbIndex = ((idx % list.length) + list.length) % list.length;
      updateLightbox();
      lightbox.classList.add('is-open');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      if (lbClose) lbClose.focus();
    }

    function closeLightbox() {
      if (!lightbox || !lightbox.classList.contains('is-open')) return;
      lightbox.classList.remove('is-open');
      lightbox.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      if (lastTrigger && typeof lastTrigger.focus === 'function') {
        lastTrigger.focus();
      }
    }

    function stepLightbox(delta) {
      if (!lbList.length) return;
      lbIndex = (lbIndex + delta + lbList.length) % lbList.length;
      updateLightbox();
    }

    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var cat = btn.getAttribute('data-gallery-filter');
        filterBtns.forEach(function (b) {
          var active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-selected', String(active));
        });
        renderGallery(cat);
      });
    });

    if (grid) {
      grid.addEventListener('click', function (e) {
        var card = e.target.closest('.gallery-card');
        if (!card) return;
        openLightbox(activeList, Number(card.getAttribute('data-gallery-idx')));
      });
    }

    if (lightbox) {
      qsa('[data-lightbox-close]', lightbox).forEach(function (el) {
        el.addEventListener('click', closeLightbox);
      });
      if (lbPrev) lbPrev.addEventListener('click', function () { stepLightbox(-1); });
      if (lbNext) lbNext.addEventListener('click', function () { stepLightbox(1); });

      document.addEventListener('keydown', function (e) {
        if (!lightbox.classList.contains('is-open')) return;
        if (e.key === 'Escape') closeLightbox();
        else if (e.key === 'ArrowLeft') stepLightbox(-1);
        else if (e.key === 'ArrowRight') stepLightbox(1);
      });

      lightbox.addEventListener(
        'touchstart',
        function (e) {
          if (e.changedTouches && e.changedTouches[0]) {
            touchStartX = e.changedTouches[0].clientX;
          }
        },
        { passive: true }
      );

      lightbox.addEventListener(
        'touchend',
        function (e) {
          if (!e.changedTouches || !e.changedTouches[0]) return;
          var dx = e.changedTouches[0].clientX - touchStartX;
          if (Math.abs(dx) > 45) {
            stepLightbox(dx < 0 ? 1 : -1);
          }
        },
        { passive: true }
      );
    }

    renderGallery('all');
    return openLightbox;
  }

  /* ------------------------------------------------------------------------
     10. Coming Soon Cross-Play & Platforms Modal
     ------------------------------------------------------------------------ */
  function initPlatformsModal() {
    var modal = qs('#platforms-modal');
    if (!modal) return;

    var closeBtn = qs('#platforms-modal-close', modal);
    var lastFocused = null;

    function openModal() {
      lastFocused = document.activeElement;
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      if (closeBtn) closeBtn.focus();
    }

    function closeModal() {
      if (!modal.classList.contains('is-open')) return;
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      if (lastFocused && typeof lastFocused.focus === 'function') {
        lastFocused.focus();
      }
    }

    qsa('[data-open-platforms-modal]').forEach(function (trigger) {
      trigger.addEventListener('click', function (e) {
        e.preventDefault();
        openModal();
      });
    });

    qsa('[data-modal-close]', modal).forEach(function (el) {
      el.addEventListener('click', closeModal);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && modal.classList.contains('is-open')) {
        closeModal();
      }
    });
  }

  /* ------------------------------------------------------------------------
     11. Gentle Scroll-Reveal Animations (deep-link & hash-jump safe)
     ------------------------------------------------------------------------ */
  function initScrollReveal() {
    var nodes = qsa('.reveal');
    if (!nodes.length) return;
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      nodes.forEach(function (n) {
        n.classList.add('is-visible');
      });
      return;
    }

    function revealNearViewport() {
      var vh = window.innerHeight || 900;
      nodes.forEach(function (n) {
        var r = n.getBoundingClientRect();
        // Reveal anything already above or intersecting (with generous margin)
        if (r.top < vh + 120) {
          n.classList.add('is-visible');
        }
      });
    }

    // Mark everything currently in/above view visible BEFORE enabling hidden class
    revealNearViewport();
    document.documentElement.classList.add('has-reveal');

    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: '120px 0px 120px 0px' }
    );

    nodes.forEach(function (n) {
      if (!n.classList.contains('is-visible')) {
        io.observe(n);
      }
    });

    window.addEventListener('hashchange', function () {
      window.setTimeout(revealNearViewport, 60);
    });
  }

  /* ------------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', function () {
    initSiteConfig();
    initHeader();
    initMobileDrawer();
    initHeroVista();
    initHeroMotes();
    initClassStage();
    initWorldAtlas();
    initLivingWorld();
    var openLightbox = initGalleryAndLightbox();
    initEditorialPillars(openLightbox);
    initPlatformsModal();
    initScrollReveal();
  });
})();
