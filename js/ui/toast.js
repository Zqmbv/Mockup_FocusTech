/**
 * Notificaciones Toast de la tienda (las de la pasarela son distintas y
 * viven en features/checkout/checkoutView.js).
 */

import { TOAST_DURATION } from '../core/constants.js';

/**
 * Crea una función showToast ligada a un elemento y duración concretos.
 * @param {string} elementId - ID del contenedor del toast.
 * @param {number} duration - Milisegundos de visibilidad.
 */
export function createToast(elementId, duration) {
    return function showToast(message) {
        const toast = document.getElementById(elementId);
        const msgSpan = document.getElementById('toast-message');
        if (toast && msgSpan) {
            msgSpan.textContent = message;
            toast.classList.add('show');
            setTimeout(() => toast.classList.remove('show'), duration);
        }
    };
}

export const showToast = createToast('toast-notification', TOAST_DURATION);
