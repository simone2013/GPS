// filepath: frontend/js/app.js
/**
 * GPS - Application Entry Point
 * @module app
 */

import { auth } from './auth/auth.js';
import { setupAuthListeners } from './auth/events.js';
import { modal } from './components/modal.js';
import { toast } from './components/toast.js';
import { spinner } from './components/spinner.js';
import { applyMask } from './utils/masks.js';
import { validation } from './utils/validation.js';
import { cepService } from './services/cepService.js';
import { mapService } from './services/mapService.js';

/**
 * Configuração global da aplicação
 */
const config = {
    API_URL: 'http://localhost:8000/api',
    TOKEN_KEY: 'gps_token',
    USER_KEY: 'gps_user',
    TOKEN_EXPIRY: 3600 // 1 hora em segundos
};

console.log('GPS App: Carregando módulos...');

/**
 * Inicialização da aplicação
 */
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
} else {
    initApp();
}

/**
 * Função principal de inicialização
 */
function initApp() {
    // Configurar event listeners globais
    setupGlobalListeners();

    // Verificar autenticação ao iniciar
    if (auth.isAuthenticated()) {
        showMainApp();
    } else {
        showLogin();
    }
}

/**
 * Configura listeners globais
 */
function setupGlobalListeners() {
    setupAuthListeners();
    
    // Listener para o evento customizado disparado após login
    window.addEventListener('show:cep-modal', () => {
        showMainApp();
        showCepModal();
    });

    // Botão de logout
    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', async (e) => {
            e.preventDefault();
            try {
                await auth.logout();
                showLogin();
                toast.success('Sessão encerrada');
            } catch (error) {
                toast.error('Erro ao sair');
            }
        });
    }

    // Botão para Alterar CEP
    const changeCepBtn = document.getElementById('change-cep-btn');
    if (changeCepBtn) {
        changeCepBtn.addEventListener('click', (e) => {
            e.preventDefault();
            showCepModal();
        });
    }
}

/**
 * Exibe tela de login
 */
function showLogin() {
    const loginScreen = document.getElementById('login-screen');
    const mainApp = document.getElementById('main-app');
    
    if (loginScreen) loginScreen.classList.remove('hidden');
    if (mainApp) mainApp.classList.add('hidden');
}

/**
 * Exibe aplicação principal
 */
function showMainApp() {
    const loginScreen = document.getElementById('login-screen');
    const mainApp = document.getElementById('main-app');
    const userEmailEl = document.getElementById('user-display-email');
    
    if (loginScreen) loginScreen.classList.add('hidden');
    if (mainApp) mainApp.classList.remove('hidden');
    
    // Exibir email do usuário
    const user = auth.getCurrentUser();
    if (user && userEmailEl) {
        userEmailEl.textContent = user.email || user.sub || 'Usuário';
    }

    // Gerenciar tempo de sessão ativo
    const sessionTimeEl = document.getElementById('session-time');
    if (sessionTimeEl) {
        // Obter data de expiração real ou definir 1 hora no futuro (simulada)
        let expiryStr = sessionStorage.getItem('gps_token_expiry');
        let expiryTime = expiryStr ? parseInt(expiryStr) : Date.now() + (3600 * 1000);

        const updateTimer = () => {
            const now = Date.now();
            const diff = expiryTime - now;

            if (diff <= 0) {
                sessionTimeEl.textContent = 'Expirada';
                clearInterval(window.sessionInterval);
                // Pode chamar logout aqui opcionalmente
                return;
            }

            const totalSeconds = Math.floor(diff / 1000);
            const minutes = Math.floor(totalSeconds / 60);
            const seconds = totalSeconds % 60;
            sessionTimeEl.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        };

        // Limpar intervalo anterior se houver
        if (window.sessionInterval) {
            clearInterval(window.sessionInterval);
        }
        
        updateTimer(); // chamada inicial
        window.sessionInterval = setInterval(updateTimer, 1000);
    }
}

/**
 * Exibe modal de CEP
 */
function showCepModal() {
    const content = `
        <div class="cep-modal-container">
            <p class="modal-description">Informe seu CEP para localizarmos os serviços mais próximos de você.</p>
            <div class="form-group">
                <label for="cep-input">CEP</label>
                <div class="input-with-button">
                    <input 
                        type="text" 
                        id="cep-input" 
                        name="cep" 
                        placeholder="00000-000" 
                        maxlength="9"
                        autocomplete="postal-code"
                    >
                    <button id="btn-buscar-cep" class="btn btn-secondary">Buscar</button>
                </div>
                <span class="error-message" id="cep-error"></span>
            </div>

            <div id="address-details" class="address-details hidden">
                <div class="form-group">
                    <label>Logradouro</label>
                    <input type="text" id="display-logradouro" readonly class="input-readonly">
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label>Bairro</label>
                        <input type="text" id="display-bairro" readonly class="input-readonly">
                    </div>
                    <div class="form-group">
                        <label>Cidade/UF</label>
                        <input type="text" id="display-cidade-uf" readonly class="input-readonly">
                    </div>
                </div>
            </div>

            <div id="cep-map-container" class="map-wrapper hidden">
                <div id="map-display" class="map-display"></div>
            </div>
        </div>
    `;

    modal.show('Informe seu CEP', content, [
        {
            text: 'Confirmar Endereço',
            id: 'btn-confirmar-cep',
            class: 'btn btn-primary btn-full hidden',
            onClick: () => {
                toast.success('Endereço confirmado!');
                modal.hide();
            }
        }
    ]);

    // Aplicar máscara e focar
    const cepInput = document.getElementById('cep-input');
    const btnBuscar = document.getElementById('btn-buscar-cep');
    const btnConfirmar = document.getElementById('btn-confirmar-cep');
    const addressDetails = document.getElementById('address-details');

    if (cepInput) {
        applyMask(cepInput, 'cep');
        cepInput.focus();

        // Inicializar mapa com coordenadas padrão (escondido)
        mapService.init('map-display', [0, 0], 2);

        // Permitir buscar ao apertar Enter
        cepInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') btnBuscar.click();
        });
    }

    if (btnBuscar) {
        btnBuscar.onclick = () => {
            const errorSpan = document.getElementById('cep-error');
            const cep = cepInput.value.trim();

            // Limpar estados anteriores
            if (errorSpan) errorSpan.textContent = '';
            if (cepInput) cepInput.classList.remove('input-error');
            if (addressDetails) addressDetails.classList.add('hidden');
            if (btnConfirmar) btnConfirmar.classList.add('hidden');

            if (!validation.isCep(cep)) {
                errorSpan.textContent = validation.isCep(cep) ? '' : 'Formato de CEP inválido';
                if (!cep) errorSpan.textContent = 'CEP obrigatório';
                cepInput.classList.add('input-error');
                return;
            }

            // Iniciar loading
            btnBuscar.disabled = true;
            btnBuscar.textContent = '...';

            cepService.fetchAddress(cep)
                .then(address => {
                    // Preencher campos
                    document.getElementById('display-logradouro').value = address.logradouro;
                    document.getElementById('display-bairro').value = address.bairro;
                    document.getElementById('display-cidade-uf').value = `${address.localidade} - ${address.uf}`;
                    
                    // Mostrar detalhes e botão de confirmação
                    const mapContainer = document.getElementById('cep-map-container');
                    addressDetails.classList.remove('hidden');
                    if (mapContainer) {
                        mapContainer.classList.remove('hidden');
                        mapService.invalidateSize(); 
                        
                        // Buscar coordenadas e atualizar mapa
                        cepService.fetchCoordinates(address.logradouro, address.localidade, address.uf)
                            .then(coords => {
                                mapService.updateLocation(coords.lat, coords.lng, address.logradouro);
                            })
                            .catch(geoError => {
                                console.warn('Não foi possível geocodificar o endereço:', geoError);
                                // Fallback: Informar o usuário mas permitir continuar
                                toast.warning('Endereço localizado, mas o mapa não está disponível para esta região.');
                                if (mapContainer) mapContainer.classList.add('hidden');
                            });
                    }
                    btnConfirmar.classList.remove('hidden');
                    
                    toast.success('Endereço localizado!');
                })
                .catch(error => {
                    errorSpan.textContent = error.message === 'CEP não encontrado' 
                        ? 'CEP não localizado.' 
                        : 'Erro de conexão.';
                    cepInput.classList.add('input-error');
                })
                .finally(() => {
                    btnBuscar.disabled = false;
                    btnBuscar.textContent = 'Buscar';
                });
        };
    }
}

// Exportar config para uso em outros módulos
export { config };
export default {
    config,
    initApp,
    showLogin,
    showCepModal,
    showMainApp
};