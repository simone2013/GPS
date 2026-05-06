# Workspace Inteligente - Histórico de Conversas

Este workspace gera automaticamente relatórios .md de todas as interações.

## Estrutura

```
.agent/
└── docs/
    └── historic/
        └── {data}_{hora}.md  # Relatórios gerados automaticamente
```

## Como usar

Escreva sua mensagem normalmente — o sistema irá:
1. Gerar um arquivo `.md` com o conteúdo e resumo da resposta
2. Salvar em `C:\projetos\GPS\.agent\docs\historic\`
3. Formato: `AAAAMM-DD_HHMMSS.md`

## Formato do relatório

```markdown
# Relatório de Conversa

## Input do Usuário
[Conteúdo original da mensagem]

## Resposta Gerada
[Resumo da resposta fornecida]

## Metadata
- Data: YYYY-MM-DD HH:MM:SS
- Arquivo: nome_do_arquivo.md
```