/**
 * Puente único hacia el objeto window.
 *
 * El HTML usa manejadores inline (onclick / onsubmit / oninput / onchange),
 * por lo que esas funciones deben existir en el ámbito global. Cada entry
 * decide QUÉ expone: la pasarela, por ejemplo, no debe exponer el showToast
 * del carrito porque tiene su propio toast (#paymentToast).
 */

export function exposeGlobals(mapping) {
    Object.assign(window, mapping);
}
