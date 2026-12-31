# Política de Segurança (`SECURITY.md`)

## Versões Suportadas

Este repositório é mantido continuamente na branch padrão do projeto. Recomendamos utilizar sempre a versão/commit mais recente e manter dependências (`remotion`, `hyperframes`, `node`) atualizadas.

## Como Reportar uma Vulnerabilidade

Se você encontrar uma vulnerabilidade de segurança (ex.: exposição de tokens, execução indevida de comandos em scripts/workflows, injeção em hooks ou falhas em plugins incluídos):

1. **Não abra uma issue pública** descrevendo os detalhes da exploração.
2. Utilize o recurso **Private vulnerability reporting** na aba **Security** do repositório no GitHub (*Report a vulnerability*).
3. Inclua na mensagem:
   - Descrição clara do problema e do impacto potencial;
   - Passos para reproduzir (ou arquivo/linha afetada);
   - Sugestão de correção, se houver.

## Boas Práticas ao Usar o Imaginário

- Nunca versione arquivos `.env`, chaves de API (`GEMINI_API_KEY`, tokens do GitHub, etc.) ou credenciais pessoais.
- Revise scripts e plugins externos antes de executá-los localmente.
- O plugin MCP `.agents/plugins/agy-fast/` é configurado no escopo do projeto e com **auto-update desativado** (`off`) por padrão de segurança.
