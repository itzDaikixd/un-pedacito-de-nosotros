(() => {
  const cfg = window.LOVE_CONFIG || {};
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  let toastTimer;
  const toast = message => { const el = $('#toast'); el.textContent = message; el.classList.add('show'); clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove('show'), 2500); };
  const safeLoad = (key, fallback) => { try { const value = JSON.parse(localStorage.getItem(key)); return Array.isArray(fallback) ? (Array.isArray(value) ? value : fallback) : (value ?? fallback); } catch { return fallback; } };
  const safeSave = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch { toast('No se pudo guardar: el almacenamiento del navegador está lleno.'); return false; } };
  const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const syncLock = () => document.body.classList.toggle('lock-modal', !!$('.modal.show, .surprise-reveal.show'));
  const focusDialog = (dialog, target) => {
    if (!dialog) return;
    dialog.setAttribute('tabindex', '-1');
    dialog.focus({ preventScroll: true });
    const tryTarget = (tries = 0) => {
      if (!dialog.classList.contains('show')) return;
      if (target && getComputedStyle(target).visibility === 'visible') { target.focus({ preventScroll: true }); return; }
      if (tries < 15) setTimeout(() => tryTarget(tries + 1), 40);
    };
    tryTarget();
  };
  const safeImageUrl = url => { const s = String(url ?? '').trim(); return /^(https?:\/\/|data:image\/|blob:|\.{0,2}\/|assets\/)/i.test(s) ? s : ''; };
  const bindImageFallback = (root = document) => $$('img', root).forEach(img => {
    img.loading = img.loading || 'lazy';
    img.decoding = 'async';
    img.addEventListener('error', () => img.classList.add('is-broken'), { once: true });
    img.addEventListener('load', () => img.classList.remove('is-broken'), { once: true });
  });

  function personalize() {
    $$('[data-her]').forEach(el => el.textContent = cfg.herName || 'Mi amor');
    $$('[data-dedication]').forEach(el => el.textContent = cfg.dedication || 'Qué suerte la mía de coincidir contigo.');
    $$('[data-signature]').forEach(el => el.textContent = cfg.yourName || 'Con todo mi amor');
    $$('[data-final]').forEach(el => el.textContent = cfg.finalMessage || 'Mi lugar favorito siempre será a tu lado.');
    $$('.year').forEach(el => el.textContent = new Date().getFullYear());
    $('.wrapped-year').innerHTML = `${escapeHtml(cfg.wrapped?.year || new Date().getFullYear())} <span>♡</span>`;
    const her = (cfg.herName || '').trim();
    document.title = her && her.toLowerCase() !== 'mi amor' ? `Un pedacito de ${her} ♡` : 'Un pedacito de nosotros ♡';
  }

  function initLetter() {
    const body = $('#letterBody'); let finished = false;
    const write = () => {
      if (finished) return;
      finished = true; const text = cfg.letter || '';
      if (reducedMotion()) { body.textContent = text; return; }
      let i = 0;
      const timer = setInterval(() => { body.textContent = text.slice(0, i += 4); if (i >= text.length) clearInterval(timer); }, 18);
    };
    const observer = new IntersectionObserver(entries => { if (entries.some(e => e.isIntersecting)) { write(); observer.disconnect(); } }, { threshold: .25 });
    observer.observe($('#carta'));
    $('#readLetter').addEventListener('click', () => { write(); $('#carta').scrollIntoView({ behavior: 'smooth' }); });
  }

  function initWrapped() {
    const data = cfg.wrapped || {};
    let index = 0;
    const herMessages = data.herMessages || '26.483';
    const yourMessages = data.yourMessages || '36.254';
    const total = (Number(String(herMessages).replace(/\D/g, '')) + Number(String(yourMessages).replace(/\D/g, ''))).toLocaleString('es-CO');
    const phrases = data.insidePhrases || ['Ostia, tío', 'Quiero sushi'];
    const MONTHS_SHORT = ['ENE', 'FEB', 'MAR', 'ABR', 'MAY', 'JUN', 'JUL', 'AGO', 'SEP', 'OCT', 'NOV', 'DIC'];
    const MONTHS_FULL = ['ENERO', 'FEBRERO', 'MARZO', 'ABRIL', 'MAYO', 'JUNIO', 'JULIO', 'AGOSTO', 'SEPTIEMBRE', 'OCTUBRE', 'NOVIEMBRE', 'DICIEMBRE'];
    const monthIndex = text => {
      const m = String(text || '').match(/([a-záéíóú]+)/i);
      if (!m) return -1;
      const norm = m[1].slice(0, 3).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
      return MONTHS_SHORT.findIndex(x => x.toLowerCase() === norm);
    };
    const shortDate = (text, fallback) => {
      const m = String(text || '').match(/(\d{1,2})\s*(?:de\s*)?([a-záéíóú]+)(?:\s*(?:de\s*)?(\d{4}))?/i);
      const month = monthIndex(m ? m[2] : text);
      if (!m || month < 0) return fallback;
      return `${m[1].padStart(2, '0')} ${MONTHS_SHORT[month]}${m[3] ? ' ' + m[3] : ''}`;
    };
    const specialMemory = String(data.specialMemory || 'Expedición Antártida en Roblox').replace(/^(nos\s+)?pasar(?:nos|mos)\s+/i, '');
    const callNumber = Number(String(data.callHours || '').replace(/\D/g, ''));
    const callDaysLine = Number.isFinite(callNumber) && callNumber > 0
      ? `Más de ${Math.floor(callNumber / 24)} días escuchándonos.`
      : 'Muchas horas escuchándonos.';

    const countUp = (el, target) => {
      const clean = Number(String(target).replace(/\D/g, ''));
      if (!Number.isFinite(clean) || clean <= 0) return;
      let start = 0;
      const duration = 900;
      const startTime = performance.now();
      const step = (now) => {
        const p = Math.min((now - startTime) / duration, 1);
        const val = Math.floor(start + (clean - start) * p);
        el.textContent = val.toLocaleString('es-CO');
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    const confetti = () => {
      if (reducedMotion()) return;
      const colors = ['#f6dde1', '#e8b9c0', '#d6b889', '#c68f99', '#bd8991'];
      const box = $('#wrappedStage');
      for (let i = 0; i < 40; i++) {
        const p = document.createElement('span');
        p.className = 'confetti';
        p.style.left = Math.random() * 100 + '%';
        p.style.top = '-10px';
        p.style.color = colors[Math.floor(Math.random() * colors.length)];
        p.style.fontSize = (10 + Math.random() * 14) + 'px';
        p.style.animationDuration = (1.5 + Math.random() * 2) + 's';
        p.style.animationDelay = Math.random() * 0.5 + 's';
        box.appendChild(p);
        setTimeout(() => p.remove(), 4000);
      }
    };
    const slides = [
      `<div class="wrapped-slide wrapped-cover"><div class="cover-orbit orbit-a"></div><div class="cover-orbit orbit-b"></div><div class="cover-center"><span class="cover-overline">UN AÑO DE NOSOTROS</span><strong class="wrapped-gradient-text">${escapeHtml(data.year || '2026')}</strong><span class="cover-heart wrapped-pulse">♡</span></div><div class="wrapped-copy"><p class="eyebrow">TU RESUMEN DEL AÑO</p><h2 class="wrapped-gradient-text">Todo empezó<br>con un <em>hola.</em></h2><p>Y mira todo lo que fuimos construyendo, palabra a palabra.</p></div></div>`,
      `<div class="wrapped-slide metric-slide"><p class="eyebrow">NUESTRA CONVERSACIÓN FAVORITA</p><div class="wrapped-total"><strong class="wrapped-gradient-text wrapped-pulse">${total}</strong><span>MENSAJES Y CONTANDO</span></div><div class="wrapped-compare"><div><b>${escapeHtml(herMessages)}</b><span>ELLA ENVIÓ</span></div><i>+</i><div><b>${escapeHtml(yourMessages)}</b><span>TÚ ENVIASTE</span></div></div><p>Y todavía tenemos muchísimo por contarnos.</p><span class="metric-spark spark-a wrapped-blink">✦</span><span class="metric-spark spark-b wrapped-blink">✧</span></div>`,
      `<div class="wrapped-slide call-slide"><div class="call-orbit"><span>♥</span><i>✦</i></div><p class="eyebrow">“¿SIGUES AHÍ?” · SIEMPRE</p><div class="wrapped-big"><span class="wrapped-big-num">${escapeHtml(data.callHours || '400+')}</span><small>HORAS EN LLAMADA</small></div><p>${escapeHtml(callDaysLine)}<br>La distancia se hizo un poquito más pequeña.</p><div class="sound-wave"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div></div>`,
      `<div class="wrapped-slide date-slide"><div class="date-stamp"><span class="wrapped-gradient-text">${escapeHtml(shortDate(data.firstTalk, '03 AGO 2026').split(' ')[0])}</span><i>${escapeHtml(shortDate(data.firstTalk, '03 AGO 2026').split(' ')[1] || '')}</i><small>${escapeHtml(shortDate(data.firstTalk, '03 AGO 2026').split(' ')[2] || '')}</small></div><div class="date-copy"><p class="eyebrow">EL PRIMER MENSAJE</p><h2 class="wrapped-gradient-text">${escapeHtml(data.firstTalk || '3 de agosto de 2026')}</h2><p>Una fecha sencilla que abrió la puerta a todas nuestras conversaciones favoritas.</p><span class="wrapped-arrow-doodle">↘</span></div></div>`,
      `<div class="wrapped-slide choose-slide"><p class="eyebrow">ALGUNAS HISTORIAS SABEN VOLVER</p><h2 class="wrapped-gradient-text">${escapeHtml(MONTHS_FULL[monthIndex(data.becameCouple)] || 'Septiembre')} fue<br>el comienzo del <em>nosotros.</em></h2><div class="choose-timeline"><div><span class="timeline-dot wrapped-pulse">♡</span><b>${escapeHtml(MONTHS_FULL[monthIndex(data.becameCouple)] || 'SEPTIEMBRE')}</b><small>Empezamos a ser pareja</small></div><i class="timeline-connector"></i><div><span class="timeline-dot wrapped-pulse">✦</span><b>${escapeHtml(shortDate(data.choseAgain, '10 OCT'))}</b><small>Volvimos a elegirnos</small></div></div><p>Y aquí seguimos, escribiendo lo que viene.</p></div>`,
      `<div class="wrapped-slide arctic-slide"><div class="arctic-sky"><span class="arctic-star star-one">✦</span><span class="arctic-star star-two">✧</span><span class="arctic-moon wrapped-pulse"></span><div class="mountain mountain-back"></div><div class="mountain mountain-front"></div><div class="tiny-avatars"><span class="wrapped-pulse">♡</span><span class="wrapped-pulse">♡</span></div><div class="arctic-ground"></div></div><div class="arctic-copy"><p class="eyebrow">MODO COOPERATIVO · DESBLOQUEADO</p><h2 class="wrapped-gradient-text">Expedición<br><em>Antártida.</em></h2><p>Nos pasamos ${escapeHtml(specialMemory)}. Nuestra cita épica, a nuestra manera. ♡</p></div></div>`,
      `<div class="wrapped-slide song-slide"><div class="vinyl-wrap"><div class="vinyl wrapped-pulse"><span>♡</span></div><i class="vinyl-spark wrapped-blink">✦</i></div><div class="song-copy"><p class="eyebrow">LA CANCIÓN QUE SUENA A NOSOTROS</p><h2 class="wrapped-gradient-text">${escapeHtml(data.song || 'Nuestra canción')}</h2><div class="song-equalizer"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div><div class="phrase-chips"><span>“${escapeHtml(phrases[0] || '')}”</span><span>“${escapeHtml(phrases[1] || '')}”</span></div></div></div>`,
      `<div class="wrapped-slide wish-slide"><div class="wish-halo"><span class="wish-heart wrapped-pulse">♡</span><i>✦</i><i>✧</i><i>✦</i></div><p class="eyebrow">NUESTRO DESEO PARA ${escapeHtml(Number(data.year || 2026) + 1)}</p><h2 class="wrapped-gradient-text">Que por fin<br>podamos <em>vernos.</em></h2><p>${escapeHtml(data.nextYearWish || 'Verte en persona y darnos ese abrazo que tenemos pendiente.')}</p><div class="wish-footer">EL MEJOR PLAN: TÚ + YO <span class="wrapped-pulse">♡</span></div></div>`
    ];
    const section = $('#wrapped');
    const stage = $('#wrappedStage');
    const slidesCount = slides.length;
    let renderedOnce = false;
    const render = () => {
      section.dataset.slide = String(index);
      stage.dataset.slide = String(index);
      stage.classList.remove('is-turning');
      if (renderedOnce) {
        void stage.offsetWidth; // force reflow
        stage.classList.add('is-turning');
      }
      renderedOnce = true;

      stage.innerHTML = `${slides[index]}
        <div class="wrapped-glow"></div><div class="wrapped-grain"></div>
        <span class="wrapped-float float-one">♡</span><span class="wrapped-float float-two">✦</span><span class="wrapped-float float-three">✧</span>`;
      $('#wrappedCounter').textContent = `${index + 1} / ${slidesCount}`;
      const bar = $('.wrapped-progress');
      $('#wrappedProgress').style.width = `${((index + 1) / slidesCount) * 100}%`;
      bar.setAttribute('aria-valuenow', String(index + 1));
      bar.setAttribute('aria-valuemax', String(slidesCount));

      if (index === 1) {
        const big = stage.querySelector('.wrapped-total strong');
        if (big) countUp(big, total);
      }
      if (index === 2) {
        const big = stage.querySelector('.wrapped-big-num');
        if (big) countUp(big, data.callHours || '400+');
      }
      if (index === slidesCount - 1) confetti();

      $('#wrappedPrev').disabled = index === 0;
      $('#wrappedNext').textContent = index === slidesCount - 1 ? '↺' : '→';
      $('#wrappedNext').setAttribute('aria-label', index === slidesCount - 1 ? 'Volver al inicio' : 'Siguiente pantalla');
    };
    let direction = 1;
    const move = by => { direction = by; index = (index + by + slides.length) % slides.length; stage.dataset.direction = direction > 0 ? 'next' : 'previous'; render(); };
    $('#wrappedNext').addEventListener('click', () => move(1));
    $('#wrappedPrev').addEventListener('click', () => { if (index > 0) move(-1); });
    let startX = 0, startY = 0, swipedAt = 0;
    stage.addEventListener('touchstart', e => { startX = e.changedTouches[0].screenX; startY = e.changedTouches[0].screenY; }, { passive: true });
    stage.addEventListener('touchend', e => {
      const dx = e.changedTouches[0].screenX - startX;
      const dy = e.changedTouches[0].screenY - startY;
      if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.3) { swipedAt = Date.now(); move(dx < 0 ? 1 : -1); }
    }, { passive: true });
    stage.addEventListener('click', e => {
      if (Date.now() - swipedAt < 400 || e.target.closest('button, a')) return;
      move(1);
    });
    stage.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); move(1); }
    });
    $('#wrapped').addEventListener('keydown', e => { if (e.key === 'ArrowRight') { e.preventDefault(); move(1); } if (e.key === 'ArrowLeft' && index > 0) { e.preventDefault(); move(-1); } });
    window.addEventListener('keydown', e => {
      if (section.contains(document.activeElement)) return;
      if (document.activeElement && document.activeElement.closest('input, textarea, select, .modal.show')) return;
      const rect = section.getBoundingClientRect();
      if (rect.top < window.innerHeight * .5 && rect.bottom > window.innerHeight * .5) {
        if (e.key === 'ArrowRight') move(1);
        if (e.key === 'ArrowLeft' && index > 0) move(-1);
      }
    });
    const observer = new IntersectionObserver(entries => { if (entries.some(entry => entry.isIntersecting)) section.classList.add('in-view'); }, { threshold: .2 });
    observer.observe(section);
    render();
  }

  function initFinale() {
    $('#finaleButton').addEventListener('click', () => {
      $('#finaleMessage').classList.toggle('show');
      if (reducedMotion()) return;
      const box = $('.snowfall');
      while (box.children.length > 50) box.firstElementChild.remove();
      for (let i = 0; i < 42; i++) {
        const flake = document.createElement('span'); flake.className = 'snowflake'; flake.textContent = ['✦', '❄', '♡'][Math.floor(Math.random() * 3)];
        flake.style.left = `${Math.random() * 100}%`; flake.style.animationDuration = `${2.5 + Math.random() * 3}s`; flake.style.animationDelay = `${Math.random() * 1.2}s`;
        box.appendChild(flake); setTimeout(() => flake.remove(), 6500);
      }
    });
  }

  function initLoveCounter() {
    const start = new Date(cfg.startDate || '2026-09-01T00:00:00').getTime();
    const update = () => {
      const now = new Date().getTime();
      const diff = Math.max(0, now - start);
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const mins = Math.floor((diff / 1000 / 60) % 60);
      const secs = Math.floor((diff / 1000) % 60);

      const dEl = $('#cntDays'); const hEl = $('#cntHours'); const mEl = $('#cntMins'); const sEl = $('#cntSecs');
      if (dEl) dEl.textContent = String(days).padStart(2, '0');
      if (hEl) hEl.textContent = String(hours).padStart(2, '0');
      if (mEl) mEl.textContent = String(mins).padStart(2, '0');
      if (sEl) sEl.textContent = String(secs).padStart(2, '0');
    };
    update();
    let timer = setInterval(update, 1000);
    document.addEventListener('visibilitychange', () => {
      clearInterval(timer);
      if (!document.hidden) { update(); timer = setInterval(update, 1000); }
    });
  }

  function initBucketList() {
    const list = safeLoad('pedacito-bucket', cfg.bucketList || []);
    const container = $('#bucketList');
    if (!container) return;
    const render = () => {
      container.innerHTML = list.map((item, i) => item && typeof item === 'object' ? `
        <div class="bucket-item ${item.done ? 'is-done' : ''}" data-idx="${i}">
          <span class="bucket-check">${item.done ? '✓' : ''}</span>
          <p class="bucket-text">${escapeHtml(item.text)}</p>
          <span class="bucket-heart">♡</span>
        </div>
      ` : '').join('');
      $$('.bucket-item', container).forEach(el => {
        el.addEventListener('click', () => {
          const idx = Number(el.dataset.idx);
          const item = list[idx];
          if (!item || typeof item !== 'object') return;
          item.done = !item.done;
          if (!safeSave('pedacito-bucket', list)) item.done = !item.done;
          render();
          if (item.done) toast('¡Un sueño cumplido juntos! ♡');
        });
      });
    };
    render();
  }

  function initClickHearts() {
    if (reducedMotion()) return;
    window.addEventListener('click', (e) => {
      if (e.target.closest('button, input, textarea, a, .memory-card, .modal, .surprise-reveal, .nav, .wrapped-stage')) return;
      const heart = document.createElement('span');
      heart.className = 'click-heart';
      heart.textContent = ['♡', '♥', '✧', '✿'][Math.floor(Math.random() * 4)];
      heart.style.left = `${e.clientX}px`;
      heart.style.top = `${e.clientY}px`;
      heart.style.setProperty('--tx', `${(Math.random() - 0.5) * 60}px`);
      heart.style.setProperty('--rot', `${(Math.random() - 0.5) * 40}deg`);
      document.body.appendChild(heart);
      setTimeout(() => heart.remove(), 1200);
    });
  }

  const shared = { cfg, $, $$, escapeHtml, toast, safeLoad, safeSave, reducedMotion, safeImageUrl, syncLock, focusDialog };
  for (const name of ['memories', 'surprises', 'music', 'navigation', 'reply', 'capsules']) {
    try { window.PedacitoModules?.[name]?.(shared); } catch (err) { console.error(`No se pudo iniciar ${name}:`, err); }
  }
  bindImageFallback();
  personalize(); initLetter(); initWrapped(); initFinale(); initLoveCounter(); initBucketList(); initClickHearts();
})();
