/**
 * Constantes compartidas por todo el sitio.
 * Centralizan claves, parámetros financieros y tiempos que antes estaban
 * dispersos en literales dentro de los módulos monolíticos.
 */

export const STORAGE_KEY = 'focus_tech_cart';
export const CART_UPDATED_EVENT = 'cartUpdated';

export const TAX_RATE = 0.16;

export const TOAST_DURATION = 3000;
export const PAYMENT_TOAST_DURATION = 3500;
export const PAYMENT_PROCESSING_DELAY = 1500;

export const CATEGORIES = ['Cámaras', 'Lentes', 'Flashes', 'Drones', 'Accesorios'];

export const DEFAULT_PAYMENT_METHOD = 'visa';
