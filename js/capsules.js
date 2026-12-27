window.PedacitoModules = window.PedacitoModules || {};
window.PedacitoModules.capsules = ({ cfg, $, $$, escapeHtml, toast, safeLoad, safeSave }) => {
  const KEY = 'pedacito-capsules-opened';
  const capsules = cfg.timeCapsules || [];
  const grid = $('#capsuleGrid');
  if (!grid) return;
  const opened = new Set(safeLoad(KEY, []));
  const dateFmt = new Intl.DateTimeFormat('es-CO', { day: '2-digit', month: 'short', year: 'numeric' });
  const isUnlocked = (c, now) => opened.has(c.id) || (Number.isFinite(new Date(c.unlockAt).getTime()) && now >= new Date(c.unlockAt).getTime());
  const countdown = ms => {
    const totalMin = Math.max(0, Math.floor(ms / 60000));
    return {
      days: Math.floor(totalMin / 1440),
      hours: Math.floor((totalMin % 1440) / 60),
      mins: totalMin % 60,
    };
  };
  const escapeAttr = value => escapeHtml(value);

  const render = () => {
    const now = Date.now();
    grid.innerHTML = capsules.map(c => {
      const target = new Date(c.unlockAt).getTime();
      const unlocked = isUnlocked(c, now);
      const dateLabel = Number.isFinite(target) ? dateFmt.format(new Date(target)).toUpperCase() : 'PRÓXIMAMENTE';
      const t = countdown(target - now);
      const codeButton = (!unlocked && c.code)
        ? `<div class="capsule-unlock"><label class="sr-only" for="code-${escapeAttr(c.id)}">Clave para abrir ${escapeAttr(c.title)}</label><input id="code-${escapeAttr(c.id)}" data-code-input="${escapeAttr(c.id)}" inputmode="numeric" placeholder="Clave" autocomplete="off"><button class="text-button" type="button" data-unlock="${escapeAttr(c.id)}">Abrir con clave ↗</button></div>`
        : '';
      return `<article class="capsule ${unlocked ? 'is-open' : ''}" data-capsule="${escapeAttr(c.id)}">
        <div class="capsule-seal" aria-hidden="true">${escapeHtml(c.icon || (unlocked ? '♡' : '✉'))}</div>
        <span class="capsule-date">${escapeHtml(dateLabel)}${unlocked ? ' · ABIERTA' : ''}</span>
        <h3>${escapeHtml(c.title || 'Una cápsula')}</h3>
        ${unlocked
          ? `<p class="capsule-message">${escapeHtml(c.message || 'Un mensaje guardado para ti. ♡')}</p>`
          : `<p class="capsule-hint">${escapeHtml(c.hint || 'Todavía no es momento de abrirla.')}</p>
             <div class="capsule-countdown" data-countdown="${escapeAttr(c.id)}">
               <div><b>${t.days}</b><small>DÍAS</small></div>
               <div><b>${String(t.hours).padStart(2, '0')}</b><small>HORAS</small></div>
               <div><b>${String(t.mins).padStart(2, '0')}</b><small>MIN</small></div>
             </div>${codeButton}`}
      </article>`;
    }).join('');

    $$('[data-unlock]', grid).forEach(btn => btn.addEventListener('click', () => {
      const id = btn.dataset.unlock;
      const capsule = capsules.find(c => c.id === id);
      const input = $$('[data-code-input]', grid).find(el => el.dataset.codeInput === id);
      if (!capsule || !input) return;
      if (String(input.value).trim().toLowerCase() === String(capsule.code).trim().toLowerCase()) {
        if (safeSave(KEY, [...opened, id])) {
          opened.add(id);
          render();
          toast('Abriste tu cápsula antes de tiempo ♡');
        }
      } else {
        toast('Esa clave no abre esta cápsula… sigue buscando ✧');
        input.focus();
      }
    }));
    $$('[data-code-input]', grid).forEach(input => input.addEventListener('keydown', e => {
      if (e.key === 'Enter') $$('[data-unlock]', grid).find(btn => btn.dataset.unlock === input.dataset.codeInput)?.click();
    }));
  };

  render();
  setInterval(() => {
    const now = Date.now();
    $$('[data-countdown]', grid).forEach(box => {
      const c = capsules.find(item => item.id === box.dataset.countdown);
      if (!c) return;
      if (isUnlocked(c, now)) { render(); return; }
      const t = countdown(new Date(c.unlockAt).getTime() - now);
      const values = [t.days, String(t.hours).padStart(2, '0'), String(t.mins).padStart(2, '0')];
      $$('b', box).forEach((el, i) => { el.textContent = values[i]; });
    });
  }, 30000);
};
