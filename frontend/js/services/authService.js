// filepath: frontend/js/services/authService.js
/**
 * Serviço de Autenticação
 * @module services/authService
 */

import { api } from '../auth/api.js';
import { storage } from '../auth/storage.js';

/**
 * Serviço de autenticação
 */
export const authService = {
    /**
     * Realiza login do usuário
     * @param {string} email 
     * @param {string} password 
     * @returns {Promise<Object>}
     */
    async login(email, password) {
        const data = await api.login(email, password);
        
        // Armazenar token e usuário
        storage.setToken(data.access_token);
        storage.setUser(data.user);
        
        return data;
    },
    
    /**
     * Realiza logout do usuário
     */
    logout() {
        api.logout();
        storage.clear();
        window.location.href = '/';
    },
    
    /**
     * Verifica se usuário está autenticado
     * @returns {boolean}
     */
    isAuthenticated() {
        return storage.isValidToken();
    },
    
    /**
     * Obtém o usuário atual
     * @returns {Object|null}
     */
    getCurrentUser() {
        return storage.getUser();
    },
    
    /**
     * Obtém o token de acesso
     * @returns {string|null}
     */
    getToken() {
        return storage.getToken();
    },
    
    /**
     * Renova o token de acesso
     * @returns {Promise<boolean>}
     */
    async refreshToken() {
        try {
            const data = await api.refresh();
            storage.setToken(data.access_token);
            return true;
        } catch (error) {
            this.logout();
            return false;
        }
    },
    
    /**
     * Registra novo usuário
     * @param {Object} userData 
     * @returns {Promise<Object>}
     */
    async register(userData) {
        return await api.register(userData);
    }
};

export default authService;