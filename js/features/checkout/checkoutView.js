/**
 * Render de la pasarela: resumen, campos por método, espejo de tarjeta,
 * factura y toast propio (#paymentToast, 3500 ms).
 */

import { PAYMENT_TOAST_DURATION } from '../../core/constants.js';
import { calculateTotals, formatCurrency } from './pricing.js';
import { formatMethodLabel } from './paymentMethods.js';

export function renderOrderSummary(cart) {
    const container = document.getElementById('summaryItemsContainer');
    const subtotalEl = document.getElementById('subtotalVal');
    const taxEl = document.getElementById('taxVal');
    const totalEl = document.getElementById('totalVal');

    if (!container) return;

    if (!cart || cart.length === 0) {
        container.innerHTML = `
            <div style="text-align: center; padding: 24px; color: var(--text-muted);">
                <span class="material-symbols-outlined" style="font-size: 40px; margin-bottom: 8px;">shopping_basket</span>
                <p style="font-size: 13px; font-weight: 700; color: #fff;">Tu carrito está vacío</p>
                <p style="font-size: 11px; margin-top: 4px;">Agrega productos desde el catálogo para continuar.</p>
            </div>
        `;
        if (subtotalEl) subtotalEl.textContent = "$0.00";
        if (taxEl) taxEl.textContent = "$0.00";
        if (totalEl) totalEl.textContent = "$0.00";
        return;
    }

    const { subtotal, tax, total } = calculateTotals(cart);

    container.innerHTML = cart.map(item => `
        <div class="summary-item">
            <img src="${item.img || item.image || 'https://via.placeholder.com/50'}" alt="${item.title}" class="summary-item-img" onerror="this.src='https://via.placeholder.com/50?text=FocusTech'">
            <div class="summary-item-details">
                <h4 class="summary-item-title">${item.title}</h4>
                <div class="summary-item-qty">Cantidad: ${item.qty} × $${Number(item.price).toFixed(2)}</div>
            </div>
            <div class="summary-item-price">$${(item.price * item.qty).toFixed(2)}</div>
        </div>
    `).join('');

    if (subtotalEl) subtotalEl.textContent = formatCurrency(subtotal);
    if (taxEl) taxEl.textContent = formatCurrency(tax);
    if (totalEl) totalEl.textContent = formatCurrency(total);
}

export function applyPaymentMethod(method) {
    // Cambiar clase activa en tabs
    document.querySelectorAll('.method-btn').forEach(btn => btn.classList.remove('active'));
    const activeBtn = document.getElementById(`method-${method}`);
    if (activeBtn) activeBtn.classList.add('active');

    // Ocultar y desactivar validaciones en contenedores que NO estén activos
    const allFieldContainers = document.querySelectorAll('.payment-fields');
    allFieldContainers.forEach(container => {
        const isSelected = container.id === `fields-${method}`;
        container.style.display = isSelected ? 'block' : 'none';

        // Gestionar dinámicamente el estado 'required' y 'disabled'
        const inputs = container.querySelectorAll('input, select');
        inputs.forEach(input => {
            if (isSelected) {
                input.removeAttribute('disabled');
                input.setAttribute('required', 'required');
            } else {
                input.setAttribute('disabled', 'disabled');
                input.removeAttribute('required');
            }
        });
    });
}

export function updateCCMirror() {
    const nameInput = document.getElementById('cc-name');
    const numInput = document.getElementById('cc-number');
    const expInput = document.getElementById('cc-expiry');

    if (nameInput) document.getElementById('cc-mirror-name').textContent = (nameInput.value || 'Nombre Apellido').toUpperCase();
    if (numInput) document.getElementById('cc-mirror-num').textContent = numInput.value || '•••• •••• •••• ••••';
    if (expInput) document.getElementById('cc-mirror-expiry').textContent = expInput.value || 'MM/YY';
}

export function formatCCNumber() {
    const input = document.getElementById('cc-number');
    if (!input) return;
    let val = input.value.replace(/\D/g, '');
    val = val.replace(/(.{4})/g, '$1 ').trim();
    input.value = val;
}

export function formatCCExpiry() {
    const input = document.getElementById('cc-expiry');
    if (!input) return;
    let val = input.value.replace(/\D/g, '');
    if (val.length >= 2) {
        val = val.substring(0, 2) + '/' + val.substring(2, 4);
    }
    input.value = val;
}

export function renderInvoice(cart, method) {
    const { total } = calculateTotals(cart);

    const itemsHtml = cart.map(i => `
        <div class="invoice-row">
            <span>${i.qty}x ${i.title.length > 22 ? i.title.substring(0, 22) + '...' : i.title}</span>
            <span>$${(i.price * i.qty).toFixed(2)}</span>
        </div>
    `).join('');

    const invoiceDetails = document.getElementById('invoiceDetailsContainer');
    if (invoiceDetails) {
        invoiceDetails.innerHTML = `
            <div class="invoice-header">
                <strong>FOCUSTECH VENEZUELA C.A.</strong><br>
                RIF: J-408990112 | Teléfono: 0414-6123456<br>
                Método: ${formatMethodLabel(method)}<br>
                Fecha: ${new Date().toLocaleDateString('es-ES')} - ${new Date().toLocaleTimeString('es-ES')}
            </div>
            ${itemsHtml}
            <div class="invoice-row total-row">
                <span>TOTAL CANCELADO:</span>
                <span style="color: var(--green-accent);">$${total.toFixed(2)}</span>
            </div>
        `;
    }

    const modal = document.getElementById('invoiceModal');
    if (modal) modal.classList.add('active');
}

export function showPaymentToast(message) {
    const toast = document.getElementById('paymentToast');
    if (toast) {
        toast.textContent = message;
        toast.classList.add('show');
        setTimeout(() => toast.classList.remove('show'), PAYMENT_TOAST_DURATION);
    }
}
