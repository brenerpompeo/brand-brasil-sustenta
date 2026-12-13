# Sincronização Brand → Produto

## Contrato

`src/data/tokens.json` é a fonte única de tokens v3. O build gera CSS, JSON,
TypeScript e o manifesto consumido por site, CMS e app. O produto não busca
estilos em tempo de execução.

## Fluxo aprovado

1. Uma pessoa administradora cria um rascunho no painel de marca.
2. O rascunho passa por contraste, schema, copy e snapshot responsivo.
3. A integração abre um Pull Request neste repositório.
4. A revisão humana aprova e faz merge.
5. O workflow gera artefatos versionados e abre PRs nos consumidores.
6. Cada consumidor executa typecheck, lint, testes, acessibilidade e build.
7. O deploy só ocorre depois da aprovação do PR do consumidor.

O workflow nunca faz auto-merge e nunca publica CSS diretamente em produção.

## Segurança

- usar GitHub App ou token de menor privilégio;
- armazenar credenciais somente nos secrets da Vercel/GitHub;
- validar assinatura de webhooks;
- registrar autor, revisor, versão e rollback;
- impedir alterações em repositórios fora da allowlist.

## Compatibilidade

Aliases `--color-*` existem apenas para migração de superfícies legadas. Todo
componente novo deve usar `--ed-*` e os papéis definidos em `founder/brand.md`.
