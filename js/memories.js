window.PedacitoModules = window.PedacitoModules || {};
window.PedacitoModules.memories = ({ cfg, $, $$, escapeHtml, toast, safeLoad, safeSave, safeImageUrl, syncLock, focusDialog }) => {
  const FALLBACK_PHOTO = 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=900&q=85';
  let memories = safeLoad('pedacito-memories', cfg.memories || []);
  const modal = $('#memoryModal');
  let lastFocused = null;

  const openModal = show => {
    modal.classList.toggle('show', show);
    modal.setAttribute('aria-hidden', String(!show));
    syncLock();
    if (show) {
      lastFocused = document.activeElement;
      focusDialog(modal, $('#memoryDate'));
    } else {
      $('#memoryUpload').value = '';
      lastFocused?.focus?.();
    }
  };

  const render = () => {
    const grid = $('#memoryGrid');
    grid.innerHTML = memories.length ? memories.map((m, i) => {
      const src = safeImageUrl(m.image) || FALLBACK_PHOTO;
      return `<article class="memory-card" style="--tilt:${i % 2 ? '1.4deg' : '-1.2deg'}"><button class="memory-edit" data-edit="${i}" aria-label="Editar recuerdo">✎</button><div class="memory-image" data-edit="${i}" role="button" tabindex="0"><img src="${escapeHtml(src)}" alt="${escapeHtml(m.alt || m.title || 'Recuerdo')}" loading="lazy" decoding="async"></div><p class="memory-date">${escapeHtml(m.date)}</p><h3>${escapeHtml(m.title)}</h3><p>${escapeHtml(m.text)}</p></article>`;
    }).join('') : '<p class="empty-note">Aún no hay recuerdos. ¡Agrega el primero! ♡</p>';
    $$('[data-edit]', grid).forEach(el => {
      const trigger = () => edit(Number(el.dataset.edit));
      el.addEventListener('click', trigger);
      el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); trigger(); } });
    });
    $$('img', grid).forEach(img => {
      img.addEventListener('error', () => img.classList.add('is-broken'), { once: true });
      img.addEventListener('load', () => img.classList.remove('is-broken'), { once: true });
    });
  };

  const edit = index => {
    const m = memories[index] || {};
    $('#memoryIndex').value = index;
    $('#modalTitle').textContent = index < 0 ? 'Agregar un recuerdo' : 'Editar recuerdo';
    $('#memoryDate').value = m.date || '';
    $('#memoryName').value = m.title || '';
    $('#memoryText').value = m.text || '';
    // Las fotos subidas se guardan como data: y no se muestran en el campo de URL,
    // pero se conservan al editar el texto si el campo queda vacío.
    $('#memoryImage').dataset.original = safeImageUrl(m.image) || '';
    $('#memoryImage').value = m.image && !m.image.startsWith('data:') ? m.image : '';
    $('#deleteMemory').style.visibility = index < 0 ? 'hidden' : 'visible';
    openModal(true);
  };

  // Comprime la foto a un tamaño que quepa en localStorage sin perder calidad visible.
  const compress = file => new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('read'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('decode'));
      img.onload = () => {
        const max = 1200;
        const scale = Math.min(1, max / Math.max(img.width, img.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.8));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });

  $('#addMemory').addEventListener('click', () => edit(-1));
  $$('[data-close="memoryModal"]').forEach(el => el.addEventListener('click', () => openModal(false)));
  modal.addEventListener('click', e => { if (e.target.id === 'memoryModal') openModal(false); });
  document.addEventListener('keydown', e => {
    if (!modal.classList.contains('show')) return;
    if (e.key === 'Escape') { e.preventDefault(); openModal(false); return; }
    if (e.key !== 'Tab') return;
    const focusables = $$('button:not([disabled]):not([style*="visibility: hidden"]), input:not([disabled]), textarea:not([disabled])', modal).filter(el => el.offsetParent !== null);
    if (!focusables.length) return;
    const first = focusables[0], last = focusables[focusables.length - 1];
    if (!modal.contains(document.activeElement)) { e.preventDefault(); first.focus(); }
    else if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
  $('#memoryUpload').addEventListener('change', async e => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 10_000_000) { toast('La foto es demasiado grande (máx. 10 MB).'); e.target.value = ''; return; }
    try {
      $('#memoryImage').value = await compress(file);
      toast('Foto lista para guardar ♡');
    } catch { toast('No se pudo leer esa imagen. Prueba con JPG o PNG.'); }
    e.target.value = '';
  });
  $('#memoryForm').addEventListener('submit', e => {
    e.preventDefault();
    const index = Number($('#memoryIndex').value);
    const old = memories[index] || {};
    const newTitle = $('#memoryName').value.trim();
    const image = safeImageUrl($('#memoryImage').value) || safeImageUrl($('#memoryImage').dataset.original) || FALLBACK_PHOTO;
    const item = {
      date: $('#memoryDate').value.trim(),
      title: newTitle,
      text: $('#memoryText').value.trim(),
      image,
      alt: old.alt && old.alt !== old.title ? old.alt : newTitle,
    };
    const next = memories.slice();
    if (index >= 0) next[index] = item; else next.push(item);
    if (safeSave('pedacito-memories', next)) { memories = next; render(); openModal(false); toast('Tu recuerdo quedó guardado ♡'); }
  });
  $('#deleteMemory').addEventListener('click', () => {
    const i = Number($('#memoryIndex').value);
    if (i >= 0 && confirm('¿Eliminar este recuerdo?')) {
      const next = memories.filter((_, idx) => idx !== i);
      if (safeSave('pedacito-memories', next)) { memories = next; render(); openModal(false); toast('Recuerdo eliminado.'); }
    }
  });
  render();
};
