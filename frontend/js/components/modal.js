// filepath: frontend/js/components/modal.js
/**
 * Componente Modal
 * @module components/modal
 */

/**
 * Factory de Modal
 */
export const modal = {
    /**
     * Exibe um modal com título e conteúdo
     * @param {string} title - Título do modal
     * @param {string} content - HTML do conteúdo
     * @param {Array} buttons - Array de botões [{text, class, onClick, close}]
     */
    show(title, content, buttons = []) {
        // Criar modal se não existir
        let modalEl = document.getElementById('custom-modal');
        
        if (!modalEl) {
            modalEl = this.createModalElement();
            document.body.appendChild(modalEl);
        }
        
        // Preencher conteúdo
        const titleEl = modalEl.querySelector('.modal-title');
        const contentEl = modalEl.querySelector('.modal-content');
        const buttonsEl = modalEl.querySelector('.modal-buttons');
        
        titleEl.textContent = title;
        contentEl.innerHTML = content;
        
        // Criar botões
        buttonsEl.innerHTML = '';
        buttons.forEach(btn => {
            const button = document.createElement('button');
            if (btn.id) button.id = btn.id;
            button.className = btn.class || 'btn btn-primary';
            button.textContent = btn.text;
            button.onclick = () => {
                if (btn.onClick) btn.onClick();
                if (btn.close !== false) this.hide();
            };
            buttonsEl.appendChild(button);
        });
        
        // Mostrar modal
        modalEl.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
        
        // Fechar ao clicar no backdrop
        const backdrop = modalEl.querySelector('.modal-backdrop');
        backdrop.onclick = (e) => {
            if (e.target === backdrop) this.hide();
        };
    },
    
    /**
     * Oculta o modal
     */
    hide() {
        const modalEl = document.getElementById('custom-modal');
        if (modalEl) {
            modalEl.classList.add('hidden');
            document.body.style.overflow = '';
        }
    },
    
    /**
     * Exibe modal de confirmação
     * @param {string} message - Mensagem de confirmação
     * @param {Function} onConfirm - Callback para confirmação
     */
    confirm(message, onConfirm) {
        this.show('Confirmar', `<p class="confirm-message">${message}</p>`, [
            { 
                text: 'Cancelar', 
                class: 'btn btn-secondary', 
                onClick: () => {} 
            },
            { 
                text: 'Confirmar', 
                class: 'btn btn-danger', 
                onClick: onConfirm 
            }
        ]);
    },
    
    /**
     * Cria o elemento do modal
     * @returns {HTMLElement}
     */
    createModalElement() {
        const modal = document.createElement('div');
        modal.id = 'custom-modal';
        modal.className = 'modal hidden';
        modal.innerHTML = `
            <div class="modal-backdrop"></div>
            <div class="modal-container">
                <button class="modal-close" aria-label="Fechar">&times;</button>
                <h2 class="modal-title"></h2>
                <div class="modal-content"></div>
                <div class="modal-buttons"></div>
            </div>
        `;
        
        // Adicionar event listener para botão de fechar
        modal.querySelector('.modal-close').onclick = () => this.hide();
        
        return modal;
    }
};

export default modal;