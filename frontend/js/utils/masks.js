/**
 * Utilitários de máscara para inputs
 * @module utils/masks
 */

export const masks = {
    /**
     * Aplica máscara de CEP (00000-000)
     * @param {string} value 
     * @returns {string}
     */
    cep(value) {
        if (!value) return '';
        
        // Remove tudo que não é número
        value = value.replace(/\D/g, '');
        
        // Limita a 8 dígitos
        value = value.substring(0, 8);
        
        // Aplica a formatação: 00000-000
        if (value.length > 5) {
            value = value.replace(/^(\d{5})(\d)/, '$1-$2');
        }
        
        return value;
    }
};

/**
 * Adiciona listener de máscara a um input
 * @param {HTMLElement} input 
 * @param {string} maskType 
 */
export function applyMask(input, maskType) {
    if (!input || !masks[maskType]) return;

    input.addEventListener('input', (e) => {
        const cursorPosition = e.target.selectionStart;
        const previousValue = e.target.value;
        
        e.target.value = masks[maskType](e.target.value);
        
        // Tenta manter a posição do cursor (ajuste simples)
        if (e.target.value.length > previousValue.length && e.target.value[cursorPosition-1] === '-') {
             e.target.setSelectionRange(cursorPosition + 1, cursorPosition + 1);
        }
    });
}
