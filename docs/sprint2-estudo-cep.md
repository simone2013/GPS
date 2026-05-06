# 📚 Plano de Estudos - Task 002: Modal de CEP e Integrações

Este guia expande nosso primeiro plano de estudos (`sprint1-estudo.md`), agora focando nos desafios que enfrentamos na construção do **Modal de CEP** (Task 002). Aqui aprendemos a criar elementos por cima da tela, formatar textos em tempo real e conversar com sistemas que não são os nossos.

---

## 1. O Mundo Visual (Modais e CSS Avançado)

O Frontend não é só uma página plana. Às vezes precisamos chamar a atenção do usuário para uma ação específica bloqueando o resto do site.

### Conceitos Chave:
*   **Modais / Overlays**: São "janelas" que pulam na frente da tela. Eles usam `position: fixed` no CSS para ficarem parados no mesmo lugar mesmo se o usuário rolar a página.
*   **Z-Index**: Imagine as camadas de um bolo. O `z-index` define qual elemento fica por cima. O nosso modal recebe um `z-index` muito alto (ex: 1000) para ter certeza de que nada vai cobri-lo.
*   **Backdrop**: É o "fundo escuro" que colocamos atrás do modal (`background: rgba(0,0,0, 0.5)`). Ele ajuda o usuário a focar na caixinha e bloqueia cliques no site atrás dele.

---

## 2. A Mágica do JavaScript no Teclado (Máscaras e Validação)

Queremos que o CEP seja no formato `00000-000`, mas não podemos confiar que o usuário vai digitar o hífen (ou que ele não vai digitar letras acidentalmente).

### Conceitos Chave:
*   **Eventos de Input**: Usamos `addEventListener('input', ...)` para capturar *cada vez* que uma tecla é apertada.
*   **RegEx (Expressões Regulares)**: É uma linguagem secreta para manipulação de texto. 
    * Usamos `.replace(/\D/g, '')` para "Apagar tudo que não for número".
    * Depois usamos outra regra para dizer: "Quando chegar em 5 números, adicione um hífen `-`".
*   **Validação Frontend**: Impedir que o usuário clique em "Buscar" se ele tiver digitado menos de 8 números.

---

## 3. Conversando com Terceiros (ViaCEP)

No Login, o nosso site (porta 3000) conversou com a NOSSA API (porta 8000). Agora, fomos além: conversamos com um servidor público na internet!

### Conceitos Chave:
*   **APIs Públicas**: São serviços grátis que outras pessoas criaram. O **ViaCEP** recebe um CEP na URL e nos devolve um JSON com os dados da rua. Ex: `https://viacep.com.br/ws/01001000/json/`
*   **Assincronicidade (`async/await` ou Promessas)**: A internet não é instantânea. O JavaScript usa essas técnicas para dizer: *"Vá buscar esse CEP, enquanto você espera, eu continuo destravando a tela pro usuário"*.
*   **Tratamento de Erros (Try/Catch)**: 
    * E se a internet do usuário cair?
    * E se o ViaCEP estiver fora do ar? 
    * E se o CEP não existir?
    Precisamos tratar tudo isso de forma elegante, mostrando uma mensagem vermelhinha no HTML em vez de "quebrar" o site todo.

---

## 4. DOM Manipulação Parte 2 (Preenchendo a Tela)

Após a API do ViaCEP nos responder com o JSON contendo os dados...

### Conceitos Chave:
*   **Autofill (Preenchimento Automático)**: Nós pegamos o JSON e enviamos cada pedacinho para os inputs que estão na tela usando `document.getElementById('...').value = address.logradouro`.
*   **Visibilidade Condicional**: Escondemos o formulário de "Logradouro, Bairro e Estado" com a classe CSS `.hidden`. Só tiramos essa classe (mostrando os campos) *depois* que a busca dá certo.

---

## 5. Bônus Especial: O Mapa Interativo (Leaflet)

Fomos um passo além e colocamos um mapa real dentro do modal!

### Conceitos Chave:
*   **Bibliotecas de Terceiros**: Não precisamos criar um mapa do zero. Importamos o **Leaflet** no nosso HTML.
*   **Geocodificação**: O ViaCEP não nos dá a Latitude e a Longitude. Precisamos usar outra API (Nominatim/OpenStreetMap) para pegar o texto ("Rua X, Cidade Y") e transformar em coordenadas exatas para colocar um "pino" vermelho no mapa.

---

## 🛠️ Exercícios Sugeridos para Você:
1.  **Explorar o ViaCEP**: Abra seu navegador e digite `https://viacep.com.br/ws/01001000/json/`. Veja como o texto chega cru antes do nosso sistema deixar bonito. Teste com o CEP da sua casa!
2.  **Trocar Mensagens**: Vá no arquivo `js/components/modal.js` ou `app.js` e mude o texto de erro quando um CEP inválido é digitado.
3.  **Observar o Z-Index**: Tente inspecionar (F12) o modal aberto e desligue a propriedade `z-index` no CSS. Veja como os elementos podem ficar todos bagunçados.
