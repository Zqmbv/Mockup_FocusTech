/**
 * Cálculos monetarios de la pasarela.
 */

import { TAX_RATE } from '../../core/constants.js';

export function calculateTotals(cart) {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    const tax = subtotal * TAX_RATE;
    const total = subtotal + tax;
    return { subtotal, tax, total };
}

export function formatCurrency(value) {
    return `$${value.toFixed(2)}`;
}
