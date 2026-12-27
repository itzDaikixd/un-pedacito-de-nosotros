window.PedacitoModules = window.PedacitoModules || {};
window.PedacitoModules.music = ({ cfg, $, $$, escapeHtml, toast, syncLock, focusDialog }) => {
  const audio = $('#audioPlayer');
  const playButton = $('#musicToggle');
  const changeButton = $('#musicChange');
  const upload = $('#musicUpload');
  const volume = $('#volumeControl');
  const label = $('.music-label');
  const modal = $('#playlistModal');
  const listEl = $('#playlistTracks');
  const specialEl = $('#playlistSpecial');
  const state = { custom: [], failed: new Set(), index: 0, userPaused: false, started: false, warned: false, lastFocused: null };

  const safeUrl = url => /^(https?:\/\/|data:audio\/|blob:|\.{0,2}\/|assets\/)/i.test(String(url ?? '').trim());
  const baseTracks = Array.isArray(cfg.playlist) && cfg.playlist.length
    ? cfg.playlist
    : (cfg.music ? [{ title: cfg.wrapped?.song || 'Nuestra canción', src: cfg.music }] : []);
  const tracks = () => [...baseTracks, ...state.custom];
  const playable = () => tracks().filter(t => safeUrl(t.src) && !state.failed.has(t.src));
  const current = () => playable()[state.index % Math.max(playable().length, 1)] || null;

  const sync = () => {
    const playing = !audio.paused && !audio.ended;
    playButton.classList.toggle('playing', playing);
    playButton.setAttribute('aria-pressed', String(playing));
    playButton.setAttribute('aria-label', playing ? 'Pausar música' : 'Reproducir música');
    $('.music-state').textContent = playing ? 'Ⅱ' : '▶';
    const track = current();
    if (label) label.textContent = track ? `${track.title}${track.artist ? ` · ${track.artist}` : ''}` : (cfg.wrapped?.song || 'Nuestra canción');
    if (modal.classList.contains('show')) renderList();
  };

  const openModal = show => {
    if (show === modal.classList.contains('show')) return;
    modal.classList.toggle('show', show);
    modal.setAttribute('aria-hidden', String(!show));
    syncLock();
    if (show) {
      state.lastFocused = document.activeElement;
      renderList();
      focusDialog(modal, modal.querySelector('.modal-close'));
    } else {
      state.lastFocused?.focus?.();
      state.lastFocused = null;
    }
  };

  const renderSpecial = () => {
    const special = baseTracks.find(t => t.special);
    if (!specialEl) return;
    if (!special) { specialEl.innerHTML = ''; return; }
    const local = safeUrl(special.src) && !state.failed.has(special.src);
    const spotifyId = String(special.link || '').match(/open\.spotify\.com\/track\/([A-Za-z0-9]+)/)?.[1];
    const safeLink = /^https:\/\/open\.spotify\.com\//i.test(String(special.link || '')) ? special.link : '';
    const fullTitle = `${special.title || 'Nuestra canción'}${special.artist ? ` · ${special.artist}` : ''}`;
    specialEl.innerHTML = `
      <div class="playlist-featured">
        <span class="playlist-featured-icon">♡</span>
        <div class="playlist-featured-copy">
          <p class="eyebrow">NUESTRA CANCIÓN</p>
          <h4>${escapeHtml(special.title)}${special.artist ? ` <small>· ${escapeHtml(special.artist)}</small>` : ''}</h4>
          ${local ? `<button class="text-button" type="button" id="playSpecial">▶ Reproducir aquí</button>` : ''}
          ${safeLink ? `<a class="text-button" href="${escapeHtml(safeLink)}" target="_blank" rel="noopener noreferrer">Escuchar en Spotify ↗</a>` : ''}
        </div>
      </div>
      ${spotifyId ? `<iframe class="spotify-embed" src="https://open.spotify.com/embed/track/${spotifyId}?utm_source=generator&theme=0" width="100%" height="80" frameborder="0" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy" title="${escapeHtml(fullTitle)} en Spotify"></iframe>` : ''}
    `;
    $('#playSpecial')?.addEventListener('click', () => {
      const idx = playable().findIndex(t => t.src === special.src);
      if (idx >= 0) load(idx, true);
    });
  };

  const renderList = () => {
    if (!listEl) return;
    const list = playable();
    const activeSrc = audio.getAttribute('src');
    listEl.innerHTML = list.map((t, i) => `
      <button class="playlist-item ${t.src === activeSrc ? 'is-active' : ''}" type="button" data-index="${i}">
        <span class="playlist-num">${String(i + 1).padStart(2, '0')}</span>
        <span class="playlist-name">${escapeHtml(t.title)}${t.artist ? `<small>${escapeHtml(t.artist)}</small>` : ''}</span>
        <span class="playlist-bars" aria-hidden="true"><i></i><i></i><i></i></span>
      </button>`).join('');
    $$('.playlist-item', listEl).forEach(el => el.addEventListener('click', () => {
      load(Number(el.dataset.index), true);
    }));
  };

  const play = async (quiet = false) => {
    if (!audio.getAttribute('src')) {
      const first = playable()[0];
      if (!first) { openModal(true); return; }
      state.index = 0;
      audio.src = first.src;
      label && (label.textContent = `${first.title}${first.artist ? ` · ${first.artist}` : ''}`);
      if (modal.classList.contains('show')) renderList();
    }
    try {
      await audio.play();
      state.userPaused = false;
      state.warned = false;
      sync();
      if (!quiet) toast(`♪ Sonando: ${current()?.title || 'nuestra canción'} ♡`);
    } catch {
      sync();
      if (state.started && !state.warned) {
        state.warned = true;
        toast('Toca ♪ para activar la música ♡');
      }
    }
  };

  const load = (idx, autoplay = true) => {
    const list = playable();
    if (!list.length) { sync(); return; }
    state.index = ((idx % list.length) + list.length) % list.length;
    const track = list[state.index];
    audio.src = track.src;
    audio.dataset.title = track.title || '';
    sync();
    if (autoplay) play(true);
  };

  // Se llama dentro del clic en "Abrir mi sorpresa" para cumplir las reglas de autoplay del navegador
  window.PedacitoModules.startMusic = () => {
    state.started = true;
    if (!state.userPaused && audio.paused) play(true);
  };

  audio.addEventListener('play', sync);
  audio.addEventListener('pause', sync);
  audio.addEventListener('ended', () => { if (!state.userPaused) load(state.index + 1, true); });
  audio.addEventListener('error', () => {
    const broken = audio.getAttribute('src');
    const brokenIdx = playable().findIndex(t => t.src === broken);
    if (broken) state.failed.add(broken);
    if (!state.userPaused && playable().length) {
      load(brokenIdx >= 0 ? brokenIdx : state.index, true);
    } else {
      sync();
      toast('No se pudo cargar esta canción. Elige otra en la playlist ♡');
    }
  });

  playButton.addEventListener('click', () => {
    state.started = true;
    if (audio.paused) play(); else { state.userPaused = true; audio.pause(); }
  });
  changeButton.addEventListener('click', () => openModal(!modal.classList.contains('show')));
  $$('[data-close="playlistModal"]').forEach(el => el.addEventListener('click', () => openModal(false)));
  modal.addEventListener('click', e => { if (e.target === modal) openModal(false); });
  document.addEventListener('keydown', e => {
    if (!modal.classList.contains('show')) return;
    if (e.key === 'Escape') { e.preventDefault(); openModal(false); return; }
    if (e.key !== 'Tab') return;
    const focusables = $$('button:not([disabled]), a[href], input:not([disabled])', modal).filter(el => el.offsetParent !== null);
    if (!focusables.length) return;
    const first = focusables[0], last = focusables[focusables.length - 1];
    if (!modal.contains(document.activeElement)) { e.preventDefault(); first.focus(); }
    else if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
  $('#playlistUpload').addEventListener('click', () => upload.click());
  upload.addEventListener('change', e => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 30_000_000 || (file.type && !file.type.startsWith('audio/'))) {
      toast('Elige un archivo de audio de menos de 30 MB.');
      upload.value = '';
      return;
    }
    const src = URL.createObjectURL(file);
    const cleanName = file.name.replace(/\.[^.]+$/, '');
    state.custom.push({ title: cleanName, artist: 'Tu canción', src });
    state.userPaused = false;
    renderSpecial();
    load(playable().length - 1, true);
    toast(`Añadida a la playlist: ${cleanName} ♡`);
    upload.value = '';
  });
  window.addEventListener('pagehide', () => state.custom.forEach(t => URL.revokeObjectURL(t.src)));

  const savedVolumeRaw = (() => { try { return localStorage.getItem('pedacito-volume'); } catch { return null; } })();
  const savedVolume = savedVolumeRaw === null ? NaN : Number(savedVolumeRaw);
  audio.volume = Number.isFinite(savedVolume) && savedVolume >= 0 && savedVolume <= 1 ? savedVolume : (Number(volume.value) || 0.7);
  volume.value = String(audio.volume);
  volume.addEventListener('input', e => {
    audio.volume = Number(e.target.value);
    try { localStorage.setItem('pedacito-volume', String(audio.volume)); } catch {}
  });

  renderSpecial();
  const first = playable()[0];
  if (first) { audio.src = first.src; audio.dataset.title = first.title || ''; }
  sync();
};
