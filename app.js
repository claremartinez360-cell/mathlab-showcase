/* Clare's Math Lab — app.js (v003)
 * No network calls at load. No storage (no localStorage, no cookies). No innerHTML. No eval.
 * A YouTube iframe is created only after an explicit click, and only for IDs on the allowlist.
 * Display settings change classes and attributes for this visit only; nothing is saved.
 */
(function () {
  'use strict';

  // ---- Video allowlist ----
  // Fixed allowlist: the only video IDs this page will ever embed.
  var VIDEO_ALLOWLIST = {
    'Tw32JnB8JUM': 'Function notation',
    'g0BIjAXnfI4': 'Rearrange and use a function',
    'mHV_QQoGBeg': 'Graphing',
    'CftKl6ztf6Y': 'Domain',
    'MeBUX8wJakc': 'Range',
    'Clv-pfXcXjg': 'Linear functions'
  };
  var EMBED_BASE = 'https://www.youtube-nocookie.com/embed/';
  var ID_PATTERN = /^[A-Za-z0-9_-]{11}$/;

  function isAllowedId(id) {
    return typeof id === 'string' &&
      ID_PATTERN.test(id) &&
      Object.prototype.hasOwnProperty.call(VIDEO_ALLOWLIST, id);
  }

  function buildEmbed(id) {
    var iframe = document.createElement('iframe');
    // No autoplay parameter. Privacy-enhanced domain only.
    iframe.setAttribute('src', EMBED_BASE + id + '?rel=0');
    iframe.setAttribute('title', 'Video: ' + VIDEO_ALLOWLIST[id] + ' (YouTube, privacy-enhanced embed)');
    iframe.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
    iframe.setAttribute('allow', 'fullscreen; picture-in-picture');
    return iframe;
  }

  function setupVideoSlot(slot) {
    var id = slot.getAttribute('data-video-id');
    var host = slot.querySelector('.video-host');
    var loadBtn = slot.querySelector('.load-video');
    var unloadBtn = slot.querySelector('.unload-video');
    var status = slot.querySelector('.video-status');
    if (!host || !loadBtn || !unloadBtn || !status) { return; }

    loadBtn.addEventListener('click', function () {
      // Check the allowlist before anything is created. An unknown ID causes no iframe and no request.
      if (!isAllowedId(id)) {
        status.textContent = 'This video is not on the approved list, so nothing was loaded.';
        return;
      }
      if (host.firstChild) { return; }
      host.appendChild(buildEmbed(id));
      loadBtn.hidden = true;
      unloadBtn.hidden = false;
      status.textContent = 'Video player loaded from YouTube’s privacy-enhanced domain. Captions are not verified.';
      unloadBtn.focus();
    });

    unloadBtn.addEventListener('click', function () {
      // Unload removes the player from this page. It does not undo any activity that already happened.
      host.textContent = '';
      unloadBtn.hidden = true;
      loadBtn.hidden = false;
      status.textContent = 'Video player removed from this page. This does not undo any requests or storage that may already have occurred.';
      loadBtn.focus();
    });
  }

  document.querySelectorAll('.video-slot').forEach(setupVideoSlot);

  // ---- Display settings: "Make this page work for you" ----
  var statusEl = document.getElementById('a11y-status');
  var root = document.documentElement;
  var sizeSelect = document.getElementById('text-size');
  var contrastBtn = document.getElementById('contrast-toggle');
  var contrastState = document.getElementById('contrast-state');
  var focusBtn = document.getElementById('focus-toggle');
  var focusState = document.getElementById('focus-state');
  var focusNote = document.getElementById('focus-note');
  var resetA11yBtn = document.getElementById('reset-a11y');
  var extraSlots = document.querySelectorAll('#videos .video-slot');

  var SIZES = ['100', '125', '150', '200'];

  function announce(message) {
    if (statusEl) { statusEl.textContent = message; }
  }

  function applySize(value) {
    if (SIZES.indexOf(value) === -1) { value = '100'; }
    SIZES.forEach(function (s) { root.classList.remove('size-' + s); });
    if (value !== '100') { root.classList.add('size-' + value); }
    if (sizeSelect) { sizeSelect.value = value; }
    return value;
  }

  function setContrast(on) {
    root.classList.toggle('contrast-high', on);
    if (contrastBtn) { contrastBtn.setAttribute('aria-pressed', String(on)); }
    if (contrastState) { contrastState.textContent = on ? 'On' : 'Off'; }
  }

  function setFocusMode(on) {
    // Collapses only the video controls of the optional extra videos. Mini-lessons and status stay visible.
    // Turning focus mode on stops any loaded extra player first. Turning it off reloads nothing; Reset makes no requests.
    extraSlots.forEach(function (slot) {
      var host = slot.querySelector('.video-host');
      var loadBtn = slot.querySelector('.load-video');
      var unloadBtn = slot.querySelector('.unload-video');
      var status = slot.querySelector('.video-status');
      if (on && host && host.firstChild) {
        // Stop playback first: remove the loaded player, then hide the controls.
        host.textContent = '';
        if (loadBtn) { loadBtn.hidden = false; }
        if (unloadBtn) { unloadBtn.hidden = true; }
        if (status) { status.textContent = 'Player stopped and removed because focus reading mode is on. Choose Load video to play it again.'; }
      }
      slot.hidden = on;
    });
    if (focusNote) { focusNote.hidden = !on; }
    if (focusBtn) { focusBtn.setAttribute('aria-pressed', String(on)); }
    if (focusState) { focusState.textContent = on ? 'On' : 'Off'; }
  }

  if (sizeSelect) {
    sizeSelect.addEventListener('change', function () {
      var value = applySize(sizeSelect.value);
      announce('Text size set to ' + value + '%.');
    });
  }

  if (contrastBtn) {
    contrastBtn.addEventListener('click', function () {
      var on = !root.classList.contains('contrast-high');
      setContrast(on);
      announce('High contrast ' + (on ? 'on.' : 'off.'));
    });
  }

  if (focusBtn) {
    focusBtn.addEventListener('click', function () {
      var on = focusBtn.getAttribute('aria-pressed') !== 'true';
      setFocusMode(on);
      announce('Focus reading mode ' + (on ? 'on. Optional extra video controls are collapsed, and any loaded extra player was stopped.' : 'off. Controls are shown again; no player is reloaded.'));
    });
  }

  if (resetA11yBtn) {
    resetA11yBtn.addEventListener('click', function () {
      applySize('100');
      setContrast(false);
      setFocusMode(false);
      announce('Display settings reset to defaults. Text size 100%, high contrast off, focus reading mode off.');
    });
  }

  // ---- Practice example: f(x) = 2x + 3, find f(4) = 11 ----
  var CORRECT_ANSWER = 11;
  var form = document.getElementById('practice-form');
  var input = document.getElementById('answer');
  var feedback = document.getElementById('feedback');
  var hintBtn = document.getElementById('hint-btn');
  var hintBox = document.getElementById('hint');
  var solutionBtn = document.getElementById('solution-btn');
  var solutionBox = document.getElementById('solution');
  var resetBtn = document.getElementById('reset-btn');

  if (form && input && feedback) {
    var WHOLE_NUMBER = /^-?\d+$/;

    var setFeedback = function (message, state) {
      feedback.textContent = message;
      feedback.className = 'feedback' + (state ? ' is-' + state : '');
    };

    form.addEventListener('submit', function (event) {
      event.preventDefault(); // Nothing is submitted or navigated.
      var raw = input.value.trim();

      if (!WHOLE_NUMBER.test(raw)) {
        input.setAttribute('aria-invalid', 'true');
        setFeedback('Please type a whole number, such as 7. Nothing was sent. Try again when you are ready.', 'invalid');
        input.focus();
        return;
      }

      if (parseInt(raw, 10) === CORRECT_ANSWER) {
        input.removeAttribute('aria-invalid');
        setFeedback('Correct. f(4) = 11.', 'correct');
      } else {
        input.setAttribute('aria-invalid', 'true');
        setFeedback('Not quite. Try again. Use the hint if you want a nudge.', 'incorrect');
        input.focus();
        input.select();
      }
    });

    var toggleReveal = function (button, box, showLabel, hideLabel) {
      var open = box.hidden;
      box.hidden = !open;
      button.setAttribute('aria-expanded', String(open));
      button.textContent = open ? hideLabel : showLabel;
    };

    if (hintBtn && hintBox) {
      hintBtn.addEventListener('click', function () {
        toggleReveal(hintBtn, hintBox, 'Show hint', 'Hide hint');
      });
    }

    if (solutionBtn && solutionBox) {
      solutionBtn.addEventListener('click', function () {
        toggleReveal(solutionBtn, solutionBox, 'Show worked solution', 'Hide worked solution');
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        input.value = '';
        input.removeAttribute('aria-invalid');
        setFeedback('', '');
        [hintBox, solutionBox].forEach(function (box) { if (box) { box.hidden = true; } });
        if (hintBtn) { hintBtn.setAttribute('aria-expanded', 'false'); hintBtn.textContent = 'Show hint'; }
        if (solutionBtn) { solutionBtn.setAttribute('aria-expanded', 'false'); solutionBtn.textContent = 'Show worked solution'; }
        input.focus();
      });
    }
  }
})();
