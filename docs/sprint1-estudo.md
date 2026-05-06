# 📚 Plano de Estudos - Sprint 1: Autenticação e Estrutura Base

Este guia foi criado para ajudar você, que está começando, a entender cada peça do quebra-cabeça que montamos até agora no projeto **GPS**.

---

## 1. O Mundo do Frontend (HTML, CSS e JavaScript)

O Frontend é tudo o que o usuário toca e vê.

### Conceitos Chave:
*   **HTML5 (Estrutura)**: Pense como o esqueleto de um prédio. Aprendemos a usar `id` para identificar elementos (como o formulário de login) para que o JavaScript consiga encontrá-los depois.
*   **CSS3 (Estilo)**: É a pintura e decoração. Usamos **Variáveis CSS** (`:root`) para que, se quisermos mudar o azul do sistema, mudamos em um só lugar e tudo se atualiza.
*   **JavaScript Moderno (ES6+)**: É o que dá vida ao site.
    *   **Módulos (`import/export`)**: Servem para dividir o código em arquivos menores e organizados (ex: um arquivo só para API, outro só para eventos).
    *   **DOM (Document Object Model)**: É a técnica de usar JS para mudar o que aparece na tela sem recarregar a página (ex: `.classList.add('hidden')`).
    *   **Eventos**: Como o sistema reage a cliques (`click`) e envios de formulário (`submit`).

---

## 2. A Ponte: Comunicação Client-Server

O seu site (porta 3000) precisa conversar com seu servidor (porta 8000).

### Conceitos Chave:
*   **Fetch API**: É a função que enviamos dados para o servidor. Ela é **Assíncrona** (`async/await`), o que significa que o site não trava enquanto espera o servidor responder.
*   **CORS (Cross-Origin Resource Sharing)**: Uma regra de segurança. Por padrão, um site na porta 3000 não pode falar com a porta 8000. Tivemos que configurar o backend para dizer: "Ei, eu confio no localhost:3000".
*   **JSON**: O formato de texto que o frontend e o backend usam para trocar informações.

---

## 3. O Mundo do Backend (FastAPI e Python)

O Backend é onde a mágica da segurança acontece.

### Conceitos Chave:
*   **FastAPI**: Um framework moderno para criar APIs rápidas. Ele usa "Rotas" (ex: `@app.post("/login")`) para definir o que fazer quando alguém acessa um endereço.
*   **Pydantic (Schemas)**: Define como os dados devem chegar. Se o backend espera um email e você envia um número, o Pydantic bloqueia o erro antes de chegar no banco de dados.
*   **Ambiente Virtual (`venv`)**: Uma "bolha" onde instalamos as bibliotecas do projeto (como FastAPI e SQLAlchemy) para não bagunçar o seu computador.

---

## 4. O Coração: Banco de Dados e Persistência

Onde os dados vivem para sempre.

### Conceitos Chave:
*   **SQLite**: Um banco de dados que é apenas um arquivo (`gps.db`). É perfeito para aprender e para projetos pequenos/médios.
*   **SQLAlchemy (ORM)**: Em vez de escrever códigos complicados de banco de dados (SQL), usamos classes Python. Uma classe `User` vira automaticamente uma tabela no banco.
*   **Criptografia (Bcrypt)**: **Nunca** salvamos senhas puras. Usamos o Bcrypt para transformar "admin123" em algo como `$2b$12$EixZaY...`. Mesmo se alguém roubar o banco, não saberá a senha.

---

## 5. Segurança: JWT (JSON Web Token)

É como o sistema sabe que você é você depois que logou.

### Como funciona:
1.  Você loga.
2.  O servidor te dá um "ticket" (Token).
3.  O navegador guarda esse ticket.
4.  Toda vez que você pedir algo novo, o navegador mostra o ticket.
5.  **Cookies HttpOnly**: Uma forma ultra segura de guardar esse ticket que impede que hackers roubem sua sessão via scripts maliciosos.

---

## 🛠️ Exercícios Sugeridos para Você:
1.  **Mudar o Visual**: Vá em `css/main.css`, mude a cor `--color-primary` para um verde ou roxo e veja a mágica.
2.  **Novo Texto**: Mude a mensagem de boas-vindas no `index.html` dentro da seção `main-app`.
3.  **Criar Usuário**: Tente criar um novo script similar ao `init_db.py` para cadastrar um segundo usuário com seu próprio email.

---
*Dúvidas? É só me perguntar sobre qualquer um desses termos!*
