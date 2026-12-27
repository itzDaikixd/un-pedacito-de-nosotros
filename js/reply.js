window.PedacitoModules = window.PedacitoModules || {};
window.PedacitoModules.reply = ({ $, toast, safeLoad, safeSave }) => {
  const KEY = 'pedacito-her-reply';
  const textarea = $('#herReplyText');
  const saved = $('#herReplySaved');
  const readStored = () => {
    const stored = safeLoad(KEY, '');
    return typeof stored === 'string' ? stored : '';
  };
  let current = readStored();

  const showSaved = value => {
    saved.textContent = value ? '♡ Tu respuesta está guardada en este navegador.' : '';
  };

  textarea.value = current;
  showSaved(current);

  $('#saveReply').addEventListener('click', () => {
    const value = textarea.value.trim();
    if (!value) { toast('Escribe algo antes de guardar ♡'); textarea.focus(); return; }
    if (safeSave(KEY, value)) { current = value; showSaved(value); toast('Tu respuesta quedó guardada ♡'); }
    else saved.textContent = 'No se pudo guardar: el almacenamiento está lleno o desactivado.';
  });

  $('#clearReply').addEventListener('click', () => {
    current = readStored();
    if (!current) { textarea.value = ''; showSaved(''); return; }
    if (!confirm('¿Borrar tu respuesta guardada?')) return;
    if (safeSave(KEY, '')) { current = ''; textarea.value = ''; showSaved(''); toast('Respuesta borrada.'); }
  });
};
