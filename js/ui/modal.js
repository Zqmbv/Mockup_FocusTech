/**
 * Modales genéricos, autenticación y cierre por backdrop.
 */

/**
 * Abre cualquier modal mediante su ID y bloquea el scroll del body.
 * @param {string} id - ID del elemento modal.
 */
export function openModal(id) {
    const modal = document.getElementById(id);
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

/**
 * Cierra cualquier modal mediante su ID y restaura el scroll del body.
 * @param {string} id - ID del elemento modal.
 */
export function closeModal(id) {
    const modal = document.getElementById(id);
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
}

/**
 * Abre el modal de autenticación ajustando dinámicamente el título.
 * @param {string} mode - Texto para el título del modal.
 */
export function openAuthModal(mode) {
    const authTitle = document.getElementById('auth-title');
    if (authTitle) {
        authTitle.innerText = mode;
    }
    openModal('modal-auth');
}

/**
 * Cierra el modal de autenticación.
 */
export function closeAuthModal() {
    closeModal('modal-auth');
}

// Cierre de modales al hacer clic en el backdrop
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal')) {
        closeModal(e.target.id);
    }
});
