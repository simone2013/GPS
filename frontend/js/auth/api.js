// filepath: frontend/js/auth/api.js
/**
 * API de Autenticação
 * @module auth/api
 */

const API_URL = 'http://localhost:8000/api';

/**
 * Realiza chamada para endpoint de login
 * @param {string} email 
 * @param {string} password 
 * @returns {Promise<Object>}
 */
export async function login(email, password) {
    const formData = new URLSearchParams();
    formData.append('username', email);
    formData.append('password', password);
    
    const response = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded'
        },
        body: formData,
        credentials: 'include' // Importante para cookies
    });
    
    if (!response.ok) {
        const error = await response.json().catch(() => ({}));
        throw new Error(error.detail || 'Erro ao fazer login');
    }
    
    return response.json();
}

/**
 * Realiza chamada para endpoint de registro
 * @param {Object} userData 
 * @returns {Promise<Object>}
 */
export async function register(userData) {
    const response = await fetch(`${API_URL}/auth/register`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(userData),
        credentials: 'include'
    });
    
    if (!response.ok) {
        const error = await response.json().catch(() => ({}));
        throw new Error(error.detail || 'Erro ao criar conta');
    }
    
    return response.json();
}

/**
 * Realiza chamada para endpoint de refresh token
 * @returns {Promise<Object>}
 */
export async function refresh() {
    const response = await fetch(`${API_URL}/auth/refresh`, {
        method: 'POST',
        credentials: 'include'
    });
    
    if (!response.ok) {
        throw new Error('Token expirado');
    }
    
    return response.json();
}

/**
 * Realiza chamada para endpoint de logout
 * @returns {Promise<Object>}
 */
export async function logout() {
    const response = await fetch(`${API_URL}/auth/logout`, {
        method: 'POST',
        credentials: 'include'
    });
    
    return response.json().catch(() => ({}));
}

export default {
    login,
    register,
    refresh,
    logout
};