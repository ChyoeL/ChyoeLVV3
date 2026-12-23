/* ==========================================================================
   main.js: behavior of the page.
   Each feature is its own function; init() at the bottom starts them all.
   Settings live in js/config.js.
   ========================================================================== */
(function () {
  'use strict';

  const config = Object.assign(
    { characterUrl: '', timeZone: 'Asia/Jakarta', clockRefreshMs: 30000 },
    window.SITE_CONFIG
  );

  /* ---- helpers ---------------------------------------------------------- */
  const $  = (selector) => document.querySelector(selector);
  const $$ = (selector) => document.querySelectorAll(selector);

  /* ---- 1. Character image: optional custom link with automatic fallback -- */
  function initCharacter() {
    const img = $('#charImg');
    if (!img || !config.characterUrl) return;
    const builtIn = img.src;                      // the bundled image
    img.onerror = () => { img.onerror = null; img.src = builtIn; };
    img.src = config.characterUrl;
  }

  /* ---- 2. WhatsApp QR dialog -------------------------------------------- */
  function initQrDialog() {
    const button = $('#qrBtn');
    const dialog = $('#qrDlg');
    if (!button || !dialog) return;

    button.addEventListener('click', () => {
      $('#qrBig').innerHTML = button.innerHTML;   // show the same QR, bigger
      if (dialog.showModal) dialog.showModal();
    });
    $('#qrClose').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', (event) => {  // click on the backdrop closes it
      if (event.target === dialog) dialog.close();
    });
  }

  /* ---- 3. Light / dark theme -------------------------------------------- */
  function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    $('#modeLabel').textContent = theme === 'dark' ? 'Dark Mode' : 'Light Mode';
    $$('.tb').forEach((button) => button.classList.toggle('on', button.dataset.t === theme));
  }

  function initTheme() {
    $$('.tb').forEach((button) => {
      button.addEventListener('click', () => setTheme(button.dataset.t));
    });
    setTheme('light');                             // always start in light mode
  }

  /* ---- 4. Project list: ✓ / ✕ boxes and search filter ------------------- */
  function initProjectList() {
    // Each row can be "done" (✓), "cancelled" (✕) or neither. Clicking again clears it.
    $$('.rw').forEach((row) => {
      const doneBox = row.querySelector('.ok');
      const cancelBox = row.querySelector('.no2');

      function setState(state) {                   // state: 'done' | 'cx' | ''
        row.classList.toggle('done', state === 'done');
        row.classList.toggle('cx', state === 'cx');
        doneBox.setAttribute('aria-pressed', state === 'done');
        cancelBox.setAttribute('aria-pressed', state === 'cx');
      }

      doneBox.addEventListener('click', () => setState(row.classList.contains('done') ? '' : 'done'));
      cancelBox.addEventListener('click', () => setState(row.classList.contains('cx') ? '' : 'cx'));
    });

    // The search box in the header filters the rows by name.
    $('#q').addEventListener('input', (event) => {
      const query = event.target.value.trim().toLowerCase();
      let visible = 0;
      $$('.rw').forEach((row) => {
        const matches = row.querySelector('.td').textContent.toLowerCase().indexOf(query) > -1;
        row.hidden = !matches;
        if (matches) visible++;
      });
      $('#none').hidden = visible > 0;
    });
  }

  /* ---- 5. Clock, Day progress and Day/Date lines ------------------------ */
  function updateClock() {
    const now = new Date();
    const tz = config.timeZone;

    const time = new Intl.DateTimeFormat('en-GB', {
      timeZone: tz, hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
    }).format(now);
    const [hours, minutes] = time.split(':').map(Number);

    $('#time').textContent = time;
    $('#fill').style.width = ((hours * 60 + minutes) / 1440 * 100).toFixed(1) + '%';
    $('#day').textContent = new Intl.DateTimeFormat('en-US', { timeZone: tz, weekday: 'long' }).format(now);
    $('#date').textContent = new Intl.DateTimeFormat('en-US', {
      timeZone: tz, month: 'short', day: 'numeric', year: 'numeric',
    }).format(now);
  }

  function initClock() {
    updateClock();
    setInterval(updateClock, config.clockRefreshMs);
  }

  /* ---- 6. Side navigation: highlight the clicked in-page link ----------- */
  function initNav() {
    $$('.side a').forEach((link) => {
      link.addEventListener('click', () => {
        if (link.getAttribute('href').charAt(0) !== '#') return;   // external link: leave as is
        $$('.side a').forEach((other) => other.classList.remove('on'));
        link.classList.add('on');
      });
    });
  }

  /* ---- start ------------------------------------------------------------ */
  function init() {
    initCharacter();
    initQrDialog();
    initTheme();
    initProjectList();
    initClock();
    initNav();
  }

  init();
})();
