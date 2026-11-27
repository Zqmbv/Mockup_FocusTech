/**
 * Formulario de captura de leads de la portada.
 */

import { showToast } from '../../ui/toast.js';
import { openModal } from '../../ui/modal.js';
import { downloadAcademicPDF } from './academicPdf.js';

/**
 * Maneja el envío del formulario de captura de leads.
 * @param {Event} event
 */
export function handleLeadSubmit(event) {
    event.preventDefault();

    const nameInput = document.getElementById('lead-name')?.value.trim();
    const emailInput = document.getElementById('lead-email')?.value.trim();

    if (!nameInput || !emailInput) {
        showToast("Por favor complete todos los campos.");
        return;
    }

    downloadAcademicPDF(nameInput);
    openModal('modal-thankyou');
    document.getElementById('leadForm')?.reset();
}
