# Protocolo de Log de Histórico Inteligente

Este documento define a regra de automação para o registro de interações no projeto GPS.

## Regras de Execução

1. **Geração por Turno**: Para cada mensagem enviada pelo usuário, o agente deve gerar um arquivo `.md` no diretório `C:\projetos\GPS\.agent\docs\historic`.
2. **Nomenclatura**: O arquivo deve seguir o formato `YYYY-MM-DD_HHMMSS.md` baseado no horário local da interação.
3. **Conteúdo**:
    - Seção `## Input do Usuário`: Contendo o texto exato da requisição.
    - Seção `## Resposta Gerada`: Resumo das ações tomadas e resposta final.
    - Seção `## Metadata`: Data, hora, nome do arquivo e tipo de alteração.

## Estrutura de Diretórios

- `C:\projetos\GPS\.agent\docs\historic/`: Arquivos de log.
- `C:\projetos\GPS\.agent\docs\historic/tasks/`: Definições de tarefas e acompanhamento de progresso.

## Status: ATIVO
