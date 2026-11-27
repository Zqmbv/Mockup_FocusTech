/**
 * Modal de detalle de producto y selector de cantidad.
 */

import { productsDatabase } from '../../data/index.js';
import { addToCart } from '../cart/cartService.js';

let activeDetailProduct = null;
let activeDetailQty = 1;

export function openProductDetailModal(productId) {
    const product = productsDatabase.find(p => p.id === productId);
    if (!product) return;

    activeDetailProduct = product;
    activeDetailQty = 1;

    document.getElementById('detail-modal-header-title').textContent = product.title;
    document.getElementById('detail-title').textContent = product.title;
    document.getElementById('detail-category').textContent = product.category;
    document.getElementById('detail-price').textContent = `$${product.price.toFixed(2)}`;
    document.getElementById('detail-description').textContent = product.description;
    document.getElementById('detail-image').src = product.img;
    document.getElementById('detail-qty-value').textContent = activeDetailQty;

    const badge = document.getElementById('detail-badge');
    if (product.tag) {
        badge.style.display = 'inline-block';
        badge.textContent = product.tag;
    } else {
        badge.style.display = 'none';
    }

    const stockBadge = document.getElementById('detail-stock-badge');
    if (product.stock === 0) {
        stockBadge.className = 'stock-badge out-stock';
        stockBadge.textContent = 'AGOTADO';
    } else if (product.stock <= 3) {
        stockBadge.className = 'stock-badge low-stock';
        stockBadge.textContent = `¡ÚLTIMAS ${product.stock} UNIDADES!`;
    } else {
        stockBadge.className = 'stock-badge high-stock';
        stockBadge.textContent = `${product.stock} DISPONIBLES`;
    }

    const specsList = document.getElementById('detail-specs');
    specsList.innerHTML = product.specs.map(s => `<li>${s}</li>`).join('');

    const addBtn = document.getElementById('detail-add-to-cart-btn');
    addBtn.disabled = product.stock <= 0;

    document.getElementById('modal-product-detail').classList.add('active');
}

export function closeProductDetailModal(e) {
    if (!e || e.target.id === 'modal-product-detail' || e.target.closest('.modal-close')) {
        document.getElementById('modal-product-detail').classList.remove('active');
    }
}

export function adjustDetailQty(delta) {
    if (!activeDetailProduct || activeDetailProduct.stock <= 0) return;
    const newQty = activeDetailQty + delta;
    if (newQty >= 1 && newQty <= activeDetailProduct.stock) {
        activeDetailQty = newQty;
        document.getElementById('detail-qty-value').textContent = activeDetailQty;
    }
}

export function addActiveProductToCart() {
    if (activeDetailProduct) {
        addToCart(activeDetailProduct.id, activeDetailQty);
        closeProductDetailModal(null);
    }
}
