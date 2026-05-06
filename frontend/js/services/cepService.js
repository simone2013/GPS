/**
 * Serviço de busca de CEP (ViaCep)
 * @module services/cepService
 */

export const cepService = {
    /**
     * Busca informações de um CEP na API ViaCep
     * @param {string} cep 
     * @returns {Promise<Object>}
     */
    async fetchAddress(cep) {
        // Limpar máscara para a URL
        const cleanCep = cep.replace(/\D/g, '');
        
        try {
            const response = await fetch(`https://viacep.com.br/ws/${cleanCep}/json/`);
            
            if (!response.ok) {
                throw new Error('Falha ao conectar com o serviço de CEP');
            }
            
            const data = await response.json();
            
            // O ViaCep retorna erro: true se não encontrar o CEP
            if (data.erro) {
                throw new Error('CEP não encontrado');
            }
            
            return {
                logradouro: data.logradouro,
                bairro: data.bairro,
                localidade: data.localidade,
                uf: data.uf,
                cep: data.cep
            };
        } catch (error) {
            console.error('Erro na busca de CEP:', error);
            throw error;
        }
    },

    /**
     * Busca coordenadas (lat/lng) para um endereço
     * @param {string} street 
     * @param {string} city 
     * @param {string} state 
     * @returns {Promise<Object>}
     */
    async fetchCoordinates(street, city, state) {
        const query = encodeURIComponent(`${street}, ${city}, ${state}, Brasil`);
        try {
            const response = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${query}&limit=1`);
            
            if (!response.ok) {
                throw new Error('Falha ao obter coordenadas');
            }
            
            const data = await response.json();
            
            if (data.length === 0) {
                throw new Error('Localização não encontrada no mapa');
            }
            
            return {
                lat: parseFloat(data[0].lat),
                lng: parseFloat(data[0].lon),
                displayName: data[0].display_name
            };
        } catch (error) {
            console.error('Erro na geocodificação:', error);
            throw error;
        }
    }
};
