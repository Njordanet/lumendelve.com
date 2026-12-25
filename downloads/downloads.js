(function () {
  'use strict';

  const SESSION_KEY = 'lumendelve_founder_unlocked';
  const MANIFEST_URL = 'https://api.lumendelve.com/releases/macos/manifest.json';
  const DMG_URL = 'https://downloads.lumendelve.com/macos/installer/Lumendelve-Installer-latest.dmg';

  const FALLBACK_MANIFEST = {
    launcherVersion: '1.1.0',
    clientVersion: '0.104.5',
    sizeLabel: '2.5 MB',
    minMacOS: '14.0+',
  };

  // Self-contained mobile nav drawer (decoupled from root site JS)
  const navToggle = document.getElementById('nav-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  if (navToggle && mobileDrawer) {
    const setDrawerOpen = function (open) {
      mobileDrawer.classList.toggle('is-open', open);
      mobileDrawer.setAttribute('aria-hidden', open ? 'false' : 'true');
      navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.body.style.overflow = open ? 'hidden' : '';
    };
    navToggle.addEventListener('click', function () {
      setDrawerOpen(!mobileDrawer.classList.contains('is-open'));
    });
    mobileDrawer.querySelectorAll('[data-drawer-close]').forEach(function (el) {
      el.addEventListener('click', function () {
        setDrawerOpen(false);
      });
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && mobileDrawer.classList.contains('is-open')) {
        setDrawerOpen(false);
      }
    });
  }

  const stage = document.getElementById('download-stage');
  const gateCard = stage ? stage.querySelector('.gate-card') : null;
  const gateForm = document.getElementById('founder-gate-form');
  const codeInput = document.getElementById('founder-code-input');
  const gateError = document.getElementById('founder-gate-error');

  if (!stage || !gateCard || !gateForm || !codeInput || !gateError) return;

  function isSessionUnlocked() {
    try {
      return window.sessionStorage.getItem(SESSION_KEY) === '1';
    } catch (_err) {
      return false;
    }
  }

  function setSessionUnlocked(unlocked) {
    try {
      if (unlocked) {
        window.sessionStorage.setItem(SESSION_KEY, '1');
      } else {
        window.sessionStorage.removeItem(SESSION_KEY);
      }
    } catch (_err) {
      // Ignore storage errors in restricted contexts
    }
  }

  function showGateError(message) {
    gateError.textContent = message;
    gateError.hidden = false;
    codeInput.classList.add('has-error');
    codeInput.setAttribute('aria-invalid', 'true');
    codeInput.focus();
  }

  function clearGateError() {
    gateError.textContent = '';
    gateError.hidden = true;
    codeInput.classList.remove('has-error');
    codeInput.removeAttribute('aria-invalid');
  }

  function formatFileSize(bytes) {
    if (typeof bytes !== 'number' || !Number.isFinite(bytes) || bytes <= 0) {
      return FALLBACK_MANIFEST.sizeLabel;
    }
    if (bytes >= 1000 * 1000 * 1000) {
      return (bytes / (1000 * 1000 * 1000)).toFixed(2) + ' GB';
    }
    if (bytes >= 1000 * 1000) {
      return (bytes / (1000 * 1000)).toFixed(1) + ' MB';
    }
    return Math.max(1, Math.round(bytes / 1000)) + ' KB';
  }

  function normalizeMinMacOS(raw) {
    if (typeof raw !== 'string' || !raw.trim()) {
      return FALLBACK_MANIFEST.minMacOS;
    }
    const clean = raw.trim();
    return clean.endsWith('+') ? clean : clean + '+';
  }

  async function loadReleaseMetadata() {
    const controller = typeof AbortController === 'function' ? new AbortController() : null;
    const timeoutId = controller
      ? window.setTimeout(function () {
          controller.abort();
        }, 4500)
      : null;

    try {
      const response = await window.fetch(MANIFEST_URL, {
        cache: 'no-store',
        signal: controller ? controller.signal : undefined,
      });

      if (!response.ok) {
        return Object.assign({}, FALLBACK_MANIFEST);
      }

      const data = await response.json();
      const launcher = data && typeof data.launcher === 'object' ? data.launcher : {};
      const client = data && typeof data.client === 'object' ? data.client : {};

      return {
        launcherVersion:
          typeof launcher.version === 'string' && launcher.version.trim()
            ? launcher.version.trim()
            : FALLBACK_MANIFEST.launcherVersion,
        clientVersion:
          (typeof client.version === 'string' && client.version.trim()) ||
          (typeof data.latestVersion === 'string' && data.latestVersion.trim()) ||
          FALLBACK_MANIFEST.clientVersion,
        sizeLabel: formatFileSize(launcher.sizeBytes),
        minMacOS: normalizeMinMacOS(launcher.minMacOS),
      };
    } catch (_err) {
      return Object.assign({}, FALLBACK_MANIFEST);
    } finally {
      if (timeoutId !== null) {
        window.clearTimeout(timeoutId);
      }
    }
  }

  function createSvgIcon(paths) {
    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('width', '18');
    svg.setAttribute('height', '18');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '2.2');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
    svg.setAttribute('aria-hidden', 'true');

    paths.forEach(function (d) {
      const path = document.createElementNS(svgNS, 'path');
      path.setAttribute('d', d);
      svg.appendChild(path);
    });
    return svg;
  }

  function createStatBox(labelText, initialValue) {
    const box = document.createElement('div');
    box.className = 'manifest-stat';

    const label = document.createElement('span');
    label.className = 'manifest-stat-label';
    label.textContent = labelText;

    const value = document.createElement('strong');
    value.className = 'manifest-stat-value';
    value.textContent = initialValue;

    box.appendChild(label);
    box.appendChild(value);
    return { box: box, valueEl: value };
  }

  function createInstallStep(stepNumber, titleText, buildBody) {
    const item = document.createElement('li');
    item.className = 'install-step';

    const badge = document.createElement('span');
    badge.className = 'install-step-num';
    badge.textContent = String(stepNumber);

    const title = document.createElement('strong');
    title.textContent = titleText;

    const body = document.createElement('p');
    buildBody(body);

    item.appendChild(badge);
    item.appendChild(title);
    item.appendChild(body);
    return item;
  }

  function showGate() {
    clearGateError();
    codeInput.value = '';
    stage.replaceChildren(gateCard);
    codeInput.focus();
  }

  function renderUnlockedPanel() {
    const card = document.createElement('section');
    card.className = 'surface-card download-card';
    card.setAttribute('aria-labelledby', 'download-card-heading');

    // Top verified badge
    const badge = document.createElement('span');
    badge.className = 'unlocked-banner';
    badge.appendChild(createSvgIcon(['M20 6 9 17l-5-5']));
    const badgeText = document.createElement('span');
    badgeText.textContent = "Founder's Access Unlocked";
    badge.appendChild(badgeText);

    // Heading & summary
    const heading = document.createElement('h2');
    heading.id = 'download-card-heading';
    heading.textContent = 'Lumendelve Launcher for macOS';

    const sub = document.createElement('p');
    sub.className = 'download-card-sub';
    sub.textContent =
      'Download the Universal macOS installer to automatically keep your Lumendelve game client up to date.';

    // Primary DMG download CTA (only injected dynamically once unlocked)
    const ctaWrap = document.createElement('div');
    ctaWrap.className = 'download-cta-wrap';

    const downloadBtn = document.createElement('a');
    downloadBtn.className = 'btn btn-primary download-primary-btn';
    downloadBtn.href = DMG_URL;
    downloadBtn.setAttribute('download', '');
    downloadBtn.appendChild(createSvgIcon(['M12 3v12', 'm7 10 5 5 5-5', 'M5 21h14']));
    const btnLabel = document.createElement('span');
    btnLabel.textContent = 'Download Lumendelve Installer (.dmg)';
    downloadBtn.appendChild(btnLabel);
    ctaWrap.appendChild(downloadBtn);

    // Release Metadata Grid
    const metaGrid = document.createElement('div');
    metaGrid.className = 'manifest-grid';

    const launcherStat = createStatBox('Launcher Version', FALLBACK_MANIFEST.launcherVersion);
    const clientStat = createStatBox('Game Client', FALLBACK_MANIFEST.clientVersion);
    const sizeStat = createStatBox('Installer Size', FALLBACK_MANIFEST.sizeLabel);
    const osStat = createStatBox('Minimum macOS', FALLBACK_MANIFEST.minMacOS);

    metaGrid.appendChild(launcherStat.box);
    metaGrid.appendChild(clientStat.box);
    metaGrid.appendChild(sizeStat.box);
    metaGrid.appendChild(osStat.box);

    // System Requirements Bar
    const sysReq = document.createElement('div');
    sysReq.className = 'sysreq-box';

    const reqOs = document.createElement('span');
    const reqOsStrong = document.createElement('strong');
    reqOsStrong.textContent = 'macOS 14.0+ Sonoma';
    reqOs.appendChild(document.createTextNode('Requires '));
    reqOs.appendChild(reqOsStrong);

    const reqArch = document.createElement('span');
    reqArch.textContent = 'Universal Binary — Apple Silicon & Intel';

    sysReq.appendChild(reqOs);
    sysReq.appendChild(reqArch);

    // 3-Step Install Instructions
    const stepsWrap = document.createElement('div');
    stepsWrap.className = 'install-steps';

    const stepsHeading = document.createElement('h3');
    stepsHeading.textContent = 'Quick Installation';

    const stepsList = document.createElement('ol');
    stepsList.className = 'install-list';

    stepsList.appendChild(
      createInstallStep(1, 'Open DMG', function (p) {
        p.appendChild(document.createTextNode('Double-click the downloaded '));
        const code = document.createElement('code');
        code.textContent = 'Lumendelve-Installer-latest.dmg';
        p.appendChild(code);
        p.appendChild(document.createTextNode(' file to mount the installer volume.'));
      })
    );

    stepsList.appendChild(
      createInstallStep(2, 'Move to Applications', function (p) {
        p.appendChild(document.createTextNode('Drag '));
        const code = document.createElement('code');
        code.textContent = 'Lumendelve.app';
        p.appendChild(code);
        p.appendChild(document.createTextNode(' directly into your Applications folder.'));
      })
    );

    stepsList.appendChild(
      createInstallStep(3, 'Launch & Sign In', function (p) {
        p.textContent =
          'Open Lumendelve from Applications, let the launcher fetch the latest realm files, and sign in to begin your delve.';
      })
    );

    stepsWrap.appendChild(stepsHeading);
    stepsWrap.appendChild(stepsList);

    // Bottom utility strip
    const footerActions = document.createElement('div');
    footerActions.className = 'download-footer-actions';

    const fileNote = document.createElement('span');
    fileNote.textContent = 'Signed & notarized for macOS';

    const lockBtn = document.createElement('button');
    lockBtn.type = 'button';
    lockBtn.className = 'link-btn';
    lockBtn.textContent = 'Lock Founder Access';
    lockBtn.addEventListener('click', function () {
      setSessionUnlocked(false);
      showGate();
    });

    footerActions.appendChild(fileNote);
    footerActions.appendChild(lockBtn);

    card.appendChild(badge);
    card.appendChild(heading);
    card.appendChild(sub);
    card.appendChild(ctaWrap);
    card.appendChild(metaGrid);
    card.appendChild(sysReq);
    card.appendChild(stepsWrap);
    card.appendChild(footerActions);

    stage.replaceChildren(card);

    loadReleaseMetadata().then(function (meta) {
      launcherStat.valueEl.textContent = meta.launcherVersion;
      clientStat.valueEl.textContent = meta.clientVersion;
      sizeStat.valueEl.textContent = meta.sizeLabel;
      osStat.valueEl.textContent = meta.minMacOS;
    });
  }

  codeInput.addEventListener('input', function () {
    if (!gateError.hidden) {
      clearGateError();
    }
  });

  gateForm.addEventListener('submit', function (event) {
    event.preventDefault();
    const entered = codeInput.value.trim().toLowerCase();

    if (entered === 'founder') {
      clearGateError();
      setSessionUnlocked(true);
      renderUnlockedPanel();
    } else {
      showGateError('Invalid access code. Please verify your Founder Access code and try again.');
    }
  });

  if (isSessionUnlocked()) {
    renderUnlockedPanel();
  }
})();
