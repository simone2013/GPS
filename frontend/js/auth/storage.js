// filepath: frontend/js/auth/storage.js
/**
 * Módulo de Armazenamento Seguro
 * @module auth/storage
 */

const TOKEN_KEY = 'gps_token';
const USER_KEY = 'gps_user';
const TOKEN_EXPIRY_KEY = 'gps_token_expiry';

/**
 * Objeto de armazenamento
 */
export const storage = {
    /**
     * Define flag de autenticação (o token real está em HttpOnly cookie)
     * @param {string} token 
     */
    setToken(token) {
        try {
            // Não armazenamos o token real por segurança. 
            // O backend configurou um cookie HttpOnly com o token de acesso.
            // Apenas setamos uma flag para a UI saber que está logada.
            sessionStorage.setItem(TOKEN_KEY, 'true');
            
            // Definir expiração visual (1 hora por padrão)
            const expiry = Date.now() + (1 * 60 * 60 * 1000);
            sessionStorage.setItem(TOKEN_EXPIRY_KEY, expiry.toString());
        } catch (error) {
            console.error('Erro ao armazenar estado da sessão:', error);
        }
    },
    
    /**
     * Verifica flag de autenticação
     * @returns {string|null}
     */
    getToken() {
        try {
            const expiry = sessionStorage.getItem(TOKEN_EXPIRY_KEY);
            
            // Verificar expiração visual
            if (expiry && Date.now() > parseInt(expiry)) {
                this.removeToken();
                return null;
            }
            
            return sessionStorage.getItem(TOKEN_KEY);
        } catch (error) {
            return null;
        }
    },
    
    /**
     * Remove a flag de acesso
     */
    removeToken() {
        sessionStorage.removeItem(TOKEN_KEY);
        sessionStorage.removeItem(TOKEN_EXPIRY_KEY);
    },
    
    /**
     * Verifica se o token é válido
     * @returns {boolean}
     */
    isValidToken() {
        const token = this.getToken();
        return token !== null;
    },
    
    /**
     * Armazena dados do usuário
     * @param {Object} user 
     */
    setUser(user) {
        try {
            sessionStorage.setItem(USER_KEY, JSON.stringify(user));
        } catch (error) {
            console.error('Erro ao armazenar usuário:', error);
        }
    },
    
    /**
     * Obtém dados do usuário
     * @returns {Object|null}
     */
    getUser() {
        try {
            const userData = sessionStorage.getItem(USER_KEY);
            return userData ? JSON.parse(userData) : null;
        } catch (error) {
            return null;
        }
    },
    
    /**
     * Remove dados do usuário
     */
    removeUser() {
        sessionStorage.removeItem(USER_KEY);
    },
    
    /**
     * Limpa todos os dados de autenticação
     */
    clear() {
        this.removeToken();
        this.removeUser();
    }
};

/**
 * NOTA DE SEGURANÇA:
 * 
 * Este módulo utiliza sessionStorage em vez de localStorage por ser mais seguro:
 * - sessionStorage: dados são limbros ao fechar a aba/navegador
 * - Os dados NÃO persistem entre sessões
 * - Menos vulnerável a ataques XSS
 * 
 * Para segurança adicional em produção:
 * - Utilizar httpOnly cookies para o token (configurado no backend)
 * - Implementar refresh token mechanism
 * - Configurar secure flag e SameSite no cookie
 */

export default storage;