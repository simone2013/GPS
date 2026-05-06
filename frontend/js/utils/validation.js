/**
 * Utilitários de validação
 * @module utils/validation
 */

export const validation = {
    /**
     * Valida formato de CEP (00000-000 ou 00000000)
     * @param {string} cep 
     * @returns {boolean}
     */
    isCep(cep) {
        if (!cep) return false;
        const cepRegex = /^[0-9]{5}-?[0-9]{3}$/;
        return cepRegex.test(cep);
    }
};
