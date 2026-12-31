# Como Contribuir — Imaginário Estúdio de Vídeos

Obrigado pelo interesse em contribuir! Toda ajuda é bem-vinda — desde novas skills de estilo visual até melhorias na documentação, correções de bugs e templates.

## Regras Técnicas Obrigatórias

Antes de abrir um Pull Request com código de vídeo ou skills de estilo, confirme que sua contribuição segue os padrões do estúdio:

- **Determinismo 100%:** zero `Math.random()`, `Date.now()` ou `setTimeout`. Use apenas `useCurrentFrame()`, `spring()`, `interpolate()` com `clamp` e `noise2D()`.
- **Safe Zones:**
  - `9:16` (`1080x1920`, `30fps`): `15%` topo, `22%` base, `12%` direita.
  - `16:9` (`1920x1080`, `30fps`): respeite margens de segurança para títulos e legendas.
- **Áudio:** compatível com normalização `-14 LUFS` no pipeline de FFmpeg / GitHub Actions.
- **Preservação:** não sobrescreva composições existentes, `referencia-de-estilo/estilo.md` personalizado nem `.github/workflows/render-remotion.yml` sem justificativa clara.
- **Sem dados sensíveis:** nunca versione chaves de API, tokens, caches locais, logs ou caminhos absolutos da sua máquina.

## Fluxo de Contribuição

1. Faça um **fork** deste repositório (ou crie uma branch a partir da branch principal).
2. Crie uma branch descritiva:
   - `feat/estilo-nome-do-estilo`
   - `fix/descricao-curta`
   - `docs/descricao-curta`
3. Faça alterações pequenas, focadas e documentadas.
4. Valide o que for aplicável:
   - Para mudanças em `engines/remotion-studio/`: `npm run typecheck` (se as dependências estiverem instaladas).
   - Para novas skills em `.agent/skills/`: siga o formato `SKILL.md` com frontmatter (`name` e `description`) e atualize `referencia-de-estilo/catalogo-estilos.md` e `README.md`.
5. Use mensagens claras no padrão **Conventional Commits** (`feat:`, `fix:`, `docs:`, `chore:`).
6. Abra um **Pull Request** usando o template do repositório.

## Reportando Problemas ou Sugerindo Estilos

- Abra uma [issue](../../issues/new/choose) usando os templates de **Bug Report** ou **Sugestão de Estilo / Feature**.
- Para problemas de segurança, leia [`SECURITY.md`](./SECURITY.md).

Ao contribuir, você concorda que sua contribuição será distribuída sob a licença [MIT](./LICENSE) do projeto.
