# API de Transferências Bancárias

Uma API REST para gerenciamento de transferências entre contas bancárias, construída com Node.js, TypeScript e PostgreSQL.

## 🚀 Funcionalidades

- **Gerenciamento de Contas**: Criação, consulta de saldo e atualização de status
- **Transferências**: Realização de transferências entre contas com validação de saldo
- **Histórico**: Consulta de transações por conta ou por período
- **Exportação**: Exportação de histórico em formato JSON

## 🛠️ Tecnologias

- **Runtime**: Node.js 18+
- **Linguagem**: TypeScript 5.3+
- **Framework**: Express.js 4.18+
- **Banco de Dados**: PostgreSQL 14+
- **Autenticação**: JWT (JSON Web Token)
- **Testes**: Jest 29+

## 📋 Pré-requisitos

- Node.js 18 ou superior
- PostgreSQL 14 ou superior
- npm ou yarn

## 🏗️ Instalação

1. Clone o repositório:
```bash
git clone <url-do-repositorio>
cd api-transferencias
```

2. Instale as dependências:
```bash
npm install
```

3. Configure as variáveis de ambiente:
```bash
cp .env.example .env
```

Edite o arquivo `.env` com suas configurações:
```
PORT=3000
DATABASE_URL=postgresql://usuario:senha@localhost:5432/banking
JWT_SECRET=seu-segredo-super-secreto-aqui
JWT_EXPIRATION=1h
NODE_ENV=development
```

4. Crie o banco de dados:
```sql
CREATE DATABASE banking;
```

## ▶️ Execução

### Modo Desenvolvimento
```bash
npm run dev
```

### Modo Produção
```bash
# Build do projeto
npm run build

# Execução
npm start
```

### Executar Testes
```bash
npm test
```

### Linter
```bash
npm run lint
```

## 📖 API Endpoints

### Saúde
- `GET /health` - Verifica o status da API

### Contas
- `GET /accounts/:id/balance` - Consultar saldo da conta
- `POST /accounts` - Criar nova conta (corpo: `{ id: "string" }`)
- `PATCH /accounts/:id` - Atualizar status da conta (corpo: `{ status: "ativa|inativa" }`)

### Transferências
- `POST /transfers` - Criar transferência (corpo: `{ account_from, account_to, amount }`)
- `GET /transfers/:id` - Consultar transferência por ID
- `GET /transfers` - Listar todas as transferências (query: `?page=1&limit=10`)

### Histórico
- `GET /accounts/:id/transfers` - Histórico da conta (query: `?start_date=YYYY-MM-DD&end_date=YYYY-MM-DD`)
- `GET /transfers/export` - Exportar histórico (query: `?start_date=YYYY-MM-DD&end_date=YYYY-MM-DD`)

## 🔒 Autenticação

A maioria dos endpoints requer autenticação JWT. Inclua o token no header:

```
Authorization: Bearer <seu-token-jwt>
```

## 🗂️ Estrutura do Projeto

```
src/
├── server.ts                 # Entry point
├── middleware/
│   ├── errorHandler.ts       # Tratamento de erros
│   └── jwt.ts                # Middleware de autenticação JWT
├── components/
│   ├── account/
│   │   └── account.ts        # Entidade Account
│   ├── history/
│   │   └── history.ts        # Entidade History
│   ├── transfer/
│   │   └── transfer.ts       # Entidade Transfer
│   ├── validation/
│   │   ├── validator.ts      # Validadores
│   │   └── accountValidator.ts  # Validadores de conta
├── handlers/
│   ├── accountHandler.ts     # Handlers de conta
│   ├── transferHandler.ts    # Handlers de transferência
│   └── historyHandler.ts     # Handlers de histórico
├── repositories/
│   ├── accountRepository.ts  # Repositório de conta
│   ├── transferRepository.ts # Repositório de transferência
│   └── historyRepository.ts  # Repositório de histórico
├── services/
│   ├── accountService.ts     # Serviços de conta
│   ├── transferService.ts    # Serviços de transferência
│   ├── historyService.ts     # Serviços de histórico
│   └── validation/
│       └── accountValidator.ts  # Serviço de validação
└── test/
    └── testUtils.ts          # Utilitários de teste
```

## 🔄 CI/CD

O pipeline de integração contínua inclui:

1. Instalação de dependências
2. Build do TypeScript
3. Execução de testes
4. Análise de cobertura (mínimo 80%)
5. Linter (ESLint)

## 📊 Métricas de Qualidade

- **Cobertura de Testes**: 80%+
- **Linhas de Código**: ~1500
- **Componentes**: 5
- **Serviços**: 4

## 🤝 Contribuindo

1. Crie um branch para sua feature (`git checkout -b feature/AmazingFeature`)
2. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
3. Push para o branch (`git push origin feature/AmazingFeature`)
4. Abra um Pull Request

## 📝 Licença

Este projeto está licenciado sob a licença MIT.

## 🙏 Agradecimentos

- AI-DLC - Por fornecer a metodologia e estrutura para o desenvolvimento
- Todos os colaboradores que contribuíram para este projeto
