window.PedacitoModules = window.PedacitoModules || {};
window.PedacitoModules.reply = ({ $, toast, safeLoad, safeSave }) => {
  const KEY = 'pedacito-her-reply';
  const textarea = $('#herReplyText');
  const saved = $('#herReplySaved');
  const stored = safeLoad(KEY, '');
  const current = typeof stored === 'string' ? stored : '';

  const showSaved = value => {
    saved.textContent = value ? '♡ Tu respuesta está guardada en este navegador.' : '';
  };

  textarea.value = current;
  showSaved(current);

  $('#saveReply').addEventListener('click', () => {
    const value = textarea.value.trim();
    if (!value) { toast('Escribe algo antes de guardar ♡'); textarea.focus(); return; }
    if (safeSave(KEY, value)) { showSaved(value); toast('Tu respuesta quedó guardada ♡'); }
    else saved.textContent = 'No se pudo guardar: el almacenamiento está lleno o desactivado.';
  });

  $('#clearReply').addEventListener('click', () => {
    if (!textarea.value.trim() && !current) return;
    if (!confirm('¿Borrar tu respuesta guardada?')) return;
    if (safeSave(KEY, '')) { textarea.value = ''; showSaved(''); toast('Respuesta borrada.'); }
  });
};
