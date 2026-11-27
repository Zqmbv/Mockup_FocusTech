/**
 * Comportamiento responsivo del menú móvil.
 */

/**
 * Alterna la visibilidad del menú móvil.
 */
export function toggleMobileMenu() {
    const menu = document.getElementById('mobile-menu');
    if (!menu) return;

    const isHidden = menu.style.display === 'none' || !menu.style.display;
    menu.style.display = isHidden ? 'flex' : 'none';
}

// Escuchador de medios: Si la pantalla supera los 1200px (75rem), desactiva y resetea el menú móvil
const mediaQueryDesktop = window.matchMedia('(min-width: 67rem)');

function handleResponsiveMenu(e) {
    if (e.matches) {
        const menu = document.getElementById('mobile-menu');
        if (menu) {
            menu.style.display = 'none'; // Desactiva la vista móvil
            menu.removeAttribute('style'); // Remueve estilos inline para evitar conflictos futuros
        }
    }
}

// Ejecución al cambiar el tamaño de ventana y comprobación inicial
mediaQueryDesktop.addEventListener('change', handleResponsiveMenu);
