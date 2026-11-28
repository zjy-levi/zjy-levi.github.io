/**
 * Custom scripts for publication filtering and sidebar pin
 */

// ── Background wave-mosaic grid ──────────────────────────────────────────────
// Fixed grid of tiles; each tile's opacity is driven by overlapping sine waves
// → looks like ocean surface viewed from above (gentle rise-and-fall ripple)
(function () {
  var canvas, ctx, t = 0;
  var TILE = 26, GAP = 1;
  var rafId = null;
  var cachedRgb = '10,10,10';
  var lastDraw = 0;
  var FRAME_MS = 1000 / 24; // ~24 fps — smooth enough, half the CPU of 60 fps

  function rgb() {
    var th = document.documentElement.getAttribute('data-theme') || 'white';
    if (th === 'dark')   return '220,210,175';
    if (th === 'yellow') return '120,85,20';
    if (th === 'blue')   return '38,88,155';
    return '10,10,10';
  }

  function frame(ts) {
    rafId = requestAnimationFrame(frame);
    if (ts - lastDraw < FRAME_MS) return; // skip frame — throttle to 24 fps
    lastDraw = ts;

    var w = canvas.width, h = canvas.height;
    var cols = Math.ceil(w / TILE) + 1;
    var rows = Math.ceil(h / TILE) + 1;
    var pre  = 'rgba(' + cachedRgb + ',';

    ctx.clearRect(0, 0, w, h);

    for (var r = 0; r < rows; r++) {
      for (var c = 0; c < cols; c++) {
        // Two crossing wave trains + a slow diagonal swell
        var wave = 0.6 * Math.sin(c * 0.21 + t * 0.36) * Math.sin(r * 0.17 + t * 0.28)
                 + 0.4 * Math.sin(c * 0.11 - r * 0.13 + t * 0.19);
        // Cubic bias: crests ~19%, troughs ~0.4% — visible 2:1 light:dark ratio
        var norm = (wave + 1) * 0.5;
        var v    = norm * norm * norm;
        var a    = Math.round((0.004 + v * 0.186) * 100) / 100; // 2dp — browser caches fillStyle
        if (a < 0.02) continue;    // skip near-invisible tiles for speed
        ctx.fillStyle = pre + a + ')';
        ctx.fillRect(c * TILE + GAP, r * TILE + GAP, TILE - GAP, TILE - GAP);
      }
    }

    t += 0.007; // slow, calm wave speed
  }

  var resizeTimer;
  function resize() {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () {
      var newW = window.innerWidth;
      var newH = window.innerHeight;
      // Skip height-only changes ≤ 90px — those are caused by the mobile
      // address bar appearing/disappearing, not a real layout change.
      // Resetting canvas.height in that case blanks the canvas for one frame,
      // producing the visible "shake" on iOS Safari.
      if (newW === canvas.width && Math.abs(newH - canvas.height) <= 90) return;
      canvas.width  = newW;
      canvas.height = newH;
    }, 120);
  }

  // Pause animation when tab is hidden to save CPU/battery
  function onVisibilityChange() {
    if (document.hidden) {
      if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
    } else {
      if (!rafId) rafId = requestAnimationFrame(frame);
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    canvas = document.createElement('canvas');
    canvas.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;' +
                           'z-index:0;pointer-events:none;will-change:transform;' +
                           '-webkit-backface-visibility:hidden;backface-visibility:hidden;';
    document.body.insertBefore(canvas, document.body.firstChild);
    ctx = canvas.getContext('2d');
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', onVisibilityChange);
    rafId = requestAnimationFrame(frame);
  });

  // Watch for data-theme changes with MutationObserver — avoids patching Element.prototype
  new MutationObserver(function () { cachedRgb = rgb(); })
    .observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
})();

// ── Theme Switcher ──────────────────────────────────────────────────────────
(function () {
  var THEMES = ['white', 'yellow', 'blue', 'dark'];
  var isZh = document.documentElement.lang === 'zh';
  var LABELS = isZh
    ? { white: '纯白', yellow: '暖黄', blue: '冷蓝', dark: '深色' }
    : { white: 'Pure White', yellow: 'Warm Yellow', blue: 'Cool Blue', dark: 'Dark' };

  function applyTheme(theme) {
    if (theme === 'white') {
      document.documentElement.removeAttribute('data-theme');
    } else {
      document.documentElement.setAttribute('data-theme', theme);
    }
    try { localStorage.setItem('site-theme', theme); } catch(e) {}
    document.querySelectorAll('.theme-dot').forEach(function (dot) {
      dot.classList.toggle('active', dot.dataset.theme === theme);
    });
  }

  // Apply the saved theme immediately (before DOMContentLoaded to avoid flash).
  // The one-time migration changes the former default white theme to dark.
  var saved = 'dark';
  try {
    var migrationKey = 'site-theme-dark-default-v1';
    var stored = localStorage.getItem('site-theme');
    var migrated = localStorage.getItem(migrationKey) === '1';
    if (stored === 'white' && migrated) saved = 'white';
    else if (stored === 'yellow' || stored === 'blue' || stored === 'dark') saved = stored;
    localStorage.setItem(migrationKey, '1');
  } catch(e) {}
  applyTheme(saved);

  document.addEventListener('DOMContentLoaded', function () {
    var switcher = document.createElement('div');
    switcher.id = 'theme-switcher';
    switcher.setAttribute('aria-label', isZh ? '选择配色主题' : 'Choose colour theme');
    THEMES.forEach(function (t) {
      var btn = document.createElement('button');
      btn.className = 'theme-dot';
      btn.dataset.theme = t;
      btn.title = LABELS[t];
      btn.setAttribute('aria-label', LABELS[t]);
      btn.addEventListener('click', function () { applyTheme(t); });
      switcher.appendChild(btn);
    });
    document.body.appendChild(switcher);
    // Re-apply to mark active dot after DOM is ready
    applyTheme(saved);
  });
})();

// Prepare Markdown images before the theme's DOM-ready lightbox setup.
// custom-scripts.js is loaded synchronously after the article markup.
(function () {
  var article = document.querySelector('.blog-body');
  if (!article) return;
  var label = document.documentElement.lang === 'zh' ? '放大图片' : 'Enlarge image';

  article.querySelectorAll('img').forEach(function (img) {
    var link = img.closest('a');
    if (link) {
      // Preserve images deliberately linked to a page rather than an image.
      if (!/\.(?:avif|gif|jpe?g|png|svg|webp)(?:[?#]|$)/i.test(link.href)) return;
    } else {
      var source = img.currentSrc || img.src;
      if (!source) return;
      var figure = img.closest('picture') || img;
      link = document.createElement('a');
      link.href = source;
      figure.parentNode.insertBefore(link, figure);
      link.appendChild(figure);
    }
    link.classList.add('image-popup', 'blog-image-link');
    if (!link.hasAttribute('aria-label')) {
      link.setAttribute('aria-label', label + (img.alt ? ': ' + img.alt : ''));
    }
  });
})();

// Keep the theme's popup options, with a gallery limited to this article.
if (window.jQuery) {
  window.jQuery(function () {
    var $ = window.jQuery;
    var images = $('.blog-body .blog-image-link');
    var themeOptions = images.first().data('magnificPopup');
    if (themeOptions) {
      var options = $.extend({}, themeOptions);
      delete options.items;
      delete options.mainEl;
      images.magnificPopup(options);
    }
    // Native article anchors respect scroll-margin and preserve reference hashes.
    $('.blog-body a[href*="#"]').off('click.smoothscroll');
  });
}

// Build article navigation from the headings of the current language version.
(function () {
  document.addEventListener('DOMContentLoaded', function () {
    var sidebar = document.querySelector('.blog-toc');
    var article = document.querySelector('.blog-body');
    if (!sidebar || !article) return;
    var headings = article.querySelectorAll('h2, h3, h4, h5, h6');
    if (!headings.length) return;

    var stack = [{ level: 0, list: sidebar.querySelector('.blog-toc__list') }];
    headings.forEach(function (heading, index) {
      if (!heading.id) {
        var id = 'blog-section-' + (index + 1);
        while (document.getElementById(id)) id += '-section';
        heading.id = id;
      }
      heading.setAttribute('tabindex', '-1');
      var level = Number(heading.tagName.slice(1));
      while (stack.length > 1 && stack[stack.length - 1].level >= level) stack.pop();
      var parent = stack[stack.length - 1];
      if (!parent.list) {
        parent.list = document.createElement('ul');
        parent.item.appendChild(parent.list);
      }
      var item = document.createElement('li');
      var link = document.createElement('a');
      link.href = '#' + encodeURIComponent(heading.id);
      link.target = '_self';
      link.textContent = heading.textContent.trim();
      item.appendChild(link);
      parent.list.appendChild(item);
      stack.push({ level: level, item: item });
    });

    var panel = sidebar.querySelector('details');
    var desktop = window.matchMedia('(min-width: 925px)');
    function setExpanded() { panel.open = desktop.matches; }
    setExpanded();
    desktop.addEventListener('change', setExpanded);
    sidebar.hidden = false;

    function markLocation() {
      sidebar.querySelectorAll('a').forEach(function (link) {
        if (link.hash === window.location.hash) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    }
    window.addEventListener('hashchange', markLocation);
    markLocation();
    // Keep native anchors, including Chinese IDs, browser history and scroll-margin.
    if (window.jQuery) window.jQuery('.blog-toc a').off('click.smoothscroll');
  });
})();

// Copy the current language's URL or exactly the BibTeX displayed below it.
(function () {
  document.addEventListener('DOMContentLoaded', function () {
    var buttons = document.querySelectorAll('.blog-share, .blog-copy-citation');
    var status = document.querySelector('.blog-share-status');
    if (!buttons.length || !status) return;

    function fallbackCopy(value, button) {
      var field = document.createElement('textarea');
      field.value = value;
      field.setAttribute('readonly', '');
      field.style.cssText = 'position:fixed;left:-9999px;top:0;font-size:16px;';
      document.body.appendChild(field);
      try {
        field.select();
        field.setSelectionRange(0, field.value.length);
        return document.execCommand('copy');
      } finally {
        field.remove();
        button.focus({ preventScroll: true });
      }
    }

    buttons.forEach(function (button) {
      button.addEventListener('click', async function () {
        var target = document.getElementById(button.dataset.copyTarget);
        var value = target ? target.textContent : new URL(button.dataset.shareUrl, window.location.href).href;
        var copied = false;
        status.textContent = '';
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(value);
            copied = true;
          }
        } catch (error) {
          // Fall back when the Clipboard API is unavailable or permission is denied.
        }
        if (!copied) {
          try { copied = fallbackCopy(value, button); } catch (error) { copied = false; }
        }
        status.textContent = copied ? button.dataset.copied : button.dataset.copyFailed;
      });
    });
  });
})();

// Giscus uses one discussion per translation group, with localized controls.
(function () {
  document.addEventListener('DOMContentLoaded', function () {
    var container = document.querySelector('.giscus');
    if (!container || !container.dataset.categoryId) return;

    function theme() {
      return document.documentElement.dataset.theme === 'dark' ? 'transparent_dark' : 'light';
    }
    function syncTheme() {
      var frame = container.querySelector('iframe.giscus-frame');
      if (frame && frame.contentWindow) {
        frame.contentWindow.postMessage({ giscus: { setConfig: { theme: theme() } } }, 'https://giscus.app');
      }
    }
    function showUnavailable() {
      container.hidden = true;
      document.querySelector('.blog-comments__notice').hidden = false;
    }
    window.addEventListener('message', function (event) {
      var frame = container.querySelector('iframe.giscus-frame');
      if (event.origin !== 'https://giscus.app' || !frame || event.source !== frame.contentWindow) return;
      var message = event.data && event.data.giscus;
      // A first comment creates the discussion; its initial absence is expected.
      if (message && message.error && !/discussion not found/i.test(message.error)) showUnavailable();
    });
    var script = document.createElement('script');
    script.src = 'https://giscus.app/client.js';
    script.async = true;
    script.crossOrigin = 'anonymous';
    script.addEventListener('error', showUnavailable);
    var config = {
      repo: container.dataset.repo,
      'repo-id': container.dataset.repoId,
      category: container.dataset.category,
      'category-id': container.dataset.categoryId,
      mapping: 'specific',
      term: container.dataset.term,
      strict: '1',
      'reactions-enabled': '1',
      'emit-metadata': '0',
      'input-position': 'top',
      theme: theme(),
      lang: container.dataset.lang,
      loading: 'lazy'
    };
    Object.keys(config).forEach(function (key) { script.setAttribute('data-' + key, config[key]); });
    container.appendChild(script);
    new MutationObserver(syncTheme).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    new MutationObserver(function () {
      var frame = container.querySelector('iframe.giscus-frame');
      if (frame && !frame.dataset.themeSync) {
        frame.dataset.themeSync = 'true';
        frame.addEventListener('load', syncTheme);
      }
    }).observe(container, { childList: true, subtree: true });
  });
})();

// Segmented control — move indicator to the active segment
function moveSegIndicator(control, activeBtn) {
  var indicator = control.querySelector('.seg-indicator');
  if (!indicator) return;
  indicator.style.left = activeBtn.offsetLeft + 'px';
  indicator.style.width = activeBtn.offsetWidth + 'px';
}

document.addEventListener('DOMContentLoaded', function() {
  // Detach sidebar from Stickyfill
  var sidebar = document.querySelector('.sidebar');
  if (sidebar) {
    sidebar.classList.remove('sticky');
    if (window.Stickyfill) Stickyfill.remove(sidebar);
  }

  // Init all seg-controls: position indicator over the active button
  requestAnimationFrame(function() {
    document.querySelectorAll('.seg-control').forEach(function(control) {
      var activeBtn = control.querySelector('.seg-btn.active');
      if (activeBtn) moveSegIndicator(control, activeBtn);
    });
  });

  // Publication filter
  var pubFilter = document.getElementById('pubFilter');
  var boxes = document.querySelectorAll('.paper-box[data-core]');
  if (pubFilter) {
    pubFilter.querySelectorAll('.seg-btn').forEach(function(btn) {
      btn.addEventListener('click', function() {
        pubFilter.querySelectorAll('.seg-btn').forEach(function(b) { b.classList.remove('active'); });
        btn.classList.add('active');
        moveSegIndicator(pubFilter, btn);
        var filter = btn.dataset.filter;
        boxes.forEach(function(box) {
          var isCore = box.dataset.core === 'true';
          box.style.display = (filter === 'all' || (filter === 'core' && isCore)) ? '' : 'none';
        });
      });
    });
  }

});

// Sidebar Pin — JS-based because CSS position:sticky is unreliable with the
// Susy float-based grid layout used by this theme.
(function () {
  var BREAKPOINT = 925;

  function pin() {
    if (window.innerWidth < BREAKPOINT) return;
    var sidebar = document.querySelector('.sidebar');
    if (!sidebar || sidebar.hidden || sidebar.classList.contains('sidebar--pinned')) return;

    var masthead = document.querySelector('.masthead');
    var top = masthead ? Math.round(masthead.getBoundingClientRect().bottom) : 0;
    var rect = sidebar.getBoundingClientRect();

    // Spacer keeps the layout width occupied
    var spacer = document.createElement('div');
    spacer.className = 'sidebar-spacer';
    spacer.style.width = Math.round(rect.width) + 'px';
    spacer.style.flexShrink = '0';
    sidebar.parentNode.insertBefore(spacer, sidebar);

    sidebar.style.top = top + 'px';
    sidebar.style.left = Math.round(rect.left) + 'px';
    sidebar.style.width = Math.round(rect.width) + 'px';
    sidebar.classList.add('sidebar--pinned');
  }

  function unpin() {
    var sidebar = document.querySelector('.sidebar');
    var spacer = document.querySelector('.sidebar-spacer');
    if (sidebar) {
      sidebar.classList.remove('sidebar--pinned');
      sidebar.style.top = sidebar.style.left = sidebar.style.width = '';
    }
    if (spacer && spacer.parentNode) spacer.parentNode.removeChild(spacer);
  }

  document.addEventListener('DOMContentLoaded', function () {
    requestAnimationFrame(pin);
  });

  var resizeTimer;
  window.addEventListener('resize', function () {
    clearTimeout(resizeTimer);
    unpin();
    resizeTimer = setTimeout(function () { requestAnimationFrame(pin); }, 150);
  });
})();

// Create the video player only after a visitor clicks a talk's cover.
(function () {
  document.addEventListener('DOMContentLoaded', function () {
    var triggers = document.querySelectorAll('.talk-video-trigger[data-video-src]');
    if (!triggers.length) return;

    var dialog;
    var title;
    var closeButton;
    var player;
    var video;
    var activeTrigger;
    var previousOverflow;

    function createDialog() {
      dialog = document.createElement('dialog');
      dialog.className = 'talk-video-dialog';
      dialog.setAttribute('aria-labelledby', 'talk-video-title');

      var header = document.createElement('div');
      header.className = 'talk-video-dialog__header';
      title = document.createElement('h2');
      title.id = 'talk-video-title';
      title.className = 'talk-video-dialog__title';
      closeButton = document.createElement('button');
      closeButton.type = 'button';
      closeButton.className = 'talk-video-dialog__close';
      closeButton.setAttribute('aria-label', document.documentElement.lang === 'zh' ? '关闭视频' : 'Close video');
      closeButton.textContent = '\u00d7';
      header.appendChild(title);
      header.appendChild(closeButton);
      player = document.createElement('div');
      dialog.appendChild(header);
      dialog.appendChild(player);
      document.body.appendChild(dialog);

      closeButton.addEventListener('click', function () { dialog.close(); });
      dialog.addEventListener('click', function (event) {
        if (event.target === dialog) dialog.close();
      });
      dialog.addEventListener('close', function () {
        if (video) {
          video.pause();
          video.removeAttribute('src');
          video.load();
          player.removeChild(video);
          video = null;
        }
        document.documentElement.style.overflow = previousOverflow;
        if (activeTrigger) activeTrigger.focus({ preventScroll: true });
        activeTrigger = null;
      });
    }

    triggers.forEach(function (trigger) {
      trigger.addEventListener('click', function () {
        if (!dialog) createDialog();
        if (dialog.open) return;

        activeTrigger = trigger;
        title.textContent = trigger.dataset.videoTitle;
        video = document.createElement('video');
        video.controls = true;
        video.playsInline = true;
        video.preload = 'none';
        video.poster = trigger.dataset.videoPoster;
        video.setAttribute('aria-label', trigger.dataset.videoTitle);
        video.src = trigger.dataset.videoSrc;
        player.appendChild(video);

        previousOverflow = document.documentElement.style.overflow;
        document.documentElement.style.overflow = 'hidden';
        dialog.showModal();
        closeButton.focus();
        var playback = video.play();
        if (playback) playback.catch(function () {
          // Keep native controls available if automatic playback is blocked.
        });
      });
    });
  });
})();
