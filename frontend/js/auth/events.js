import { auth } from './auth.js';
import { toast } from '../components/toast.js';

export function setupAuthListeners() {
    console.log('GPS App: Configurando listeners de autenticação...');
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLoginSubmit);
        console.log('GPS App: Listener de submit adicionado ao formulário.');
    } else {
        console.warn('GPS App: Formulário de login não encontrado!');
    }
}

async function handleLoginSubmit(event) {
    event.preventDefault();
    
    const form = event.target;
    const email = form.email.value.trim();
    const password = form.password.value;
    const btn = document.getElementById('login-btn');
    
    // Limpar erros anteriores
    clearErrors();
    
    // Validar campos
    if (!validateForm(email, password)) {
        return;
    }
    
    // Mostrar loading
    setLoading(btn, true);
    
    try {
        // Tentativa de login
        const response = await auth.login(email, password);
        
        toast.success('Login realizado com sucesso!');
        
        // Redirecionar ou mostrar próxima tela
        setTimeout(() => {
            window.dispatchEvent(new CustomEvent('show:cep-modal'));
        }, 500);
        
    } catch (error) {
        handleLoginError(error);
    } finally {
        setLoading(btn, false);
    }
}

function validateForm(email, password) {
    let isValid = true;
    
    // Validar email
    if (!email) {
        showFieldError('email', 'Email é obrigatório');
        isValid = false;
    } else if (!isValidEmail(email)) {
        showFieldError('email', 'Email inválido');
        isValid = false;
    }
    
    // Validar senha
    if (!password) {
        showFieldError('password', 'Senha é obrigatória');
        isValid = false;
    } else if (password.length < 6) {
        showFieldError('password', 'Senha deve ter pelo menos 6 caracteres');
        isValid = false;
    }
    
    return isValid;
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function showFieldError(fieldId, message) {
    const input = document.getElementById(fieldId);
    const errorSpan = document.getElementById(`${fieldId}-error`);
    
    if (input) {
        input.classList.add('input-error');
    }
    
    if (errorSpan) {
        errorSpan.textContent = message;
    }
}

function clearErrors() {
    const inputs = document.querySelectorAll('.input-error');
    const errorMessages = document.querySelectorAll('.error-message');
    
    inputs.forEach(input => input.classList.remove('input-error'));
    errorMessages.forEach(msg => msg.textContent = '');
}

function handleLoginError(error) {
    const message = error.message?.toLowerCase() || '';
    
    if (message.includes('credenciais') || message.includes('invalid') || message.includes('401')) {
        showFieldError('email', 'Email ou senha inválidos');
        showFieldError('password', ' ');
    } else if (message.includes('network') || message.includes('fetch')) {
        toast.error('Erro de conexão. Verifique sua internet.');
    } else {
        toast.error(error.message || 'Erro ao fazer login');
    }
}

function setLoading(btn, isLoading) {
    if (isLoading) {
        btn.classList.add('loading');
        btn.disabled = true;
    } else {
        btn.classList.remove('loading');
        btn.disabled = false;
    }
}
