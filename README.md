# qa-e2e-cypress

Projeto de automacao de testes E2E com Cypress e JavaScript, estruturado para demonstrar boas praticas de engenharia de qualidade em um contexto realista de portfolio profissional. A solucao utiliza a aplicacao [Sauce Demo](https://www.saucedemo.com) como alvo e cobre fluxos essenciais de autenticacao, navegacao por produtos, carrinho e checkout.

## Objetivo

Este repositório foi criado para:

- demonstrar maturidade na automacao E2E com foco em legibilidade, manutencao e escalabilidade;
- apresentar uma organizacao de projeto aderente a um contexto profissional;
- cobrir fluxos reais de uma aplicacao web com cenarios reutilizaveis e dados externos;
- permitir execucao local e em pipeline CI com o minimo de configuracao.

## Stack utilizada

- JavaScript
- [Cypress](https://www.cypress.io/)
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

O projeto contempla os seguintes fluxos:

1. Login com sucesso com usuario valido.
2. Login invalido com validacao da mensagem de erro.
3. Adicao de produto ao carrinho.
4. Remocao de produto do carrinho.
5. Checkout completo com validacao da confirmacao final.
6. Validacao basica da listagem de produtos e da ordenacao disponivel.

## Boas praticas adotadas

- Separacao dos testes por dominio funcional.
- Uso de Page Objects para encapsular interacoes com a interface.
- Fixtures para centralizar dados de teste.
- Custom Commands para reduzir duplicacao e padronizar autenticacao.
- Configuracao de `baseUrl` e variaveis de ambiente para tornar a execucao flexivel.
- Estrutura preparada para evolucao em escala, com foco em clareza e manutencao.
- Assertions objetivas para validar comportamento esperado e reduzir ambiguidade.

## Como instalar

### Pre-requisitos

- Node.js 18 ou superior
- npm 9 ou superior

### Passos

```bash
npm install
```

Se desejar customizar credenciais ou ambiente, crie um arquivo `.env` a partir do modelo `.env.example` e exporte as variaveis no seu terminal ou ferramenta de execucao.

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

## Variaveis de ambiente

O projeto suporta as seguintes variaveis:

- `CYPRESS_BASE_URL`: URL base da aplicacao alvo.
- `CYPRESS_USER`: usuario padrao para autenticacao.
- `CYPRESS_PASSWORD`: senha padrao para autenticacao.

Valores padrao ja estao configurados para o Sauce Demo, permitindo execucao imediata sem ajustes adicionais.

## Pipeline CI

O workflow em [`.github/workflows/cypress.yml`](/C:/Users/kelvi/automacoes/qa-e2e-cypress/.github/workflows/cypress.yml) executa automaticamente em `push` e `pull_request` para a branch `main`.

A pipeline realiza as seguintes etapas:

- checkout do codigo;
- configuracao do Node.js;
- instalacao das dependencias do projeto;
- execucao da suite Cypress em modo headless.

Essa abordagem garante feedback rapido sobre regressao nos fluxos principais e mantem o projeto pronto para demonstracao em ambiente profissional.

## Como este projeto pode evoluir

A base atual permite crescer com facilidade para:

- integracao com relatorios como Mochawesome ou Allure;
- execucao paralela em CI;
- cobertura de fluxos negativos adicionais;
- validacoes de contrato via intercepts;
- organizacao por tags ou suites para selecao dinamica de cenarios.

## Consideracoes finais

Este projeto foi estruturado para refletir um padrao profissional de automacao E2E, equilibrando simplicidade de onboarding com organizacao suficiente para suportar manutencao e expansao. Ele pode ser utilizado tanto como base de estudo quanto como vitrine tecnica para atuacao de um QA Engineer Senior.
