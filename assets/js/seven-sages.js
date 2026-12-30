/* TechVestVentures: Flying eagle banner, promo modal, and Seven Sages / AI Transformation Guide views */
(function(){
  var ROUTES = {
    '': 'view-start',
    'start': 'view-start',
    'sages-round-table': 'view-sages-round-table',
    'sage-1-scorekeeper': 'view-sage-1-scorekeeper',
    'sage-2-sentinel': 'view-sage-2-sentinel',
    'sage-3-chronicler': 'view-sage-3-chronicler',
    'sage-4-pathfinder': 'view-sage-4-pathfinder',
    'sage-5-challenger': 'view-sage-5-challenger',
    'sage-6-steward': 'view-sage-6-steward',
    'sage-7-thriver': 'view-sage-7-thriver',
    'sages-monthly-updates': 'view-sages-monthly-updates',
    'sages-subscribers': 'view-sages-subscribers',
    'sages-merch': 'view-sages-merch',
    'sages-products': 'view-sages-products'
  };
  var LEGACY = {
    'thrival-guide': 'sages-round-table',
    'thrival-sages': 'sages-round-table',
    'thrival-highlights': 'sages-monthly-updates',
    'thrival-subscribe': 'sages-subscribers'
  };
  var NAV_KEY = {
    'sages-round-table': 'round-table',
    'sage-1-scorekeeper': 'round-table',
    'sage-2-sentinel': 'round-table',
    'sage-3-chronicler': 'round-table',
    'sage-4-pathfinder': 'round-table',
    'sage-5-challenger': 'round-table',
    'sage-6-steward': 'round-table',
    'sage-7-thriver': 'round-table',
    'sages-monthly-updates': 'monthly-updates',
    'sages-subscribers': 'subscribers',
    'sages-merch': 'merch',
    'sages-products': 'products'
  };
  var TITLES = {
    'start': 'TechVestVentures | Augmentive Acceleration',
    'sages-round-table': 'The Seven Sages Round Table | TVV Seven Sages',
    'sage-1-scorekeeper': 'The Scorekeeper | TVV Seven Sages',
    'sage-2-sentinel': 'The Sentinel | TVV Seven Sages',
    'sage-3-chronicler': 'The Chronicler | TVV Seven Sages',
    'sage-4-pathfinder': 'The Pathfinder | TVV Seven Sages',
    'sage-5-challenger': 'The Challenger | TVV Seven Sages',
    'sage-6-steward': 'The Steward | TVV Seven Sages',
    'sage-7-thriver': 'The Thriver · Advisor | TVV Seven Sages',
    'sages-monthly-updates': 'Monthly Updates | TVV Seven Sages',
    'sages-subscribers': 'Subscribers | TVV Seven Sages',
    'sages-merch': 'Merch | TVV Seven Sages',
    'sages-products': 'TVV Products | TVV Seven Sages'
  };

  var PROMOS = {
    'service': { src: 'assets/seven-sages/service-promo-9x16.mp4', title: 'TVV AI Transformation Guide · Service Promo' },
    '7pager':  { src: 'assets/seven-sages/seven-pager-promo-9x16.mp4', title: 'TVV AI Transformation Guide · 7-Pager Promo' }
  };

  var currentRoute = 'start';
  var promoRedirectOnEnd = true;
  var wideV = document.querySelector('.ef-wide');
  var tallV = document.querySelector('.ef-tall');
  var mq = window.matchMedia('(max-width: 820px)');
  var overlay = document.getElementById('promo-overlay');
  var promoVideo = document.getElementById('promo-video');
  var promoTitle = document.getElementById('promo-title');
  var promoFoot = document.getElementById('promo-foot');
  var skipBtn = document.getElementById('promo-skip');
  var unmuteBtn = document.getElementById('promo-unmute');
  var ssHeader = document.getElementById('ss-header');
  var ssFooter = document.getElementById('ss-footer');

  function ensureVideoSrc(v){
    if (!v) return;
    var s = v.querySelector('source[data-src]');
    if (s && !s.getAttribute('src')){
      s.setAttribute('src', s.getAttribute('data-src'));
      v.load();
    }
  }

  function syncBannerVideos(){
    if (!wideV || !tallV) return;
    var onStart = (currentRoute === 'start');
    var modalOpen = overlay && !overlay.hidden;
    if (!onStart || modalOpen){ wideV.pause(); tallV.pause(); return; }
    var act = mq.matches ? tallV : wideV;
    var inact = mq.matches ? wideV : tallV;
    inact.pause();
    ensureVideoSrc(act);
    act.muted = true;
    var p = act.play();
    if (p && p.catch) p.catch(function(){});
  }
  if (mq.addEventListener) mq.addEventListener('change', syncBannerVideos);
  else if (mq.addListener) mq.addListener(syncBannerVideos);
  document.addEventListener('visibilitychange', function(){ if (!document.hidden) syncBannerVideos(); });

  function showRoute(key, pushHash){
    if (LEGACY[key]) key = LEGACY[key];
    if (!ROUTES[key]) key = 'start';
    var viewId = ROUTES[key];
    currentRoute = (viewId === 'view-start') ? 'start' : key;
    var isSS = (currentRoute !== 'start');

    document.body.classList.toggle('ss-mode', isSS);
    if (ssHeader) ssHeader.hidden = !isSS;
    if (ssFooter) ssFooter.hidden = !isSS;

    document.querySelectorAll('.tvv-view').forEach(function(v){
      var active = (v.id === viewId);
      v.hidden = !active;
      v.classList.toggle('is-active', active);
    });

    if (currentRoute !== 'sages-monthly-updates'){
      document.querySelectorAll('#view-sages-monthly-updates video').forEach(function(v){ try{ v.pause(); }catch(e){} });
    }

    var navKey = NAV_KEY[currentRoute] || '';
    document.querySelectorAll('.ss-nav a[data-nav]').forEach(function(a){
      if (a.getAttribute('data-nav') === navKey) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });

    document.title = TITLES[currentRoute] || 'TechVestVentures | Augmentive Acceleration';
    if (pushHash){
      var targetHash = (currentRoute === 'start') ? '#start' : '#' + currentRoute;
      if (location.hash !== targetHash){
        try{ history.pushState(null, '', targetHash); }catch(e){ location.hash = targetHash; }
      }
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
    syncBannerVideos();
  }

  function routeFromHash(){
    var h = (location.hash || '').replace(/^#/, '');
    if (h === 'promo'){ showRoute('start', false); openPromo('service', true); return; }
    if (LEGACY[h]){
      showRoute(LEGACY[h], true);
      return;
    }
    showRoute(ROUTES[h] ? h : 'start', false);
  }

  document.addEventListener('click', function(e){
    var eagle = e.target.closest('#eagle-promo-trigger');
    if (eagle){ e.preventDefault(); openPromo('service', true); return; }
    var promoBtn = e.target.closest('[data-open-promo]');
    if (promoBtn){
      e.preventDefault();
      var which = promoBtn.getAttribute('data-open-promo') || 'service';
      openPromo(which, currentRoute === 'start');
      return;
    }
    var a = e.target.closest('a[data-route]');
    if (a){
      e.preventDefault();
      showRoute(a.getAttribute('data-route'), true);
      return;
    }
    var homeA = e.target.closest('.mh-name a, .mh-logo, .tabs a[aria-current="page"]');
    if (homeA && currentRoute !== 'start'){
      e.preventDefault();
      showRoute('start', true);
    }
  });

  function openPromo(which, redirectAfter){
    if (!overlay || !promoVideo) return;
    var cfg = PROMOS[which] || PROMOS.service;
    promoRedirectOnEnd = !!redirectAfter;
    if (promoTitle) promoTitle.textContent = cfg.title;
    if (skipBtn) skipBtn.hidden = !promoRedirectOnEnd;
    if (promoFoot) promoFoot.textContent = promoRedirectOnEnd
      ? 'When this video ends, you will be taken to the Seven Sages Round Table. Press Escape to close.'
      : 'Press Escape or click × to close.';

    var srcEl = promoVideo.querySelector('source');
    if (srcEl && srcEl.getAttribute('src') !== cfg.src){
      srcEl.setAttribute('src', cfg.src);
      promoVideo.load();
    }

    overlay.hidden = false;
    document.body.style.overflow = 'hidden';
    if (unmuteBtn) unmuteBtn.hidden = true;
    syncBannerVideos();
    promoVideo.currentTime = 0;
    promoVideo.muted = false;
    promoVideo.volume = 1;
    var p = promoVideo.play();
    if (p && p.catch){
      p.catch(function(){
        promoVideo.muted = true;
        if (unmuteBtn) unmuteBtn.hidden = false;
        var p2 = promoVideo.play();
        if (p2 && p2.catch) p2.catch(function(){});
      });
    }
  }

  function closePromo(goRoundTable){
    if (!overlay || !promoVideo) return;
    promoVideo.pause();
    overlay.hidden = true;
    document.body.style.overflow = '';
    if (unmuteBtn) unmuteBtn.hidden = true;
    if (goRoundTable) showRoute('sages-round-table', true);
    else syncBannerVideos();
  }

  document.querySelectorAll('[data-close-promo], #promo-close').forEach(function(el){
    el.addEventListener('click', function(){ closePromo(false); });
  });
  if (skipBtn) skipBtn.addEventListener('click', function(){ closePromo(true); });
  if (promoVideo){
    promoVideo.addEventListener('ended', function(){ closePromo(promoRedirectOnEnd); });
  }
  if (unmuteBtn){
    unmuteBtn.addEventListener('click', function(){
      promoVideo.muted = false;
      promoVideo.volume = 1;
      unmuteBtn.hidden = true;
      promoVideo.play().catch(function(){});
    });
  }
  document.addEventListener('keydown', function(e){
    if (e.key === 'Escape' && overlay && !overlay.hidden) closePromo(false);
  });

  var form = document.getElementById('ss-subscribe-form');
  var result = document.getElementById('ss-form-result');
  if (form && result){
    form.addEventListener('submit', function(e){
      e.preventDefault();
      var tier = form.querySelector('input[name="tier"]:checked');
      var tierLabel = tier ? tier.value : 'Reader';
      result.hidden = false;
      result.textContent = 'Preview only: no information was collected, transmitted, or stored. Selected edition: ' + tierLabel + '.';
    });
  }

  /* Keep the position 5 tile title on one line inside its gold frame, including with fallback fonts. */
  var sagesTitle = document.querySelector('.sages-tile .dg-title');
  if (sagesTitle) {
    var sagesArt = sagesTitle.closest('.digest-art');
    var fitSagesTitle = function() {
      var available = sagesArt.clientWidth * 0.84;
      if (!available) return;
      sagesTitle.style.removeProperty('font-size');
      var size = parseFloat(getComputedStyle(sagesTitle).fontSize);
      var range = document.createRange();
      range.selectNodeContents(sagesTitle);
      var measured = Math.max(sagesTitle.getBoundingClientRect().width, range.getBoundingClientRect().width);
      if (measured > available && size > 0) {
        sagesTitle.style.setProperty('font-size', (Math.floor(size * available / measured * 100) / 100) + 'px', 'important');
      }
    };
    fitSagesTitle();
    if (window.ResizeObserver) new ResizeObserver(fitSagesTitle).observe(sagesArt);
    window.addEventListener('resize', fitSagesTitle);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitSagesTitle);
    window.addEventListener('hashchange', fitSagesTitle);
  }

  window.addEventListener('hashchange', routeFromHash);
  routeFromHash();
})();
