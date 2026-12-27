window.PedacitoModules = window.PedacitoModules || {};
window.PedacitoModules.music = ({ cfg, $, toast }) => {
  const audio = $('#audioPlayer');
  const playButton = $('#musicToggle');
  const changeButton = $('#musicChange');
  const upload = $('#musicUpload');
  const volume = $('#volumeControl');
  if (cfg.music) audio.src = cfg.music;
  $('.music-label').textContent = cfg.wrapped?.song || 'Nuestra canción';
  audio.volume = Number(volume.value) || 0.7;
  const sync = () => {
    const playing = !audio.paused;
    playButton.classList.toggle('playing', playing);
    playButton.setAttribute('aria-pressed', String(playing));
    $('.music-state').textContent = playing ? 'Ⅱ' : '▶';
    playButton.setAttribute('aria-label', playing ? 'Pausar música' : 'Reproducir música');
  };
  audio.addEventListener('play', sync);
  audio.addEventListener('pause', sync);
  audio.addEventListener('ended', sync);
  playButton.addEventListener('click', async () => {
    if (!audio.getAttribute('src')) { upload.click(); return; }
    try { if (audio.paused) await audio.play(); else audio.pause(); } catch { toast('No se pudo reproducir esta canción. Elige otro archivo de audio.'); }
  });
  changeButton.addEventListener('click', () => upload.click());
  volume.addEventListener('input', e => { audio.volume = Number(e.target.value); });
  upload.addEventListener('change', e => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (audio.src.startsWith('blob:')) URL.revokeObjectURL(audio.src);
    audio.src = URL.createObjectURL(file);
    $('.music-label').textContent = file.name.replace(/\.[^.]+$/, '');
    audio.play().then(sync).catch(() => toast('No se pudo reproducir este archivo.'));
  });
};
