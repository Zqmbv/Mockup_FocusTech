/**
 * Formulario de autenticación (simulado, igual que en la versión original).
 */

import { closeAuthModal } from './modal.js';

/**
 * Maneja el evento submit del formulario de autenticación.
 * @param {Event} e - Evento de formulario.
 */
export function handleAuthSubmit(e) {
    e.preventDefault();
    closeAuthModal();
    if (window.showToast) {
        window.showToast("Se ha iniciado sesión de manera exitosa.");
    }
}
