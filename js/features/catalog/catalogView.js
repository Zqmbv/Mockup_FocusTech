/**
 * Vista y control del catálogo: estado de filtros, render de tarjetas y
 * actualización de contadores. Las cadenas HTML se mantienen literales.
 */

import { CATEGORIES } from '../../core/constants.js';
import { productsDatabase } from '../../data/index.js';
import { filterProducts, applySort, countByCategory } from './filters.js';

let activeCategory = 'Todos';
let searchQuery = '';
let currentSort = 'popular';

document.addEventListener('DOMContentLoaded', () => {
    updateCategoryQuantities();
    renderCatalog();
});

export function updateCategoryQuantities() {
    CATEGORIES.forEach(cat => {
        const count = countByCategory(productsDatabase, cat);
        const items = document.querySelectorAll('.filter-item');
        items.forEach(item => {
            if (item.textContent.includes(cat)) {
                const badge = item.querySelector('.category-quantity');
                if (badge) badge.textContent = count;
            }
        });
    });
}

export function renderCatalog() {
    const container = document.getElementById('catalog-products-container');
    if (!container) return;

    let filtered = filterProducts(productsDatabase, activeCategory, searchQuery);
    filtered = applySort(filtered, currentSort);

    document.getElementById('displayed-count').textContent = filtered.length;
    document.getElementById('total-count').textContent = productsDatabase.length;

    if (filtered.length === 0) {
        container.innerHTML = `
            <div style="grid-column: 1 / -1; text-align: center; padding: 50px 20px; color: var(--text-gray);">
                <span class="material-symbols-outlined" style="font-size: 64px; margin-bottom: 10px;">search_off</span>
                <h3>No se encontraron productos</h3>
                <p style="font-size: 13px; margin-top: 5px;">Intenta cambiar el término de búsqueda o selecciona otra categoría.</p>
            </div>`;
        return;
    }

    container.innerHTML = filtered.map(product => {
        const isOutOfStock = product.stock <= 0;
        let stockBadgeClass = 'high-stock';
        let stockBadgeText = `${product.stock} DISPONIBLES`;

        if (product.stock === 0) {
            stockBadgeClass = 'out-stock';
            stockBadgeText = 'AGOTADO';
        } else if (product.stock <= 3) {
            stockBadgeClass = 'low-stock';
            stockBadgeText = `¡ÚLTIMAS ${product.stock} UNIDADES!`;
        }

        return `
            <article class="catalog-product-card ${isOutOfStock ? 'out-of-stock' : ''}" onclick="openProductDetailModal(${product.id})">
                <div class="catalog-img-wrapper">
                    ${product.tag ? `<span class="catalog-tag ${product.tag === 'NUEVO' ? 'new' : ''}">${product.tag}</span>` : ''}
                    <img src="${product.img}" alt="${product.title}" class="catalog-product-img" onerror="this.src='https://via.placeholder.com/200x200?text=FocusTech'">
                </div>
                <div class="catalog-product-meta">
                    <span class="catalog-product-category">${product.category}</span>
                    <h3 class="catalog-product-title">${product.title}</h3>
                    <div class="stock-badge ${stockBadgeClass}">${stockBadgeText}</div>
                    <div class="catalog-price-row">
                        <span class="catalog-product-price">$${product.price.toFixed(2)}</span>
                        <button type="button" class="catalog-btn-add" ${isOutOfStock ? 'disabled' : ''} onclick="event.stopPropagation(); addToCart(${product.id}, 1)" title="Añadir al carrito">
                            <span class="material-symbols-outlined" style="font-size: 20px;">shopping_cart</span>
                        </button>
                    </div>
                </div>
            </article>
        `;
    }).join('');
}

export function selectCategory(category, element) {
    activeCategory = category;
    document.querySelectorAll('.filter-item').forEach(el => el.classList.remove('active'));
    if (element) element.classList.add('active');
    renderCatalog();
}

export function handleCatalogSearch(value) {
    searchQuery = value.trim();
    const clearBtn = document.getElementById('catalog-search-clear');
    if (clearBtn) clearBtn.style.display = searchQuery.length > 0 ? 'flex' : 'none';
    renderCatalog();
}

export function clearCatalogSearch() {
    const input = document.getElementById('catalog-search-input');
    if (input) input.value = '';
    searchQuery = '';
    const clearBtn = document.getElementById('catalog-search-clear');
    if (clearBtn) clearBtn.style.display = 'none';
    renderCatalog();
}

export function sortProducts(val) {
    currentSort = val;
    renderCatalog();
}
