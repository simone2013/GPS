/**
 * Serviço de gerenciamento do Mapa (Leaflet)
 * @module services/mapService
 */

let map = null;
let marker = null;

export const mapService = {
    /**
     * Inicializa o mapa em um elemento específico
     * @param {string} elementId - ID do container do mapa
     * @param {Array} coords - [lat, lng] iniciais
     * @param {number} zoom - Nível de zoom inicial
     */
    init(elementId, coords = [0, 0], zoom = 13) {
        // Corrigir problema de ícones do Leaflet que as vezes somem
        delete L.Icon.Default.prototype._getIconUrl;
        L.Icon.Default.mergeOptions({
            iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
            iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
            shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
        });

        // Se já existe um mapa, removemos para evitar conflitos de re-inicialização
        if (map) {
            map.remove();
            marker = null; // IMPORTANTE: Resetar o marcador ao remover o mapa
        }

        const container = document.getElementById(elementId);
        if (!container) {
            console.error(`Container de mapa ${elementId} não encontrado.`);
            return;
        }

        // Criar o mapa
        map = L.map(elementId).setView(coords, zoom);

        // Definir Camada de Ruas (OpenStreetMap)
        const streets = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '&copy; OpenStreetMap contributors'
        });

        // Definir Camada de Satélite (Esri World Imagery)
        const satellite = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
            attribution: 'Tiles &copy; Esri &mdash; Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EBP, and the GIS User Community'
        });

        // Adicionar a camada padrão
        streets.addTo(map);

        // Criar controle de camadas (Alternar entre Rua e Satélite)
        const baseMaps = {
            "Mapa de Ruas": streets,
            "Satélite": satellite
        };
        L.control.layers(baseMaps).addTo(map);

        // Adicionar controle de escala (Régua)
        L.control.scale({ imperial: false }).addTo(map);

        return map;
    },

    /**
     * Atualiza a posição do mapa e adiciona/move o marcador
     * @param {number} lat 
     * @param {number} lng 
     * @param {string} popupText - Texto opcional para o popup
     */
    updateLocation(lat, lng, popupText = '') {
        if (!map) return;

        const newCoords = [lat, lng];
        map.setView(newCoords, 15);

        if (marker) {
            marker.setLatLng(newCoords);
        } else {
            marker = L.marker(newCoords).addTo(map);
        }

        if (popupText) {
            marker.bindPopup(popupText).openPopup();
        }
    },

    /**
     * Redimensiona o mapa (necessário se o container mudar de tamanho ou aparecer dinamicamente)
     */
    invalidateSize() {
        if (map) {
            setTimeout(() => map.invalidateSize(), 100);
        }
    }
};
