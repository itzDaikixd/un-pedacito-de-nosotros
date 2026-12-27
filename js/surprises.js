window.PedacitoModules = window.PedacitoModules || {};
window.PedacitoModules.surprises = ({ cfg, $, $$, escapeHtml, safeLoad, safeSave }) => {
  const gifts = cfg.surprises || [];
  const opened = new Set(safeLoad('pedacito-opened', []));
  const modal = $('#surpriseReveal');
  let lastFocused = null;

  const render = () => {
    $('#giftGrid').innerHTML = gifts.map((gift, i) => `<article class="gift ${opened.has(i) ? 'opened' : ''}" tabindex="0" role="button" data-gift="${i}" aria-haspopup="dialog" aria-label="${escapeHtml(gift.title)}${opened.has(i) ? ', abrir mensaje' : ', abrir regalo'}"><div class="gift-icon">${escapeHtml(gift.icon || '♡')}</div><h3>${escapeHtml(gift.title)}</h3><p class="gift-lock">${opened.has(i) ? '♡ ABIERTO' : 'TOCA PARA ABRIR'}</p></article>`).join('');
    $('#discoveredCount').textContent = opened.size;
    $$('[data-gift]').forEach(el => {
      const open = () => unlock(Number(el.dataset.gift), el);
      el.addEventListener('click', open);
      el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
    });
  };

  const closeReveal = () => {
    if (!modal.classList.contains('show')) return;
    modal.classList.remove('show');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('lock-modal');
    lastFocused?.focus?.();
  };

  const reveal = (gift, trigger) => {
    lastFocused = trigger;
    $('#revealIcon').textContent = gift.icon || '♡';
    $('#revealTitle').textContent = gift.title;
    $('#revealMessage').textContent = gift.message;
    modal.classList.add('show');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('lock-modal');
    $('#closeSurprise').focus();
  };

  const unlock = (i, trigger) => {
    const gift = gifts[i];
    if (!gift) return;
    trigger.classList.remove('is-opening');
    void trigger.offsetWidth;
    trigger.classList.add('is-opening');
    if (!opened.has(i)) {
      opened.add(i);
      safeSave('pedacito-opened', [...opened]);
      render();
      trigger = $(`[data-gift="${i}"]`);
    }
    setTimeout(() => reveal(gift, trigger), 340);
  };

  $('#closeSurprise').addEventListener('click', closeReveal);
  $('#closeSurpriseBottom').addEventListener('click', closeReveal);
  modal.addEventListener('click', e => { if (e.target === modal) closeReveal(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeReveal(); });
  render();
};
