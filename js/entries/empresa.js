/**
 * Entry de empresa.html: shell + carrito + formulario de contacto.
 */

import { exposeGlobals } from '../core/windowBridge.js';
import { showToast } from '../ui/toast.js';
import { toggleMobileMenu } from '../ui/mobileMenu.js';
import { openModal, closeModal, openAuthModal, closeAuthModal } from '../ui/modal.js';
import { handleAuthSubmit } from '../ui/authForm.js';
import { toggleCart } from '../features/cart/cartView.js';
import { addToCart, updateCartQty, removeFromCart, checkoutCart } from '../features/cart/cartService.js';
import { handleContactSubmit } from '../features/contact/contactForm.js';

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
    handleContactSubmit
});
