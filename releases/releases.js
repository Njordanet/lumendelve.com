(function () {
  'use strict';

  const INITIAL_LIMIT = 20;
  const LOAD_MORE_STEP = 25;
  const AUTO_EXPAND_COUNT = 5;

  const state = {
    releases: [],
    filtered: [],
    visibleLimit: INITIAL_LIMIT,
    filterType: 'all',
    searchQuery: '',
    expandedIds: new Set(),
    highlightedId: null,
    latestId: null,
  };

  const els = {
    statLatest: document.getElementById('stat-latest'),
    statLatestDate: document.getElementById('stat-latest-date'),
    statTotal: document.getElementById('stat-total'),
    statMilestones: document.getElementById('stat-milestones'),
    statPatches: document.getElementById('stat-patches'),
    pillAll: document.getElementById('pill-count-all'),
    pillMilestone: document.getElementById('pill-count-milestone'),
    pillPatch: document.getElementById('pill-count-patch'),
    searchInput: document.getElementById('release-search'),
    searchClear: document.getElementById('search-clear'),
    versionJump: document.getElementById('version-jump'),
    filterBtns: document.querySelectorAll('.filter-pill[data-filter]'),
    expandAllBtn: document.getElementById('expand-all-btn'),
    collapseAllBtn: document.getElementById('collapse-all-btn'),
    resultsSummary: document.getElementById('results-summary'),
    timeline: document.getElementById('release-timeline'),
    paginationBar: document.getElementById('pagination-bar'),
    loadMoreBtn: document.getElementById('load-more-btn'),
    showAllBtn: document.getElementById('show-all-btn'),
    toast: document.getElementById('copy-toast'),
    navToggle: document.getElementById('nav-toggle'),
    mobileDrawer: document.getElementById('mobile-drawer'),
  };

  /* Mobile Nav Drawer */
  function setDrawerOpen(open) {
    if (!els.mobileDrawer || !els.navToggle) return;
    els.mobileDrawer.classList.toggle('is-open', open);
    els.mobileDrawer.setAttribute('aria-hidden', open ? 'false' : 'true');
    els.navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    document.body.style.overflow = open ? 'hidden' : '';
  }

  if (els.navToggle && els.mobileDrawer) {
    els.navToggle.addEventListener('click', function () {
      const isOpen = els.mobileDrawer.classList.contains('is-open');
      setDrawerOpen(!isOpen);
    });
    els.mobileDrawer.querySelectorAll('[data-drawer-close]').forEach(function (el) {
      el.addEventListener('click', function () {
        setDrawerOpen(false);
      });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && els.mobileDrawer.classList.contains('is-open')) {
        setDrawerOpen(false);
      }
    });
  }

  /* Helpers */
  function esc(val) {
    return String(val == null ? '' : val)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function escapeRegExp(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  function highlightMatches(escapedText, query) {
    if (!query) return escapedText;
    const safeQuery = escapeRegExp(esc(query));
    if (!safeQuery) return escapedText;
    try {
      const re = new RegExp('(' + safeQuery + ')', 'gi');
      return escapedText.replace(re, '<mark class="search-hit">$1</mark>');
    } catch (_err) {
      return escapedText;
    }
  }

  function formatInlineMarkdown(raw, query) {
    // Split out inline code spans so we don't mangle backtick contents
    const tokens = String(raw || '').split(/(`[^`]+`)/g);
    return tokens
      .map(function (tok) {
        if (tok.startsWith('`') && tok.endsWith('`') && tok.length >= 2) {
          return '<code>' + highlightMatches(esc(tok.slice(1, -1)), query) + '</code>';
        }
        let html = esc(tok);
        html = html.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
        return highlightMatches(html, query);
      })
      .join('');
  }

  function sectionClassForHeading(heading) {
    const h = String(heading || '').toLowerCase();
    if (h.includes('added') && !h.includes('improved')) return 'sec-added';
    if (h.includes('improved') || h.includes('polish') || h.includes('rework')) return 'sec-improved';
    if (h.includes('fixed') || h.includes('fix')) return 'sec-fixed';
    if (h.includes('removed')) return 'sec-removed';
    if (h.includes('changed') || h.includes('balance')) return 'sec-changed';
    return 'sec-default';
  }

  function formatDateLabel(isoDate) {
    if (!isoDate) return 'Undated';
    const parts = isoDate.split('-');
    if (parts.length !== 3) return isoDate;
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const y = parts[0];
    const m = parseInt(parts[1], 10) - 1;
    const d = parseInt(parts[2], 10);
    if (!months[m] || Number.isNaN(d)) return isoDate;
    return months[m] + ' ' + d + ', ' + y;
  }

  let toastTimer = null;
  function showToast(msg) {
    if (!els.toast) return;
    els.toast.textContent = msg;
    els.toast.hidden = false;
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      els.toast.hidden = true;
    }, 2200);
  }

  function buildSearchBlob(rel) {
    const parts = [rel.id, rel.version, 'v' + rel.version, rel.date || ''];
    if (rel.build != null) parts.push('build ' + rel.build);
    (rel.sections || []).forEach(function (sec) {
      parts.push(sec.heading || '');
      (sec.items || []).forEach(function (item) {
        if (item.lead) parts.push(item.lead);
        if (item.text) parts.push(item.text);
        (item.subItems || []).forEach(function (sub) {
          if (sub.lead) parts.push(sub.lead);
          if (sub.text) parts.push(sub.text);
        });
      });
    });
    return parts.join(' ').toLowerCase();
  }

  function matchesFilter(rel, filterType) {
    if (filterType === 'milestone') return rel.type === 'major' || rel.type === 'minor';
    if (filterType === 'patch') return rel.type === 'patch';
    return true;
  }

  function computeFiltered() {
    const q = state.searchQuery.trim().toLowerCase();
    state.filtered = state.releases.filter(function (rel) {
      if (!matchesFilter(rel, state.filterType)) return false;
      if (!q) return true;
      return rel._searchBlob.includes(q);
    });
  }

  function renderReleaseCard(rel, query) {
    const isMilestone = rel.type === 'major' || rel.type === 'minor';
    const isLatest = rel.id === state.latestId;
    const isExpanded = Boolean(query) || state.expandedIds.has(rel.id);
    const isHighlighted = state.highlightedId === rel.id;

    const badges = [];
    if (isLatest) {
      badges.push('<span class="badge badge-latest">Latest</span>');
    }
    if (rel.type === 'major') {
      badges.push('<span class="badge badge-major">Major</span>');
    } else if (rel.type === 'minor') {
      badges.push('<span class="badge badge-minor">Milestone</span>');
    } else {
      badges.push('<span class="badge badge-patch">Patch</span>');
    }
    if (rel.build != null) {
      badges.push('<span class="badge badge-build">Build ' + esc(rel.build) + '</span>');
    }

    const sectionsHtml = (rel.sections || [])
      .map(function (sec) {
        const itemsHtml = (sec.items || [])
          .map(function (item) {
            const leadHtml = item.lead
              ? '<span class="item-lead">' + formatInlineMarkdown(item.lead, query) + '</span>' + (item.text ? ': ' : '')
              : '';
            const textHtml = item.text ? formatInlineMarkdown(item.text, query) : '';
            const subHtml =
              item.subItems && item.subItems.length
                ? '<ul class="release-sublist">' +
                  item.subItems
                    .map(function (sub) {
                      const sLead = sub.lead
                        ? '<span class="item-lead">' + formatInlineMarkdown(sub.lead, query) + '</span>' + (sub.text ? ': ' : '')
                        : '';
                      return '<li>' + sLead + formatInlineMarkdown(sub.text || '', query) + '</li>';
                    })
                    .join('') +
                  '</ul>'
                : '';
            return '<li>' + leadHtml + textHtml + subHtml + '</li>';
          })
          .join('');
        return (
          '<div class="release-section">' +
          '<h3 class="section-heading ' + sectionClassForHeading(sec.heading) + '">' +
          highlightMatches(esc(sec.heading), query) +
          '</h3>' +
          '<ul class="release-list">' + itemsHtml + '</ul>' +
          '</div>'
        );
      })
      .join('');

    const itemWord = rel.itemCount === 1 ? 'change' : 'changes';
    const headlineEsc = highlightMatches(esc(rel.headline || ''), query);

    return (
      '<article id="' + esc(rel.id) + '" class="release-card' +
      (isMilestone ? ' is-milestone' : '') +
      (isExpanded ? ' is-expanded' : '') +
      (isHighlighted ? ' is-highlighted' : '') +
      '" data-release-id="' + esc(rel.id) + '">' +
        '<div class="release-card-header">' +
          '<button class="release-toggle" type="button" data-action="toggle" aria-expanded="' + (isExpanded ? 'true' : 'false') + '">' +
            '<div class="release-meta-row">' +
              '<span class="version-title">' + highlightMatches(esc('v' + rel.version), query) + '</span>' +
              badges.join('') +
              '<span class="release-date">' + esc(formatDateLabel(rel.date)) + '</span>' +
            '</div>' +
            '<div class="release-headline">' +
              '<span>' + headlineEsc + ' &middot; ' + esc(rel.itemCount) + ' ' + itemWord + '</span>' +
            '</div>' +
          '</button>' +
          '<div class="release-card-actions">' +
            '<button class="copy-link-btn" type="button" data-action="copy" data-id="' + esc(rel.id) + '" aria-label="Copy link to ' + esc(rel.id) + '">' +
              '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
                '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />' +
                '<path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />' +
              '</svg>' +
              '<span>Link</span>' +
            '</button>' +
            '<button class="chevron-btn" type="button" data-action="toggle" aria-label="' + (isExpanded ? 'Collapse' : 'Expand') + ' ' + esc(rel.id) + '">' +
              '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
                '<path d="m6 9 6 6 6-6" />' +
              '</svg>' +
            '</button>' +
          '</div>' +
        '</div>' +
        '<div class="release-card-body">' + sectionsHtml + '</div>' +
      '</article>'
    );
  }

  function render() {
    computeFiltered();
    const query = state.searchQuery.trim();
    const totalMatches = state.filtered.length;
    const isSearching = query.length > 0;
    const showLimit = isSearching ? Math.max(state.visibleLimit, 60) : state.visibleLimit;
    const slice = state.filtered.slice(0, showLimit);

    if (els.searchClear) {
      els.searchClear.hidden = !isSearching;
    }

    if (els.resultsSummary) {
      if (totalMatches === 0) {
        els.resultsSummary.textContent = 'No releases match "' + query + '".';
      } else {
        const filterLabel =
          state.filterType === 'milestone'
            ? ' milestone releases'
            : state.filterType === 'patch'
            ? ' patch releases'
            : ' releases';
        els.resultsSummary.textContent =
          'Showing ' + slice.length + ' of ' + totalMatches + filterLabel +
          (isSearching ? ' matching "' + query + '"' : '') +
          '.';
      }
    }

    if (slice.length === 0) {
      els.timeline.innerHTML =
        '<div class="empty-card">' +
          '<p>No entries found in the Chronicle for those filters.</p>' +
          '<button id="reset-filters-inline" class="btn-parchment-secondary" type="button">Reset Filters</button>' +
        '</div>';
      const resetBtn = document.getElementById('reset-filters-inline');
      if (resetBtn) {
        resetBtn.addEventListener('click', function () {
          state.searchQuery = '';
          state.filterType = 'all';
          els.searchInput.value = '';
          updateFilterButtons();
          render();
        });
      }
    } else {
      els.timeline.innerHTML = slice
        .map(function (rel) {
          return renderReleaseCard(rel, query);
        })
        .join('');
    }

    const remaining = totalMatches - slice.length;
    if (remaining > 0) {
      els.paginationBar.hidden = false;
      const nextBatch = Math.min(remaining, LOAD_MORE_STEP);
      els.loadMoreBtn.textContent = 'Load ' + nextBatch + ' More';
      els.showAllBtn.textContent = 'Show All ' + totalMatches + ' Versions';
    } else {
      els.paginationBar.hidden = true;
    }
  }

  function updateFilterButtons() {
    els.filterBtns.forEach(function (btn) {
      const active = btn.getAttribute('data-filter') === state.filterType;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
  }

  function jumpToRelease(releaseId) {
    if (!releaseId) return;
    const idx = state.releases.findIndex(function (r) {
      return r.id === releaseId;
    });
    if (idx === -1) return;

    // Ensure the release is visible by clearing restrictive filters if needed
    const target = state.releases[idx];
    if (!matchesFilter(target, state.filterType) || (state.searchQuery && !target._searchBlob.includes(state.searchQuery.toLowerCase()))) {
      state.filterType = 'all';
      state.searchQuery = '';
      els.searchInput.value = '';
      updateFilterButtons();
    }

    computeFiltered();
    const filteredIdx = state.filtered.findIndex(function (r) {
      return r.id === releaseId;
    });
    if (filteredIdx >= state.visibleLimit) {
      state.visibleLimit = filteredIdx + 10;
    }

    state.expandedIds.add(releaseId);
    state.highlightedId = releaseId;
    render();

    if (window.location.hash !== '#' + releaseId) {
      window.history.replaceState(null, '', '#' + releaseId);
    }

    const card = document.getElementById(releaseId);
    if (card) {
      card.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function populateJumpSelect() {
    if (!els.versionJump) return;
    const frag = document.createDocumentFragment();
    state.releases.forEach(function (rel) {
      const opt = document.createElement('option');
      opt.value = rel.id;
      const buildLabel = rel.build != null ? ' (Build ' + rel.build + ')' : '';
      opt.textContent = 'v' + rel.version + buildLabel + (rel.date ? ' — ' + rel.date : '');
      frag.appendChild(opt);
    });
    els.versionJump.appendChild(frag);
  }

  function copyReleaseLink(releaseId, buttonEl) {
    const url = window.location.origin + window.location.pathname + '#' + releaseId;
    window.history.replaceState(null, '', '#' + releaseId);

    const markCopied = function () {
      buttonEl.classList.add('is-copied');
      const span = buttonEl.querySelector('span');
      if (span) span.textContent = 'Copied!';
      showToast('Copied link to #' + releaseId);
      window.setTimeout(function () {
        buttonEl.classList.remove('is-copied');
        if (span) span.textContent = 'Link';
      }, 1800);
    };

    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      navigator.clipboard.writeText(url).then(markCopied).catch(function () {
        showToast('Link updated: #' + releaseId);
      });
    } else {
      showToast('Link updated: #' + releaseId);
    }
  }

  /* Event Delegation */
  els.timeline.addEventListener('click', function (e) {
    const copyBtn = e.target.closest('[data-action="copy"]');
    if (copyBtn) {
      copyReleaseLink(copyBtn.getAttribute('data-id'), copyBtn);
      return;
    }

    const toggleEl = e.target.closest('[data-action="toggle"]');
    if (toggleEl) {
      const card = toggleEl.closest('.release-card');
      if (!card) return;
      const id = card.getAttribute('data-release-id');
      if (state.expandedIds.has(id)) {
        state.expandedIds.delete(id);
        card.classList.remove('is-expanded');
      } else {
        state.expandedIds.add(id);
        card.classList.add('is-expanded');
      }
      const expanded = card.classList.contains('is-expanded');
      const tBtn = card.querySelector('.release-toggle');
      if (tBtn) tBtn.setAttribute('aria-expanded', expanded ? 'true' : 'false');
    }
  });

  els.filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      state.filterType = btn.getAttribute('data-filter') || 'all';
      state.visibleLimit = INITIAL_LIMIT;
      updateFilterButtons();
      render();
    });
  });

  if (els.searchInput) {
    let searchTimer = null;
    els.searchInput.addEventListener('input', function () {
      window.clearTimeout(searchTimer);
      searchTimer = window.setTimeout(function () {
        state.searchQuery = els.searchInput.value;
        state.visibleLimit = INITIAL_LIMIT;
        render();
      }, 120);
    });
  }

  if (els.searchClear) {
    els.searchClear.addEventListener('click', function () {
      state.searchQuery = '';
      els.searchInput.value = '';
      els.searchInput.focus();
      render();
    });
  }

  if (els.versionJump) {
    els.versionJump.addEventListener('change', function () {
      if (els.versionJump.value) {
        jumpToRelease(els.versionJump.value);
      }
    });
  }

  if (els.expandAllBtn) {
    els.expandAllBtn.addEventListener('click', function () {
      const visible = state.filtered.slice(0, state.visibleLimit);
      visible.forEach(function (r) {
        state.expandedIds.add(r.id);
      });
      render();
    });
  }

  if (els.collapseAllBtn) {
    els.collapseAllBtn.addEventListener('click', function () {
      state.expandedIds.clear();
      if (state.searchQuery) {
        state.searchQuery = '';
        els.searchInput.value = '';
      }
      render();
    });
  }

  if (els.loadMoreBtn) {
    els.loadMoreBtn.addEventListener('click', function () {
      state.visibleLimit += LOAD_MORE_STEP;
      render();
    });
  }

  if (els.showAllBtn) {
    els.showAllBtn.addEventListener('click', function () {
      state.visibleLimit = state.filtered.length;
      render();
    });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === '/' && document.activeElement !== els.searchInput) {
      const tag = (document.activeElement && document.activeElement.tagName || '').toLowerCase();
      if (tag !== 'input' && tag !== 'textarea' && tag !== 'select') {
        e.preventDefault();
        els.searchInput.focus();
      }
    }
  });

  window.addEventListener('hashchange', function () {
    const hashId = decodeURIComponent((window.location.hash || '').replace(/^#/, ''));
    if (hashId && hashId !== 'top' && hashId !== 'main-content') {
      jumpToRelease(hashId);
    }
  });

  /* Load Data */
  fetch('releases-data.json?v=20261224', { cache: 'no-store' })
    .then(function (res) {
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return res.json();
    })
    .then(function (data) {
      state.releases = (data.releases || []).map(function (rel) {
        rel._searchBlob = buildSearchBlob(rel);
        return rel;
      });
      state.latestId = state.releases[0] ? state.releases[0].id : null;

      // Expand newest entries by default for immediate reading
      state.releases.slice(0, AUTO_EXPAND_COUNT).forEach(function (rel) {
        state.expandedIds.add(rel.id);
      });

      const milestoneCount = state.releases.filter(function (r) {
        return r.type === 'major' || r.type === 'minor';
      }).length;
      const patchCount = state.releases.filter(function (r) {
        return r.type === 'patch';
      }).length;

      if (els.statLatest && data.latestVersion) els.statLatest.textContent = 'v' + data.latestVersion;
      if (els.statLatestDate) els.statLatestDate.textContent = formatDateLabel(data.latestDate);
      if (els.statTotal) els.statTotal.textContent = String(state.releases.length);
      if (els.statMilestones) els.statMilestones.textContent = String(milestoneCount);
      if (els.statPatches) els.statPatches.textContent = String(patchCount);
      if (els.pillAll) els.pillAll.textContent = String(state.releases.length);
      if (els.pillMilestone) els.pillMilestone.textContent = String(milestoneCount);
      if (els.pillPatch) els.pillPatch.textContent = String(patchCount);

      populateJumpSelect();
      render();

      // Handle initial deep-link hash (e.g. #v0.104.5 or #v0.5.1-b16)
      const initialHash = decodeURIComponent((window.location.hash || '').replace(/^#/, ''));
      if (initialHash && initialHash !== 'top' && initialHash !== 'main-content') {
        jumpToRelease(initialHash);
      }
    })
    .catch(function (err) {
      els.timeline.innerHTML =
        '<div class="empty-card">' +
          '<p>Unable to load the Chronicle of Releases right now (' + esc(err.message) + ').</p>' +
        '</div>';
      if (els.resultsSummary) {
        els.resultsSummary.textContent = 'Failed to load release archive.';
      }
    });
})();
