// filepath: frontend/js/components/toast.js
/**
 * Componente Toast (Notificações)
 * @module components/toast
 */

/**
 * Factory de Toast
 */
export const toast = {
    /**
     * Exibe uma notificação toast
     * @param {string} message - Mensagem a exibir
     * @param {string} type - Tipo: 'success', 'error', 'warning', 'info'
     * @param {number} duration - Duração em ms
     */
    show(message, type = 'info', duration = 3000) {
        const container = this.getContainer();
        
        // Criar elemento toast
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        toast.innerHTML = `
            <span class="toast-icon">${this.getIcon(type)}</span>
            <span class="toast-message">${message}</span>
        `;
        
        container.appendChild(toast);
        
        // Animar entrada
        requestAnimationFrame(() => {
            toast.classList.add('show');
        });
        
        // Remover após duração
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 300);
        }, duration);
    },
    
    /**
     * Exibe toast de sucesso
     * @param {string} message 
     */
    success(message) {
        this.show(message, 'success');
    },
    
    /**
     * Exibe toast de erro
     * @param {string} message 
     */
    error(message) {
        this.show(message, 'error', 5000);
    },
    
    /**
     * Exibe toast de aviso
     * @param {string} message 
     */
    warning(message) {
        this.show(message, 'warning', 4000);
    },
    
    /**
     * Exibe toast de informação
     * @param {string} message 
     */
    info(message) {
        this.show(message, 'info');
    },
    
    /**
     * Obtém o container de toasts
     * @returns {HTMLElement}
     */
    getContainer() {
        let container = document.getElementById('toast-container');
        
        if (!container) {
            container = document.createElement('div');
            container.id = 'toast-container';
            container.className = 'toast-container';
            document.body.appendChild(container);
        }
        
        return container;
    },
    
    /**
     * Retorna ícone conforme tipo
     * @param {string} type 
     * @returns {string}
     */
    getIcon(type) {
        const icons = {
            success: '✓',
            error: '✕',
            warning: '⚠',
            info: 'ℹ'
        };
        return icons[type] || icons.info;
    }
};

export default toast;