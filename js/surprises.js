window.PedacitoModules = window.PedacitoModules || {};
window.PedacitoModules.surprises = ({ cfg, $, $$, escapeHtml, toast, safeLoad, safeSave, syncLock, focusDialog }) => {
  const gifts = cfg.surprises || [];
  const opened = new Set(safeLoad('pedacito-opened', []).filter(i => Number.isInteger(i) && i >= 0 && i < gifts.length));
  const modal = $('#surpriseReveal');
  let lastFocused = null;
  let revealTimer = null;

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
    syncLock();
    lastFocused?.focus?.();
  };

  const reveal = (gift, trigger) => {
    lastFocused = trigger;
    $('#revealIcon').textContent = gift.icon || '♡';
    $('#revealTitle').textContent = gift.title;
    $('#revealMessage').textContent = gift.message;
    modal.classList.add('show');
    modal.setAttribute('aria-hidden', 'false');
    syncLock();
    focusDialog(modal, $('#closeSurprise'));
  };

  const unlock = (i, trigger) => {
    const gift = gifts[i];
    if (!gift) return;
    clearTimeout(revealTimer);
    trigger.classList.remove('is-opening');
    void trigger.offsetWidth;
    trigger.classList.add('is-opening');
    if (!opened.has(i)) {
      opened.add(i);
      safeSave('pedacito-opened', [...opened]);
    }
    revealTimer = setTimeout(() => {
      render();
      reveal(gift, $(`[data-gift="${i}"]`) || trigger);
    }, 340);
  };

  $('#closeSurprise').addEventListener('click', closeReveal);
  $('#closeSurpriseBottom').addEventListener('click', closeReveal);
  modal.addEventListener('click', e => { if (e.target === modal) closeReveal(); });
  document.addEventListener('keydown', e => {
    if (!modal.classList.contains('show')) return;
    if (e.key === 'Escape') { e.preventDefault(); closeReveal(); return; }
    if (e.key !== 'Tab') return;
    const focusables = $$('button:not([disabled])', modal).filter(el => el.offsetParent !== null);
    if (!focusables.length) return;
    const first = focusables[0], last = focusables[focusables.length - 1];
    if (!modal.contains(document.activeElement)) { e.preventDefault(); first.focus(); }
    else if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
  render();
};
