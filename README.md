# qa-e2e-cypress

[![Cypress E2E](https://github.com/KelvinBellann/qa-e2e-cypress/actions/workflows/cypress.yml/badge.svg)](https://github.com/KelvinBellann/qa-e2e-cypress/actions/workflows/cypress.yml)

Projeto de automacao E2E com Cypress e JavaScript, estruturado para refletir boas praticas de um contexto profissional de QA. A aplicacao alvo utilizada e o [Sauce Demo](https://www.saucedemo.com), com foco em fluxos reais de autenticacao, navegacao por produtos, carrinho e checkout.

## Objetivo

Este repositorio foi criado para:

- demonstrar boas praticas de automacao E2E com foco em legibilidade, escalabilidade e manutencao;
- servir como portfolio tecnico para posicoes de QA Engineer Senior;
- apresentar uma estrutura organizada por dominio funcional;
- permitir execucao local e em pipeline CI de forma simples e consistente.

## Stack utilizada

- JavaScript
- Cypress
- Node.js
- GitHub Actions
- Page Object Model

## Estrutura do projeto

```text
qa-e2e-cypress/
├── cypress/
│   ├── downloads/
│   ├── e2e/
│   │   ├── cart/
│   │   │   └── cart.cy.js
│   │   ├── checkout/
│   │   │   └── checkout.cy.js
│   │   ├── inventory/
│   │   │   └── inventory.cy.js
│   │   └── login/
│   │       └── login.cy.js
│   ├── fixtures/
│   │   ├── products.json
│   │   └── users.json
│   └── support/
│       ├── commands.js
│       ├── e2e.js
│       └── pages/
│           ├── cartPage.js
│           ├── checkoutPage.js
│           ├── inventoryPage.js
│           └── loginPage.js
├── .github/
│   └── workflows/
│       └── cypress.yml
├── .env.example
├── .gitignore
├── cypress.config.js
├── package.json
└── README.md
```

## Cenarios cobertos

1. Login com sucesso com usuario valido.
2. Login invalido com exibicao da mensagem de erro.
3. Adicao de produto ao carrinho.
4. Remocao de produto do carrinho.
5. Checkout com sucesso.
6. Validacao basica da listagem e da ordenacao de produtos.

## Boas praticas adotadas

- Separacao dos testes por dominio funcional.
- Uso de Page Objects para encapsular interacoes da interface.
- Centralizacao de dados de teste com fixtures.
- Custom command de login para reduzir duplicacao.
- Fluxo de autenticacao explicito para priorizar determinismo e confiabilidade da suite.
- `baseUrl` parametrizada por variavel de ambiente.
- Pipeline CI preparada para execucao headless e coleta de evidencias em falhas.
- Estrutura pronta para crescimento com novos fluxos e novas camadas de abstração.

## Como instalar

### Pre-requisitos

- Node.js 20 ou superior
- npm 10 ou superior

### Instalacao

```bash
npm ci
```

Se quiser sobrescrever ambiente ou credenciais, use as variaveis do arquivo `.env.example`.

## Como executar localmente

### Modo interativo

```bash
npm run cy:open
```

### Modo headless

```bash
npm run cy:run
```

### Execucao padrao

```bash
npm test
```

## Suite de seguranca

Foi adicionada uma lane de seguranca com foco em checks de baixo ruido e manutencao simples para autenticacao, lockout, sessao e higiene de configuracao do repositorio.

### Escopo coberto

- `cypress/e2e/security`: auth invalida, usuario bloqueado e controle de sessao
- `cypress/support/security.js`: payloads reutilizaveis
- `scripts/security/repo-config-check.js`: prevencao de secrets hardcoded e `.env` versionado

### Como executar

```bash
npm run test:security
```

### Limitacoes

- Como o alvo padrao e um demo externo, a suite nao tenta validar de forma agressiva headers, rate limiting real de backend ou endpoints internos sem evidencia no repositorio
- O uso recomendado continua sendo ambiente de teste controlado via `CYPRESS_BASE_URL`

O mapeamento resumido usa OWASP Top 10 2025 como baseline e referencia ASVS/WSTG. Veja o plano completo em [SECURITY_TEST_PLAN.md](./SECURITY_TEST_PLAN.md).

## Variaveis de ambiente

- `CYPRESS_BASE_URL`: URL base da aplicacao alvo.
- `CYPRESS_USER`: usuario padrao para autenticacao.
- `CYPRESS_PASSWORD`: senha padrao para autenticacao.

Os valores padrao ja apontam para o Sauce Demo, permitindo execucao imediata.

## Pipeline CI

O workflow definido em `.github/workflows/cypress.yml` executa em `push` e `pull_request` para a branch `main`, alem de permitir execucao manual.

Fluxo da pipeline:

- checkout do codigo;
- setup do Node.js com cache;
- instalacao com `npm ci`;
- execucao da suite Cypress em modo headless;
- upload de videos e screenshots quando ocorrer falha.

Para execucao separada em CI/CD, o workflow `.github/workflows/security.yml` roda apenas a regressao de seguranca.

Essa abordagem melhora a rastreabilidade de falhas e reforca a maturidade do projeto em um fluxo real de integracao continua.

## Evolucoes sugeridas

- adicionar tags para segmentacao de suites smoke e regression;
- integrar relatorios como Mochawesome ou Allure;
- incluir validacoes de contrato com intercepts;
- expandir cobertura para cenarios negativos e de borda;
- executar em multiplos navegadores na pipeline.

## Consideracoes finais

Este projeto foi organizado para equilibrar clareza de leitura, reaproveitamento de codigo e capacidade de evolucao. O objetivo nao e apenas automatizar cenarios, mas demonstrar criterio tecnico na forma de estruturar, manter e executar uma suite E2E em contexto profissional.
