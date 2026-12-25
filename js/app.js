/**
 * Lumendelve — Homepage Interactions
 * Header scroll state, mobile drawer, 4->8 Class Tree + 16:9 Stage,
 * The World (Cities / Maps / World Map), and Fullscreen Lightbox.
 */
(function () {
  'use strict';

  var CONFIG = window.SITE_CONFIG || {};
  var CLASSES = window.CLASS_DATA;
  var WORLD = window.WORLD_DATA;

  var state = {
    activeClassId: CLASSES ? CLASSES.defaultId : 'reaver',
    activeWorldTab: 'cities',
    activeCityId: WORLD && WORLD.cities[0] ? WORLD.cities[0].id : 'solstice',
    activeMapId: WORLD && WORLD.maps[0] ? WORLD.maps[0].id : 'ironwood_outskirts',
    lightboxItems: [],
    lightboxIndex: 0,
    lastFocus: null
  };

  /* ------------------------------------------------------------------------
     Helpers
     ------------------------------------------------------------------------ */

  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        if (k === 'className') {
          node.className = attrs[k];
        } else if (k === 'text') {
          node.textContent = attrs[k];
        } else if (attrs[k] !== null && attrs[k] !== undefined) {
          node.setAttribute(k, String(attrs[k]));
        }
      });
    }
    if (children) {
      children.forEach(function (child) {
        if (child) node.appendChild(child);
      });
    }
    return node;
  }

  function svgEl(tag, attrs) {
    var node = document.createElementNS('http://www.w3.org/2000/svg', tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        node.setAttribute(k, String(attrs[k]));
      });
    }
    return node;
  }

  function createCrossfader(idA, idB) {
    var imgA = document.getElementById(idA);
    var imgB = document.getElementById(idB);
    var front = imgA;
    var back = imgB;
    var reqId = 0;

    return {
      set: function (src, alt) {
        if (!front || !back) return;
        if (front.getAttribute('src') === src) {
          front.alt = alt;
          return;
        }
        reqId += 1;
        var currentReq = reqId;

        function commit() {
          if (currentReq !== reqId) return;
          back.alt = alt;
          back.removeAttribute('aria-hidden');
          back.classList.add('is-visible');
          front.classList.remove('is-visible');
          front.setAttribute('aria-hidden', 'true');
          var prev = front;
          front = back;
          back = prev;
        }

        back.onload = commit;
        back.onerror = commit;
        back.src = src;
        if (back.complete && back.naturalWidth > 0) {
          commit();
        }
      }
    };
  }

  /* ------------------------------------------------------------------------
     Centralized Discord Links
     ------------------------------------------------------------------------ */

  function syncDiscordLinks() {
    if (!CONFIG.discordInviteUrl) return;
    document.querySelectorAll('[data-discord-link]').forEach(function (link) {
      link.href = CONFIG.discordInviteUrl;
    });
  }

  /* ------------------------------------------------------------------------
     Header Scroll State & Mobile Drawer
     ------------------------------------------------------------------------ */

  function initHeader() {
    var header = document.getElementById('site-header');
    if (header) {
      var onScroll = function () {
        header.classList.toggle('is-scrolled', window.scrollY > 36);
      };
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
    }

    var toggle = document.getElementById('nav-toggle');
    var drawer = document.getElementById('mobile-drawer');
    if (!toggle || !drawer) return;

    function openDrawer() {
      drawer.hidden = false;
      toggle.setAttribute('aria-expanded', 'true');
      document.body.classList.add('no-scroll');
      var closeBtn = drawer.querySelector('.mobile-drawer-close');
      if (closeBtn) closeBtn.focus();
    }

    function closeDrawer() {
      if (drawer.hidden) return;
      drawer.hidden = true;
      toggle.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('no-scroll');
      toggle.focus();
    }

    toggle.addEventListener('click', openDrawer);
    drawer.querySelectorAll('[data-drawer-close]').forEach(function (btn) {
      btn.addEventListener('click', closeDrawer);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !drawer.hidden) closeDrawer();
    });
  }

  /* ------------------------------------------------------------------------
     Band 2: 4->8 Class Tree, 16:9 Showcase Stage & 8-Spec Grid
     ------------------------------------------------------------------------ */

  function initClasses() {
    if (!CLASSES) return;

    var treeRoot = document.getElementById('class-tree');
    var specsGrid = document.getElementById('specs-grid');
    var stageMedia = document.getElementById('class-stage-media');
    var stageExpand = document.getElementById('class-stage-expand');
    var stageSymbol = document.getElementById('class-stage-symbol');
    var stageName = document.getElementById('class-stage-name');
    var stageMeta = document.getElementById('class-stage-meta');
    var stageSummary = document.getElementById('class-stage-summary');
    var stageCodex = document.getElementById('class-stage-codex');
    var fader = createCrossfader('class-stage-img-a', 'class-stage-img-b');

    if (!treeRoot || !specsGrid) return;

    var allClassSlides = [];
    CLASSES.tree.forEach(function (base) {
      allClassSlides.push({
        id: base.id,
        src: base.shot,
        title: base.name,
        subtitle: base.meta + ' — ' + base.summary
      });
      base.specs.forEach(function (spec) {
        allClassSlides.push({
          id: spec.id,
          src: spec.shot,
          title: spec.name,
          subtitle: spec.meta + ' — ' + spec.summary
        });
      });
    });

    function buildTreeNode(item, isSpec) {
      var btn = el('button', {
        type: 'button',
        className: 'tree-node' + (isSpec ? ' tree-node--spec' : ' tree-node--base'),
        'data-class-id': item.id,
        'aria-pressed': 'false'
      }, [
        el('img', {
          className: 'tree-emblem',
          src: item.symbol,
          alt: '',
          width: isSpec ? 48 : 54,
          height: isSpec ? 48 : 54
        }),
        el('span', { className: 'tree-label', text: item.name })
      ]);
      btn.addEventListener('click', function () {
        selectClass(item.id);
      });
      return btn;
    }

    CLASSES.tree.forEach(function (base) {
      var svg = svgEl('svg', {
        class: 'tree-connector',
        viewBox: '0 0 200 30',
        preserveAspectRatio: 'none',
        'aria-hidden': 'true'
      });

      var leftLine = svgEl('path', {
        class: 'tree-line tree-line-left',
        'data-branch-left': base.specs[0].id,
        d: 'M 100 15 H 52 Q 50 15 50 17 V 28'
      });
      var rightLine = svgEl('path', {
        class: 'tree-line tree-line-right',
        'data-branch-right': base.specs[1].id,
        d: 'M 100 15 H 148 Q 150 15 150 17 V 28'
      });
      var stemLine = svgEl('path', {
        class: 'tree-line tree-line-stem',
        'data-branch-stem': base.id,
        d: 'M 100 2 V 15'
      });

      svg.appendChild(leftLine);
      svg.appendChild(rightLine);
      svg.appendChild(stemLine);

      var specsRow = el('div', { className: 'tree-specs' }, [
        buildTreeNode(base.specs[0], true),
        buildTreeNode(base.specs[1], true)
      ]);

      var branch = el('div', { className: 'tree-branch', 'data-base-id': base.id }, [
        buildTreeNode(base, false),
        svg,
        specsRow
      ]);

      treeRoot.appendChild(branch);
    });

    CLASSES.specs.forEach(function (spec) {
      var tile = el('button', {
        type: 'button',
        className: 'spec-tile',
        'data-spec-tile': spec.id,
        'aria-pressed': 'false'
      }, [
        el('img', {
          className: 'spec-tile-img',
          src: spec.shot,
          alt: spec.name + ' specialization',
          width: 1440,
          height: 810,
          loading: 'lazy'
        }),
        el('div', { className: 'spec-tile-cap' }, [
          el('img', {
            className: 'spec-tile-sym',
            src: spec.symbol,
            alt: '',
            width: 22,
            height: 22
          }),
          el('span', { className: 'spec-tile-name', text: spec.name })
        ])
      ]);
      tile.addEventListener('click', function () {
        selectClass(spec.id);
      });
      specsGrid.appendChild(tile);
    });

    function selectClass(id) {
      var item = CLASSES.byId[id];
      if (!item) return;
      state.activeClassId = id;

      fader.set(item.shot, item.name + ' — ' + item.meta);
      if (stageSymbol) stageSymbol.src = item.symbol;
      if (stageName) stageName.textContent = item.name;
      if (stageMeta) stageMeta.textContent = item.meta;
      if (stageSummary) stageSummary.textContent = item.summary;
      if (stageCodex) stageCodex.href = item.codexUrl;

      treeRoot.querySelectorAll('.tree-node').forEach(function (btn) {
        var nodeId = btn.getAttribute('data-class-id');
        var isActive = nodeId === id;
        var isParent = item.kind === 'spec' && nodeId === item.baseId;
        btn.classList.toggle('is-active', isActive);
        btn.classList.toggle('is-parent', isParent);
        btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
      });

      treeRoot.querySelectorAll('.tree-branch').forEach(function (branch) {
        var bId = branch.getAttribute('data-base-id');
        var inBranch = item.baseId === bId;
        var stem = branch.querySelector('[data-branch-stem]');
        var left = branch.querySelector('[data-branch-left]');
        var right = branch.querySelector('[data-branch-right]');

        if (stem) {
          stem.classList.toggle('is-active', inBranch);
          stem.classList.remove('is-soft');
        }
        if (left) {
          var leftMatch = left.getAttribute('data-branch-left') === id;
          left.classList.toggle('is-active', leftMatch);
          left.classList.toggle('is-soft', inBranch && item.kind === 'base');
        }
        if (right) {
          var rightMatch = right.getAttribute('data-branch-right') === id;
          right.classList.toggle('is-active', rightMatch);
          right.classList.toggle('is-soft', inBranch && item.kind === 'base');
        }
      });

      specsGrid.querySelectorAll('.spec-tile').forEach(function (tile) {
        var match = tile.getAttribute('data-spec-tile') === id;
        tile.classList.toggle('is-active', match);
        tile.setAttribute('aria-pressed', match ? 'true' : 'false');
      });
    }

    function openClassLightbox() {
      var idx = allClassSlides.findIndex(function (s) {
        return s.id === state.activeClassId;
      });
      openLightbox(allClassSlides, idx >= 0 ? idx : 0);
    }

    if (stageMedia) stageMedia.addEventListener('click', openClassLightbox);
    if (stageExpand) {
      stageExpand.addEventListener('click', function (e) {
        e.stopPropagation();
        openClassLightbox();
      });
    }

    selectClass(state.activeClassId);
  }

  /* ------------------------------------------------------------------------
     Band 3: The World (Cities 6 | Maps 13 | World Map)
     ------------------------------------------------------------------------ */

  function initWorld() {
    if (!WORLD) return;

    var tabs = document.querySelectorAll('[data-world-tab]');
    var panels = {
      cities: document.getElementById('panel-cities'),
      maps: document.getElementById('panel-maps'),
      realm: document.getElementById('panel-realm')
    };

    var cityFader = createCrossfader('city-stage-img-a', 'city-stage-img-b');
    var mapFader = createCrossfader('map-stage-img-a', 'map-stage-img-b');

    var citiesList = document.getElementById('cities-list');
    var cityThumbs = document.getElementById('city-thumbs');
    var cityStage = document.getElementById('city-stage');
    var cityStageName = document.getElementById('city-stage-name');
    var cityStageExpand = document.getElementById('city-stage-expand');
    var cityMobileCaption = document.getElementById('city-mobile-caption');

    var mapsList = document.getElementById('maps-list');
    var mapThumbs = document.getElementById('map-thumbs');
    var mapStage = document.getElementById('map-stage');
    var mapStageName = document.getElementById('map-stage-name');
    var mapStageLevel = document.getElementById('map-stage-level');
    var mapStageExpand = document.getElementById('map-stage-expand');
    var mapMobileCaption = document.getElementById('map-mobile-caption');

    var realmStage = document.getElementById('realm-map-stage');

    var citySlides = WORLD.cities.map(function (c) {
      return { id: c.id, src: c.shot, title: c.name, subtitle: c.summary };
    });
    var mapSlides = WORLD.maps.map(function (m) {
      return { id: m.id, src: m.shot, title: m.name + ' (' + m.level + ')', subtitle: m.summary };
    });

    function switchWorldTab(tabName) {
      state.activeWorldTab = tabName;
      tabs.forEach(function (tab) {
        var active = tab.getAttribute('data-world-tab') === tabName;
        tab.classList.toggle('is-active', active);
        tab.setAttribute('aria-selected', active ? 'true' : 'false');
      });
      Object.keys(panels).forEach(function (key) {
        if (panels[key]) panels[key].hidden = key !== tabName;
      });
    }

    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        switchWorldTab(tab.getAttribute('data-world-tab'));
      });
    });

    /* Cities (6) */
    WORLD.cities.forEach(function (city) {
      if (citiesList) {
        var row = el('button', {
          type: 'button',
          className: 'world-item',
          'data-city-item': city.id,
          'aria-pressed': 'false'
        }, [
          el('div', { className: 'world-item-row' }, [
            el('span', { className: 'world-item-name', text: city.name })
          ]),
          el('p', { className: 'world-item-desc', text: city.summary })
        ]);
        row.addEventListener('click', function () {
          selectCity(city.id);
        });
        citiesList.appendChild(row);
      }

      if (cityThumbs) {
        var thumb = el('button', {
          type: 'button',
          className: 'world-thumb',
          'data-city-thumb': city.id,
          'aria-pressed': 'false'
        }, [
          el('img', {
            src: city.shot,
            alt: city.name,
            width: 1440,
            height: 810,
            loading: 'lazy'
          }),
          el('div', { className: 'world-thumb-cap' }, [
            el('span', { className: 'world-thumb-name', text: city.name })
          ])
        ]);
        thumb.addEventListener('click', function () {
          selectCity(city.id);
        });
        cityThumbs.appendChild(thumb);
      }
    });

    function selectCity(id) {
      var city = WORLD.cities.find(function (c) { return c.id === id; });
      if (!city) return;
      state.activeCityId = id;

      cityFader.set(city.shot, city.name + ' — ' + city.summary);
      if (cityStageName) cityStageName.textContent = city.name;
      if (cityMobileCaption) {
        cityMobileCaption.innerHTML = '';
        cityMobileCaption.appendChild(el('strong', { text: city.name }));
        cityMobileCaption.appendChild(el('p', { text: city.summary }));
      }

      if (citiesList) {
        citiesList.querySelectorAll('[data-city-item]').forEach(function (item) {
          var active = item.getAttribute('data-city-item') === id;
          item.classList.toggle('is-active', active);
          item.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
      }
      if (cityThumbs) {
        cityThumbs.querySelectorAll('[data-city-thumb]').forEach(function (thumb) {
          var active = thumb.getAttribute('data-city-thumb') === id;
          thumb.classList.toggle('is-active', active);
          thumb.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
      }
    }

    function openCityLightbox() {
      var idx = citySlides.findIndex(function (s) { return s.id === state.activeCityId; });
      openLightbox(citySlides, idx >= 0 ? idx : 0);
    }

    if (cityStage) cityStage.addEventListener('click', openCityLightbox);
    if (cityStageExpand) {
      cityStageExpand.addEventListener('click', function (e) {
        e.stopPropagation();
        openCityLightbox();
      });
    }

    /* Maps (13) */
    WORLD.maps.forEach(function (zone) {
      if (mapsList) {
        var row = el('button', {
          type: 'button',
          className: 'world-item',
          'data-map-item': zone.id,
          'aria-pressed': 'false'
        }, [
          el('div', { className: 'world-item-row' }, [
            el('span', { className: 'world-item-name', text: zone.name }),
            el('span', { className: 'world-item-level', text: zone.level })
          ]),
          el('p', { className: 'world-item-desc', text: zone.summary })
        ]);
        row.addEventListener('click', function () {
          selectMap(zone.id);
        });
        mapsList.appendChild(row);
      }

      if (mapThumbs) {
        var thumb = el('button', {
          type: 'button',
          className: 'world-thumb',
          'data-map-thumb': zone.id,
          'aria-pressed': 'false'
        }, [
          el('img', {
            src: zone.shot,
            alt: zone.name + ' (' + zone.level + ')',
            width: 1440,
            height: 810,
            loading: 'lazy'
          }),
          el('div', { className: 'world-thumb-cap' }, [
            el('span', { className: 'world-thumb-name', text: zone.name }),
            el('span', { className: 'world-thumb-lvl', text: zone.level })
          ])
        ]);
        thumb.addEventListener('click', function () {
          selectMap(zone.id);
          if (mapStage) {
            var rect = mapStage.getBoundingClientRect();
            if (rect.top < 72) {
              mapStage.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
          }
        });
        mapThumbs.appendChild(thumb);
      }
    });

    function selectMap(id) {
      var zone = WORLD.maps.find(function (m) { return m.id === id; });
      if (!zone) return;
      state.activeMapId = id;

      mapFader.set(zone.shot, zone.name + ' (' + zone.level + ') — ' + zone.summary);
      if (mapStageName) mapStageName.textContent = zone.name;
      if (mapStageLevel) mapStageLevel.textContent = zone.level;
      if (mapMobileCaption) {
        mapMobileCaption.innerHTML = '';
        mapMobileCaption.appendChild(el('strong', { text: zone.name }));
        mapMobileCaption.appendChild(el('span', { text: zone.level }));
        mapMobileCaption.appendChild(el('p', { text: zone.summary }));
      }

      if (mapsList) {
        mapsList.querySelectorAll('[data-map-item]').forEach(function (item) {
          var active = item.getAttribute('data-map-item') === id;
          item.classList.toggle('is-active', active);
          item.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
      }
      if (mapThumbs) {
        mapThumbs.querySelectorAll('[data-map-thumb]').forEach(function (thumb) {
          var active = thumb.getAttribute('data-map-thumb') === id;
          thumb.classList.toggle('is-active', active);
          thumb.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
      }
    }

    function openMapLightbox() {
      var idx = mapSlides.findIndex(function (s) { return s.id === state.activeMapId; });
      openLightbox(mapSlides, idx >= 0 ? idx : 0);
    }

    if (mapStage) mapStage.addEventListener('click', openMapLightbox);
    if (mapStageExpand) {
      mapStageExpand.addEventListener('click', function (e) {
        e.stopPropagation();
        openMapLightbox();
      });
    }

    /* World Map Interactive Markers */
    if (realmStage) {
      var markers = WORLD.cities.concat(WORLD.maps);
      markers.forEach(function (item) {
        var isCity = item.type === 'city';
        var label = isCity ? item.name : item.name + ' · ' + item.level;
        var pin = el('button', {
          type: 'button',
          className: 'map-pin ' + (isCity ? 'map-pin--city' : 'map-pin--map'),
          'aria-label': 'View ' + label
        }, [
          el('span', { className: 'map-pin-dot', 'aria-hidden': 'true' }),
          el('span', { className: 'map-pin-tip', text: label })
        ]);

        pin.style.left = item.x + '%';
        pin.style.top = item.y + '%';
        if (item.y < 20) pin.setAttribute('data-edge-top', '');
        if (item.x < 20) pin.setAttribute('data-edge-left', '');
        if (item.x > 80) pin.setAttribute('data-edge-right', '');

        pin.addEventListener('click', function () {
          if (isCity) {
            selectCity(item.id);
            switchWorldTab('cities');
          } else {
            selectMap(item.id);
            switchWorldTab('maps');
          }
          var worldSection = document.getElementById('world');
          if (worldSection) {
            worldSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        });

        realmStage.appendChild(pin);
      });
    }

    selectCity(state.activeCityId);
    selectMap(state.activeMapId);
  }

  /* ------------------------------------------------------------------------
     Fullscreen Lightbox
     ------------------------------------------------------------------------ */

  var lightboxEl = document.getElementById('lightbox');
  var lightboxImg = document.getElementById('lightbox-img');
  var lightboxCaption = document.getElementById('lightbox-caption');
  var lightboxClose = document.getElementById('lightbox-close');
  var lightboxPrev = document.getElementById('lightbox-prev');
  var lightboxNext = document.getElementById('lightbox-next');

  function renderLightbox() {
    var item = state.lightboxItems[state.lightboxIndex];
    if (!item || !lightboxImg || !lightboxCaption) return;
    lightboxImg.src = item.src;
    lightboxImg.alt = item.title;
    lightboxCaption.innerHTML = '';
    lightboxCaption.appendChild(el('strong', { text: item.title }));
    if (item.subtitle) {
      lightboxCaption.appendChild(document.createTextNode(' — ' + item.subtitle));
    }
    var multi = state.lightboxItems.length > 1;
    if (lightboxPrev) lightboxPrev.hidden = !multi;
    if (lightboxNext) lightboxNext.hidden = !multi;
  }

  function openLightbox(items, index) {
    if (!lightboxEl || !items || !items.length) return;
    state.lastFocus = document.activeElement;
    state.lightboxItems = items;
    state.lightboxIndex = index || 0;
    renderLightbox();
    lightboxEl.hidden = false;
    document.body.classList.add('no-scroll');
    if (lightboxClose) lightboxClose.focus();
  }

  function closeLightbox() {
    if (!lightboxEl || lightboxEl.hidden) return;
    lightboxEl.hidden = true;
    document.body.classList.remove('no-scroll');
    if (state.lastFocus && typeof state.lastFocus.focus === 'function') {
      state.lastFocus.focus();
    }
  }

  function stepLightbox(delta) {
    var len = state.lightboxItems.length;
    if (len < 2) return;
    state.lightboxIndex = (state.lightboxIndex + delta + len) % len;
    renderLightbox();
  }

  function initLightbox() {
    if (!lightboxEl) return;
    if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
    if (lightboxPrev) lightboxPrev.addEventListener('click', function () { stepLightbox(-1); });
    if (lightboxNext) lightboxNext.addEventListener('click', function () { stepLightbox(1); });

    lightboxEl.addEventListener('click', function (e) {
      if (e.target === lightboxEl) closeLightbox();
    });

    document.addEventListener('keydown', function (e) {
      if (lightboxEl.hidden) return;
      if (e.key === 'Escape') closeLightbox();
      else if (e.key === 'ArrowLeft') stepLightbox(-1);
      else if (e.key === 'ArrowRight') stepLightbox(1);
    });
  }

  /* ------------------------------------------------------------------------
     Legacy Subpage Hash Compatibility
     ------------------------------------------------------------------------ */

  function handleLegacyHash() {
    var hash = window.location.hash;
    if (hash === '#gameplay') {
      var classesEl = document.getElementById('classes');
      if (classesEl) classesEl.scrollIntoView();
    } else if (hash === '#gallery') {
      var worldEl = document.getElementById('world');
      if (worldEl) worldEl.scrollIntoView();
    }
  }

  /* ------------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------------ */

  syncDiscordLinks();
  initHeader();
  initClasses();
  initWorld();
  initLightbox();
  handleLegacyHash();
})();
