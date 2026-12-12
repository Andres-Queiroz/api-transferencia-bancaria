# API de Transferências Bancárias

API REST demonstrativa para transferências entre contas com dados fictícios. Desenvolvida em Node.js, TypeScript, Express e PostgreSQL. Não integra com bancos reais, Pix ou TED.

## Requisitos

- Node.js 18+
- PostgreSQL 14+
- npm

## Configuração local

1. Instale dependências:
   ```bash
   npm install
   ```
2. Crie o banco:
   ```sql
   CREATE DATABASE banking;
   ```
   Ou via terminal: `createdb banking`.
3. Execute o schema conectado ao banco `banking`:
   ```bash
   psql -d banking -f create-database.sql
   ```
4. Copie `.env.example` para `.env` e configure `DATABASE_URL` e `JWT_SECRET`. Use um segredo forte e exclusivo; nunca publique `.env`.
5. Inicie em desenvolvimento:
   ```bash
   npm run dev
   ```
6. Verifique `GET http://localhost:3000/health`.

## Build e testes

```bash
npm run build
npm test
```

Os testes automatizados de serviço usam mocks e não exigem conexão com PostgreSQL. Testes de integração com banco real devem ser executados em ambiente de teste separado. Para executar o teste manual PowerShell, use `./test-api-complete.ps1`; o schema cria contas fictícias `conta-demo-001` e `conta-demo-002` com saldo inicial de demonstração.

## Autenticação

Endpoints protegidos exigem `Authorization: Bearer <token>`. O middleware disponibiliza a função `generateToken(userId, email)` para emissão local de tokens. O projeto é demonstrativo e não contém login, cadastro de usuários nem integração com identidade bancária.

Exemplo de geração de token para desenvolvimento:
```bash
npx ts-node -e "import { generateToken } from './src/middleware/jwt'; console.log(generateToken('demo-user', 'demo@example.com'))"
```

## Endpoints

| Método | Endpoint | Proteção | Descrição |
|---|---|---|---|
| GET | `/health` | Pública | Estado da API |
| POST | `/accounts` | Pública (demo) | Cria conta com `{ "id": "conta-1" }` |
| PATCH | `/accounts/:id` | JWT | Altera status para `ativa` ou `inativa` |
| GET | `/accounts/:id/balance` | JWT | Consulta saldo |
| POST | `/transfers` | JWT | Transfere com `{ "account_from": "conta-1", "account_to": "conta-2", "amount": 25.50 }` |
| GET | `/transfers/:id` | JWT | Consulta transferência |
| GET | `/transfers?page=1&limit=10` | JWT | Lista transferências |
| GET | `/accounts/:id/transfers?start_date=YYYY-MM-DD&end_date=YYYY-MM-DD` | JWT | Histórico da conta por período |
| GET | `/transfers/export?start_date=YYYY-MM-DD&end_date=YYYY-MM-DD` | JWT | Exporta histórico filtrado por período |

## Consistência e regras

- As operações de transferência são executadas dentro de uma transação PostgreSQL.
- As contas são bloqueadas (`SELECT ... FOR UPDATE`) em ordem determinística para reduzir condições de corrida.
- Débito, crédito, registro da transferência e registros de histórico são confirmados ou revertidos juntos.
- O saldo não pode ficar negativo; valor precisa ser positivo com até duas casas decimais.
- Não é permitido transferir para a mesma conta nem de/para conta inativa.

## Escopo

Dados fictícios e uso demonstrativo. Fora do escopo: Pix/TED, integração com instituições externas, interface web, multi-moeda e reversão automática.

## AI-DLC

Os artefatos de workflow estão preservados nas pastas `aidlc/` e `.kiro/` para evidenciar o processo de desenvolvimento e as decisões registradas.
