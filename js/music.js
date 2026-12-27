window.PedacitoModules = window.PedacitoModules || {};
window.PedacitoModules.music = ({ cfg, $, $$, escapeHtml, toast }) => {
  const audio = $('#audioPlayer');
  const playButton = $('#musicToggle');
  const changeButton = $('#musicChange');
  const upload = $('#musicUpload');
  const volume = $('#volumeControl');
  const label = $('.music-label');
  const modal = $('#playlistModal');
  const listEl = $('#playlistTracks');
  const specialEl = $('#playlistSpecial');
  const state = { custom: [], failed: new Set(), index: 0, userPaused: false, started: false };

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
    renderList();
  };

  const openModal = show => {
    modal.classList.toggle('show', show);
    modal.setAttribute('aria-hidden', String(!show));
    document.body.classList.toggle('lock-modal', show);
    if (show) renderList();
  };

  const renderSpecial = () => {
    const special = baseTracks.find(t => t.special);
    if (!specialEl) return;
    if (!special) { specialEl.innerHTML = ''; return; }
    const local = safeUrl(special.src) && !state.failed.has(special.src);
    specialEl.innerHTML = `
      <div class="playlist-featured">
        <span class="playlist-featured-icon">♡</span>
        <div class="playlist-featured-copy">
          <p class="eyebrow">NUESTRA CANCIÓN</p>
          <h4>${escapeHtml(special.title)}${special.artist ? ` <small>· ${escapeHtml(special.artist)}</small>` : ''}</h4>
          ${local ? `<button class="text-button" type="button" id="playSpecial">▶ Reproducir aquí</button>` : ''}
          ${special.link ? `<a class="text-button" href="${escapeHtml(special.link)}" target="_blank" rel="noopener noreferrer">Escuchar en Spotify ↗</a>` : ''}
        </div>
      </div>
      ${local ? '' : `<iframe class="spotify-embed" src="https://open.spotify.com/embed/track/03V0FZwKTJhXeW2zVNkyP7?utm_source=generator&theme=0" width="100%" height="80" frameborder="0" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy" title="Reina Pepiada · Álvaro Díaz en Spotify"></iframe>`}
    `;
    $('#playSpecial')?.addEventListener('click', () => {
      const idx = tracks().findIndex(t => t.src === special.src);
      if (idx >= 0) { state.index = idx; load(idx, true); }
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
      const idx = Number(el.dataset.index);
      state.index = idx;
      load(idx, true);
    }));
  };

  const play = async (quiet = false) => {
    if (!audio.getAttribute('src')) {
      const first = playable()[0];
      if (!first) { openModal(true); return; }
      state.index = 0;
      audio.src = first.src;
      label && (label.textContent = `${first.title}${first.artist ? ` · ${first.artist}` : ''}`);
      renderList();
    }
    try {
      await audio.play();
      state.userPaused = false;
      sync();
      if (!quiet) toast(`♪ Sonando: ${current()?.title || 'nuestra canción'} ♡`);
    } catch {
      sync();
      if (state.started && !quiet) toast('Toca ♪ para activar la música ♡');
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
    if (broken) state.failed.add(broken);
    if (!state.userPaused && playable().length) {
      const fallback = state.failed.has(broken) ? tracks().findIndex(t => t.src === broken) + 1 : state.index;
      load(fallback, true);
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
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && modal.classList.contains('show')) openModal(false); });
  $('#playlistUpload').addEventListener('click', () => upload.click());
  upload.addEventListener('change', e => {
    const file = e.target.files?.[0];
    if (!file) return;
    const src = URL.createObjectURL(file);
    state.custom.push({ title: file.name.replace(/\.[^.]+$/, ''), artist: 'Tu canción', src });
    state.userPaused = false;
    renderSpecial();
    load(playable().length - 1, true);
    toast(`Añadida a la playlist: ${file.name.replace(/\.[^.]+$/, '')} ♡`);
    upload.value = '';
  });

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
