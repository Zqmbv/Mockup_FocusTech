/**
 * Render del sidebar del carrito, badges y total.
 * El HTML generado se conserva literalmente (incluidos estilos inline y
 * manejadores onclick) para no alterar el renderizado final.
 */

import { getCart } from './cartStore.js';

/**
 * Abre o cierra el sidebar del carrito.
 */
export function toggleCart() {
    const sidebar = document.getElementById('cart-sidebar');
    const overlay = document.getElementById('cart-overlay');
    if (sidebar && overlay) {
        sidebar.classList.toggle('open');
        overlay.classList.toggle('open');
    }
}

/**
 * Actualiza la interfaz del carrito y los badges en cualquier página donde existan.
 */
export function updateCartUI() {
    const cart = getCart();
    const container = document.getElementById('cart-items-container');
    const emptyMsg = document.getElementById('cart-empty-message');
    const badge = document.getElementById('cart-badge');
    const totalPrice = document.getElementById('cart-total-price');

    const totalItems = cart.reduce((acc, item) => acc + item.qty, 0);
    const subtotal = cart.reduce((acc, item) => acc + (item.price * item.qty), 0);

    if (badge) badge.textContent = totalItems;
    if (totalPrice) totalPrice.textContent = `$${subtotal.toFixed(2)}`;

    if (container) {
        if (cart.length === 0) {
            if (emptyMsg) emptyMsg.style.display = 'flex';
            container.innerHTML = '';
        } else {
            if (emptyMsg) emptyMsg.style.display = 'none';
            container.innerHTML = cart.map(item => `
                <div class="cart-item">
                    <img src="${item.img}" alt="${item.title}" class="cart-item-img">
                    <div class="cart-item-details">
                        <h4 class="cart-item-title">${item.title}</h4>
                        <div class="cart-item-price">$${(item.price * item.qty).toFixed(2)}</div>
                        <div class="cart-item-qty-selector">
                            <button class="qty-btn" onclick="updateCartQty(${item.id}, -1)">-</button>
                            <span class="cart-item-qty">${item.qty}</span>
                            <button class="qty-btn" onclick="updateCartQty(${item.id}, 1)">+</button>
                        </div>
                    </div>
                    <button class="cart-item-remove" onclick="removeFromCart(${item.id})">
                        <span class="material-symbols-outlined">delete</span>
                    </button>
                </div>
            `).join('');
        }
    }
}
