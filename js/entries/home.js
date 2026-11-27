/**
 * Entry de index.html: shell + carrito + captura de leads.
 * Orden de evaluación: core → ui → features → bridge.
 */

import { exposeGlobals } from '../core/windowBridge.js';
import { showToast } from '../ui/toast.js';
import { toggleMobileMenu } from '../ui/mobileMenu.js';
import { openModal, closeModal, openAuthModal, closeAuthModal } from '../ui/modal.js';
import { handleAuthSubmit } from '../ui/authForm.js';
import { toggleCart } from '../features/cart/cartView.js';
import { addToCart, updateCartQty, removeFromCart, checkoutCart } from '../features/cart/cartService.js';
import { handleLeadSubmit } from '../features/leads/leadForm.js';
import { downloadAcademicPDF } from '../features/leads/academicPdf.js';

exposeGlobals({
    toggleCart,
    addToCart,
    updateCartQty,
    removeFromCart,
    checkoutCart,
    showToast,
    toggleMobileMenu,
    openModal,
    closeModal,
    openAuthModal,
    closeAuthModal,
    handleAuthSubmit,
    handleLeadSubmit,
    downloadAcademicPDF
});
