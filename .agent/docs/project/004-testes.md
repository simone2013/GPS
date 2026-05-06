# Checklist de Testes

## Task 001: Login

### Funcional
- [ ] Campos de email e senha renderizam corretamente
- [ ] Validação de email aceita formatos válidos
- [ ] Validação de email rejeita formatos inválidos
- [ ] Validação de senha aceita mínimo 6 caracteres
- [ ] Botão submit está habilitado quando formulário válido
- [ ] Botão submit mostra loading state durante requisição
- [ ] Erro 401 exibe mensagem "Credenciais inválidas"
- [ ] Erro 500 exibe mensagem "Erro interno do servidor"
- [ ] Sucesso redireciona para próxima tela

### Segurança
- [ ] Token é armazenado em httpOnly cookie
- [ ] Cookie tem secure flag em produção
- [ ] Cookie tem SameSite=Strict
- [ ] Token expira após tempo definido
- [ ] Refresh token renova corretamente

---

## Task 002: Modal CEP

### Funcional
- [ ] Modal abre automaticamente após login
- [ ] Campo CEP tem máscara 00000-000
- [ ] Campo aceita apenas números
- [ ] Campo limita a 8 dígitos
- [ ] Botão Buscar está desabilitado com CEP inválido
- [ ] ViaCep retorna logradouro corretamente
- [ ] ViaCep retorna bairro corretamente
- [ ] ViaCep retorna cidade corretamente
- [ ] ViaCep retorna UF corretamente
- [ ] ViaCep retorna complemento quando disponível
- [ ] CEP inválido exibe mensagem de erro
- [ ] Falha de conexão exibe mensagem appropriate

### UI/UX
- [ ] Modal está centralizado na tela
- [ ] Backdrop fecha modal ao clicar
- [ ] Botão X fecha modal
- [ ] Endereço exibido em formato legível

---

## Task 003: Mapa

### Funcional
- [ ] Mapa renderiza após CEP válido
- [ ] Marcador aparece no endereço correto
- [ ] Popup exibe endereço no marcador
- [ ] Zoom in/out funciona
- [ ] Drag (arrastar) funciona
- [ ] Controles de navegação aparecem
- [ ] CEP inválido não exibe mapa
- [ ] Fallback exibe apenas endereço

### Integração
- [ ] Leaflet carrega corretamente
- [ ] OpenStreetMap tiles carregam
- [ ] Nominatim retorna coordenadas
- [ ] Mapa centraliza no endereço

---

## Testes de Integração

- [ ] Login → Token → Modal CEP funciona
- [ ] CEP válido → Endereço → Mapa funciona
- [ ] Logout → Token invalidado
- [ ] Token expirado → Redirect para login

---

## Dispositivos

- [ ] Chrome (Desktop)
- [ ] Firefox (Desktop)
- [ ] Safari (Desktop)
- [ ] Chrome (Mobile)
- [ ] Safari (iOS)
- [ ] Chrome (Android)

---

## Data de Criação
2026-04-25