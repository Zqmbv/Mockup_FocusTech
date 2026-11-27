/** Eventos globales del dominio. */

import { CART_UPDATED_EVENT } from './constants.js';

export function dispatchCartUpdated() {
    window.dispatchEvent(new CustomEvent(CART_UPDATED_EVENT));
}
