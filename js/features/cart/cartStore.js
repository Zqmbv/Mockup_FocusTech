/**
 * Estado del carrito y operaciones puras sobre él.
 * No toca el DOM ni muestra mensajes: esas responsabilidades están en
 * cartView.js y cartService.js respectivamente.
 */

import { productsDatabase } from '../../data/index.js';
import { loadCartFromStorage } from '../../core/storage.js';

// Estado global del carrito sincronizado con localStorage
let cart = loadCartFromStorage();

export function getCart() {
    return cart;
}

function findProduct(productId) {
    return productsDatabase.find(p => p.id === productId);
}

/**
 * Reemplaza el carrito completo (usado por la sincronización entre pestañas).
 */
export function replaceCart(nextCart) {
    cart = nextCart;
}

/**
 * Agrega unidades verificando stock.
 * @returns {{status: string, product?: object}} Resultado de la operación.
 */
export function addItem(productId, qty = 1) {
    const product = findProduct(productId);
    if (!product || product.stock <= 0) return { status: 'unavailable' };

    const existingItem = cart.find(item => item.id === productId);
    const currentQty = existingItem ? existingItem.qty : 0;

    if (currentQty + qty > product.stock) {
        return { status: 'stock-limit', product };
    }

    if (existingItem) {
        existingItem.qty += qty;
    } else {
        cart.push({ ...product, qty });
    }

    return { status: 'added', product };
}

/**
 * Ajusta la cantidad de un producto existente.
 * @returns {{status: string, product?: object}} Resultado de la operación.
 */
export function changeQty(productId, delta) {
    const item = cart.find(i => i.id === productId);
    if (!item) return { status: 'missing' };

    const product = findProduct(productId);
    const newQty = item.qty + delta;

    if (newQty <= 0) {
        cart = cart.filter(i => i.id !== productId);
        return { status: 'changed' };
    } else if (newQty <= product.stock) {
        item.qty = newQty;
        return { status: 'changed' };
    }

    return { status: 'stock-limit', product };
}

/**
 * Elimina un producto del carrito.
 */
export function removeItem(productId) {
    cart = cart.filter(item => item.id !== productId);
}
