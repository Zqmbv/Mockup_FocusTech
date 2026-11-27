/**
 * Acceso a persistencia local.
 * No interpreta ni valida el contenido: conserva el parseo original para
 * no alterar el comportamiento ante datos corruptos.
 */

import { STORAGE_KEY } from './constants.js';

export function loadCartFromStorage() {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
}

export function saveCartToStorage(cart) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
}

export function clearCartFromStorage() {
    localStorage.removeItem(STORAGE_KEY);
}
