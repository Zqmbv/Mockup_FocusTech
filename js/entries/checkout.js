/**
 * Entry de pasarela_pago.html.
 * No importa el shell ni el carrito: esta página tiene su propio toast y
 * sus propios estilos, por lo que exponer showToast del carrito rompería
 * las notificaciones de pago.
 */

import { exposeGlobals } from '../core/windowBridge.js';
import { renderOrderSummary } from '../features/checkout/checkoutView.js';
import {
    setPaymentMethod,
    processPayment,
    finishCheckout,
    showToast
} from '../features/checkout/checkoutFlow.js';
import {
    updateCCMirror,
    formatCCNumber,
    formatCCExpiry
} from '../features/checkout/checkoutView.js';

exposeGlobals({
    renderOrderSummary,
    setPaymentMethod,
    updateCCMirror,
    formatCCNumber,
    formatCCExpiry,
    processPayment,
    showToast,
    finishCheckout
});
