# Configuração de Variáveis de Ambiente

Este projeto usa um arquivo `.env` centralizado na raiz para gerenciar todas as variáveis de ambiente dos diferentes apps.

## Estrutura

```
.env                    # Arquivo principal com todas as variáveis
apps/
  ├── web/             # App Next.js (porta 3001)
  ├── api/             # App NestJS (porta 3000)
  └── docs/            # App Next.js (porta 3002)
```

## Variáveis Disponíveis

```bash
APP_API_PORT=3000    # Porta do servidor API (NestJS)
APP_WEB_PORT=3001    # Porta do app web (Next.js)
APP_DOC_PORT=3002    # Porta da documentação (Next.js)
```

## Como Funciona

1. **Carregamento Automático**: Todos os apps carregam automaticamente as variáveis do arquivo `.env` da raiz
2. **Configuração Turbo**: O `turbo.json` está configurado para incluir arquivos `.env*` nos inputs
3. **Fallbacks**: Cada app tem valores padrão caso as variáveis não estejam definidas

## Apps Configurados

### Next.js (web e docs)
- Arquivo: `next.config.ts`
- Carrega variáveis via `dotenv`
- Expõe variáveis via `env` no Next.js

### NestJS (api)
- Arquivo: `src/main.ts`
- Carrega variáveis via `dotenv`
- Usa `APP_API_PORT` para definir a porta

## Adicionando Novas Variáveis

1. Adicione a variável no arquivo `.env` da raiz
2. Atualize o arquivo `config/env.ts` se necessário
3. Use a variável nos apps conforme necessário

## Desenvolvimento

Para rodar todos os apps com as variáveis corretas:

```bash
pnpm dev
```

Cada app usará automaticamente as portas definidas no `.env`. 