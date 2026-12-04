// URL del API. Por defecto apunta al servidor normal (puerto 5000).
// Cypress la sobrescribe con window.PODORO_API_URL (servidor de pruebas, puerto 5001)
// ANTES de que cargue el popup; así no se toca el código al probar.
export const API_URL = globalThis.PODORO_API_URL || 'http://localhost:5000/api';
