// Código fuente de push.js. Para rearmarlo: cd fuente && npm install && npm run armar
import { initializeApp } from 'firebase/app';
import { getMessaging, isSupported, register, unregister, onRegistered } from 'firebase/messaging';

let mensajes = null;
/** Devuelve el identificador de este equipo. renovar = true cuando la persona acaba de tocar "Activar". */
window.PermisosPush = {
  soportado: () => isSupported().catch(() => false),
  registrar: async (config, llavePublica, sw, renovar) => {
    if (!mensajes) mensajes = getMessaging(initializeApp(config));
    if (renovar) { try { await unregister(mensajes); } catch (e) { /* no estaba registrado */ } }
    return new Promise((bien, mal) => {
      const t = setTimeout(() => mal(new Error('tiempo')), 25000);
      onRegistered(mensajes, fid => { clearTimeout(t); bien(fid); });
      register(mensajes, { vapidKey: llavePublica, serviceWorkerRegistration: sw }).catch(e => { clearTimeout(t); mal(e); });
    });
  }
};
