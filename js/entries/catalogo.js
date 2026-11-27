/**
 * Entry de catalogo.html: shell + carrito + catálogo.
 */

import { exposeGlobals } from '../core/windowBridge.js';
import { showToast } from '../ui/toast.js';
import { toggleMobileMenu } from '../ui/mobileMenu.js';
import { openModal, closeModal, openAuthModal, closeAuthModal } from '../ui/modal.js';
import { handleAuthSubmit } from '../ui/authForm.js';
import { toggleCart } from '../features/cart/cartView.js';
import { addToCart, updateCartQty, removeFromCart, checkoutCart } from '../features/cart/cartService.js';
import {
    updateCategoryQuantities,
    renderCatalog,
    selectCategory,
    handleCatalogSearch,
    clearCatalogSearch,
    sortProducts
} from '../features/catalog/catalogView.js';
import {
    openProductDetailModal,
    closeProductDetailModal,
    adjustDetailQty,
    addActiveProductToCart
} from '../features/catalog/productDetail.js';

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
    updateCategoryQuantities,
    renderCatalog,
    selectCategory,
    handleCatalogSearch,
    clearCatalogSearch,
    sortProducts,
    openProductDetailModal,
    closeProductDetailModal,
    adjustDetailQty,
    addActiveProductToCart
});
