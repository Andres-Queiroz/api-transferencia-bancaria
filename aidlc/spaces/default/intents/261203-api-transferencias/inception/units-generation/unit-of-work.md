# Unit of Work — API de Transferências Bancárias

**Timestamp:** 2026-12-04  
**Baseado em:** `components.md`, `decisions.md`, `stories.md`, `requirements.md`, `mockups.md`

## Units Overview

| Unit | Name | Description | Priority | Dependencies |
|---|---|---|---|---|
| 1 | Security & Validation | Authentication and business rule validation | Must | None |
| 2 | Account Management | Account balance and status management | Must | Unit 1 |
| 3 | Transfer Core | Core transfer operations | Must | Unit 1, Unit 2 |
| 4 | History & Reporting | Transaction history and reporting | Must | Unit 3 |

## Unit Details

### Unit 1: Security & Validation

**Components:** SegurancaComponent, ValidaçãoComponent

**Scope:**
- JWT authentication for all endpoints
- Business rule validation (balance check, account equality, value validation)
- Account existence verification

**Stories Covered:**
- US1.1: Criar Transferência (validation portion)
- US1.2: Consultar Saldo (validation portion)
- US1.3: Registro de Transação (validation portion)
- US2.1: Histórico Detalhado (validation portion)
- US2.2: Filtros Avançados (validation portion)

**NFRs:**
- NFR3.1: JWT obrigatório no header Authorization
- NFR3.2: Validação de entrada em todos os campos
- NFR3.3: Log de auditoria com quem, quanto, para quem, quando

**Deliverables:**
- JWT validation middleware
- Validation service layer
- Error handling for validation failures

---

### Unit 2: Account Management

**Component:** ContaComponent

**Scope:**
- Account balance queries
- Account status management
- Balance updates after transfers

**Stories Covered:**
- US1.2: Consultar Saldo

**NFRs:**
- NFR1.1: Tempo de resposta < 200ms p99
- NFR1.3: Tempo de resposta p95 < 200ms para consultas de saldo

**Deliverables:**
- Account repository
- Balance query service
- Account status endpoints

---

### Unit 3: Transfer Core

**Component:** TransferenciaComponent

**Scope:**
- Transfer request processing
- Balance updates (atomic)
- Transaction recording

**Stories Covered:**
- US1.1: Criar Transferência
- US1.3: Registro de Transação

**NFRs:**
- NFR1.1: Tempo de resposta < 500ms p99
- NFR4.1: Transações atômicas
- NFR4.2: Reversão automática em caso de falha

**Deliverables:**
- Transfer controller
- Transfer service with transaction management
- Transfer repository

---

### Unit 4: History & Reporting

**Component:** HistoricoComponent

**Scope:**
- Transaction history storage
- History queries by account
- Filtering by period and status
- CSV export (future)

**Stories Covered:**
- US1.3: Registro de Transação
- US2.1: Histórico Detalhado
- US2.2: Filtros Avançados
- US3.1: Exportação CSV (could-have, future)

**NFRs:**
- NFR5.1: Logs de requisição/resposta
- NFR5.2: Métricas de sucesso/falha por endpoint

**Deliverables:**
- History repository
- History query service
- Filter implementation
- Export endpoints

---

## Dependencies Graph

```
Unit 1 (Security & Validation)
    ├── No dependencies

Unit 2 (Account Management)
    └── Unit 1 (validation)

Unit 3 (Transfer Core)
    ├── Unit 1 (validation)
    └── Unit 2 (account data)

Unit 4 (History & Reporting)
    └── Unit 3 (transfer data)
```

## Implementation Order

1. **Unit 1** - Security & Validation (foundation for all other units)
2. **Unit 2** - Account Management (depends on Unit 1)
3. **Unit 3** - Transfer Core (depends on Units 1 & 2)
4. **Unit 4** - History & Reporting (depends on Unit 3)

## Walking Skeleton

The first unit (Unit 1) establishes the complete flow:
- JWT validation middleware
- Validation service
- Account query endpoints
- Basic error handling

This proves the pieces connect before adding business logic enhancements.

---

**Version:** 1.0  
**Last Updated:** 2026-12-04  
**Status:** Awaiting Approval