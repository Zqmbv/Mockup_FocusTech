/**
 * Fachada pública del carrito.
 * Orquesta estado (cartStore), render (cartView), persistencia y notificaciones.
 */

import { STORAGE_KEY } from '../../core/constants.js';
import { saveCartToStorage } from '../../core/storage.js';
import { dispatchCartUpdated } from '../../core/events.js';
import { showToast } from '../../ui/toast.js';
import { getCart, replaceCart, addItem, changeQty, removeItem } from './cartStore.js';
import { updateCartUI } from './cartView.js';

/**
 * Guarda el carrito actual en localStorage y notifica los cambios.
 */
export function saveCart() {
    saveCartToStorage(getCart());
    dispatchCartUpdated();
}

/**
 * Agrega un producto al carrito verificando stock.
 */
export function addToCart(productId, qty = 1) {
    const result = addItem(productId, qty);

    if (result.status === 'stock-limit') {
        showToast(`Stock máximo alcanzado (${result.product.stock} disponibles)`);
        return;
    }

    if (result.status !== 'added') return;

    saveCart();
    updateCartUI();
    showToast(`${result.product.title} añadido al carrito`);
}

/**
 * Actualiza la cantidad de un producto existente.
 */
export function updateCartQty(productId, delta) {
    const result = changeQty(productId, delta);

    if (result.status === 'missing') return;

    if (result.status === 'stock-limit') {
        showToast(`Máximo de stock disponible: ${result.product.stock}`);
        return;
    }

    saveCart();
    updateCartUI();
}

/**
 * Elimina un producto del carrito.
 */
export function removeFromCart(productId) {
    removeItem(productId);
    saveCart();
    updateCartUI();
    showToast('Producto eliminado del carrito');
}

/**
 * Redirige a la pasarela de pago.
 */
export function checkoutCart() {
    if (getCart().length === 0) {
        showToast('Tu carrito está vacío');
        return;
    }
    window.location.href = "pasarela_pago.html";
}

// Eventos de sincronización entre pestañas y carga de DOM
window.addEventListener('storage', (e) => {
    if (e.key === STORAGE_KEY) {
        replaceCart(JSON.parse(e.newValue) || []);
        updateCartUI();
    }
});

document.addEventListener('DOMContentLoaded', () => {
    updateCartUI();
});
