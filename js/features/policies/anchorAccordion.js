/* ==========================================================
    LÓGICA DE NAVEGACIÓN Y AUTO-DESPLEGABLE DE ACORDEONES
========================================================== */
document.addEventListener('click', (event) => {
    const anchor = event.target.closest('a[href^="#"]');
    if (!anchor) return;

    const href = anchor.getAttribute('href');
    if (href === '#' || href.length <= 1) return;

    const targetId = href.slice(1);
    const targetElement = document.getElementById(targetId);

    if (targetElement) {
        // Check if target is inside a closed <details> element and open it
        const parentDetails = targetElement.closest('details');
        if (parentDetails && !parentDetails.open) {
            parentDetails.open = true;
        }

        // If the target element itself is a details tag
        if (targetElement.tagName === 'DETAILS' && !targetElement.open) {
            targetElement.open = true;
        }
    }
});
