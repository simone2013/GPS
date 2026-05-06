// filepath: frontend/js/auth/auth.js
/**
 * Módulo de Autenticação
 * @module auth
 */

import api from './api.js';
import { storage } from './storage.js';

/**
 * Objeto de autenticação
 */
export const auth = {
    /**
     * Realiza login do usuário
     * @param {string} email 
     * @param {string} password 
     * @returns {Promise<Object>}
     */
    async login(email, password) {
        const data = await api.login(email, password);
        
        // Armazenar token e informações do usuário
        storage.setToken(data.access_token);
        
        // Se a API não retornar o objeto user completo, montamos um básico
        const userData = data.user || { email: email, role: data.role };
        storage.setUser(userData);
        
        return data;
    },
    
    /**
     * Realiza logout do usuário
     */
    async logout() {
        try {
            await api.logout();
        } catch (e) {
            console.error('Erro ao fazer logout na API', e);
        }
        storage.clear();
        // Removido window.location.href para permitir transição de telas via JS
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
     * Atualiza dados do usuário
     * @param {Object} userData 
     */
    updateUser(userData) {
        storage.setUser(userData);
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
    }
};

export default auth;