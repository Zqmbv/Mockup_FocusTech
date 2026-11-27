/**
 * Entry de politicas.html: shell + carrito + navegación de políticas.
 */

import { exposeGlobals } from '../core/windowBridge.js';
import { showToast } from '../ui/toast.js';
import { toggleMobileMenu } from '../ui/mobileMenu.js';
import { openModal, closeModal, openAuthModal, closeAuthModal } from '../ui/modal.js';
import { handleAuthSubmit } from '../ui/authForm.js';
import { toggleCart } from '../features/cart/cartView.js';
import { addToCart, updateCartQty, removeFromCart, checkoutCart } from '../features/cart/cartService.js';

// Módulos con efectos secundarios sobre el DOM de políticas
import '../features/policies/anchorAccordion.js';
import '../features/policies/glossaryFilter.js';
import '../features/policies/scrollSpy.js';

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
    handleAuthSubmit
});
