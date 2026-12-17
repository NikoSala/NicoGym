// ==========================================
// INICIO + DIAGNÓSTICO GLOBAL
// ==========================================
window.addEventListener('error', event => {
  console.error('NicoGym error global:', event.error || event.message);
  if (typeof UI !== 'undefined' && UI.toast) {
    UI.toast('⚠️ NicoGym ha detectado un problema. Tus datos siguen guardados.', 'error');
  }
});

window.addEventListener('unhandledrejection', event => {
  console.error('NicoGym promesa rechazada:', event.reason);
  if (typeof UI !== 'undefined' && UI.toast) {
    UI.toast('⚠️ Se produjo un problema. Tus datos siguen guardados.', 'error');
  }
});

document.addEventListener('DOMContentLoaded', async () => {
  await APP.init();

  // Sincronización automática con Muse: como máximo una vez por semana.
  setTimeout(async () => {
    try {
      if (!window.NicoGymGitHubSync || typeof STATE === 'undefined') return;
      const resultado = await window.NicoGymGitHubSync.maybeSyncOnOpen(
        JSON.parse(JSON.stringify(STATE))
      );
      if (resultado?.ok && resultado.reason === 'synced') {
        UI.toast('✅ Backup sincronizado con Muse');
      }
    } catch (error) {
      console.warn('No se pudo sincronizar con Muse:', error);
    }
  }, 3000);
});

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    const yaControlada = Boolean(navigator.serviceWorker.controller);
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (yaControlada) window.location.reload();
    }, { once: true });
    navigator.serviceWorker.register('./sw.js')
      .then(registration => registration.update())
      .catch(error => {
        console.warn('No se pudo actualizar el modo sin conexión:', error);
      });
  });
}
