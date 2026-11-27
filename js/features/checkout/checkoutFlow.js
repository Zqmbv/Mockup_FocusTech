/**
 * Flujo de pago: estado de la pasarela, validación y confirmación.
 */

import { DEFAULT_PAYMENT_METHOD, PAYMENT_PROCESSING_DELAY } from '../../core/constants.js';
import { loadCartFromStorage, clearCartFromStorage } from '../../core/storage.js';
import { demoCartProducts } from './demoCart.js';
import { formatMethodLabel } from './paymentMethods.js';
import {
    renderOrderSummary,
    applyPaymentMethod,
    renderInvoice,
    showPaymentToast
} from './checkoutView.js';

let cart = loadCartFromStorage();
let currentMethod = DEFAULT_PAYMENT_METHOD;

document.addEventListener('DOMContentLoaded', () => {
    if (!cart || cart.length === 0) {
        cart = [...demoCartProducts];
        showPaymentToast("Vista previa: Se muestran productos de prueba.");
    }

    renderOrderSummary(cart);
    // Inicializar por defecto Visa desactivando/activando según corresponda
    setPaymentMethod('visa');
});

export function setPaymentMethod(method) {
    currentMethod = method;
    applyPaymentMethod(method);
}

export function processPayment(e) {
    if (e) e.preventDefault();

    if (cart.length === 0) {
        showPaymentToast("Tu carrito está vacío.");
        return;
    }

    // Validar que los campos requeridos del método activo estén correctamente llenos
    const activeContainer = document.getElementById(`fields-${currentMethod}`);
    if (activeContainer) {
        const requiredInputs = activeContainer.querySelectorAll('input[required], select[required]');
        for (let input of requiredInputs) {
            if (!input.value.trim()) {
                showPaymentToast(`Por favor completa todos los datos requeridos para ${formatMethodLabel(currentMethod)}.`);
                input.focus();
                return;
            }
        }
    }

    const btn = document.getElementById('payButton');
    if (btn) {
        btn.disabled = true;
        btn.innerHTML = `<span class="material-symbols-outlined" style="animation: spin 1s linear infinite;">sync</span> Validando Transacción...`;
    }

    setTimeout(() => {
        if (btn) {
            btn.disabled = false;
            btn.innerHTML = `<span class="material-symbols-outlined">verified_user</span> Confirmar y Pagar`;
        }

        renderInvoice(cart, currentMethod);
    }, PAYMENT_PROCESSING_DELAY);
}

export function finishCheckout() {
    clearCartFromStorage();
    window.location.href = './index.html';
}

export { showPaymentToast as showToast };
