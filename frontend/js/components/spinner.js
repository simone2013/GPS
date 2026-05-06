// filepath: frontend/js/components/spinner.js
/**
 * Componente Spinner (Loading)
 * @module components/spinner
 */

/**
 * Factory de Spinner
 */
export const spinner = {
    /**
     * Exibe um spinner de carregamento
     * @param {string} message - Mensagem opcional
     */
    show(message = 'Carregando...') {
        let spinnerEl = document.getElementById('global-spinner');
        
        if (!spinnerEl) {
            spinnerEl = this.createSpinnerElement();
            document.body.appendChild(spinnerEl);
        }
        
        // Atualizar mensagem
        const messageEl = spinnerEl.querySelector('.spinner-message');
        if (messageEl) {
            messageEl.textContent = message;
        }
        
        // Mostrar spinner
        spinnerEl.classList.remove('hidden');
    },
    
    /**
     * Oculta o spinner
     */
    hide() {
        const spinnerEl = document.getElementById('global-spinner');
        if (spinnerEl) {
            spinnerEl.classList.add('hidden');
        }
    },
    
    /**
     * Cria o elemento do spinner
     * @returns {HTMLElement}
     */
    createSpinnerElement() {
        const spinner = document.createElement('div');
        spinner.id = 'global-spinner';
        spinner.className = 'spinner-overlay hidden';
        spinner.innerHTML = `
            <div class="spinner-container">
                <div class="spinner"></div>
                <p class="spinner-message">Carregando...</p>
            </div>
        `;
        
        return spinner;
    }
};

export default spinner;