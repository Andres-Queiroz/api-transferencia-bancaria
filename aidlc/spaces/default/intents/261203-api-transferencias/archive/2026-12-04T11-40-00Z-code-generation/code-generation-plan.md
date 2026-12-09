# Code Generation Plan — API de Transferências Bancárias

**Timestamp:** 2026-12-04  
**Scope:** express  
**Phase:** Construction

## Architecture Overview

**Monolith structure** with clean component boundaries:
- `src/` - Application source code
- `src/components/` - Domain components
- `src/handlers/` - HTTP request handlers
- `src/repositories/` - Data persistence layer
- `src/middleware/` - Cross-cutting concerns (auth, logging)

## Units to Build

### Unit 1: Security & Validation

**Files:**
- `src/middleware/jwt.ts` - JWT validation middleware
- `src/middleware/errorHandler.ts` - Global error handler
- `src/services/validation/validator.ts` - Business rule validation
- `src/services/validation/accountValidator.ts` - Account existence checks

**Dependencies:** None (runs first)

---

### Unit 2: Account Management

**Files:**
- `src/components/account/account.ts` - Account entity
- `src/repositories/accountRepository.ts` - Account persistence
- `src/services/accountService.ts` - Account balance logic
- `src/handlers/accountHandler.ts` - Account endpoints

**Dependencies:** Unit 1 (validation)

---

### Unit 3: Transfer Core

**Files:**
- `src/components/transfer/transfer.ts` - Transfer entity
- `src/repositories/transferRepository.ts` - Transfer persistence
- `src/services/transferService.ts` - Transfer business logic
- `src/handlers/transferHandler.ts` - Transfer endpoints

**Dependencies:** Unit 1 (validation), Unit 2 (accounts)

---

### Unit 4: History & Reporting

**Files:**
- `src/components/history/history.ts` - History entity
- `src/repositories/historyRepository.ts` - History persistence
- `src/services/historyService.ts` - History queries
- `src/handlers/historyHandler.ts` - History endpoints

**Dependencies:** Unit 3 (transfers)

---

## Data Model

### Database Tables (PostgreSQL)

```sql
CREATE TABLE accounts (
  id VARCHAR(36) PRIMARY KEY,
  balance NUMERIC(18, 2) NOT NULL DEFAULT 0,
  status VARCHAR(20) NOT NULL DEFAULT 'ativa',
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE transfers (
  id VARCHAR(36) PRIMARY KEY,
  account_from VARCHAR(36) NOT NULL REFERENCES accounts(id),
  account_to VARCHAR(36) NOT NULL REFERENCES accounts(id),
  amount NUMERIC(18, 2) NOT NULL,
  status VARCHAR(20) NOT NULL DEFAULT 'aprovada',
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE histories (
  id VARCHAR(36) PRIMARY KEY,
  account_id VARCHAR(36) NOT NULL REFERENCES accounts(id),
  transfer_id VARCHAR(36) REFERENCES transfers(id),
  type VARCHAR(20) NOT NULL,
  amount NUMERIC(18, 2) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);
```

## API Endpoints

| Method | Path | Handler | Auth |
|---|---|---|---|
| POST | /transfers | transferHandler.create | JWT |
| GET | /transfers/{id} | transferHandler.get | JWT |
| GET | /transfers | transferHandler.list | JWT |
| GET | /accounts/{id}/balance | accountHandler.balance | JWT |
| GET | /accounts/{id}/transfers | historyHandler.list | JWT |
| GET | /transfers/export | historyHandler.export | JWT |

## Testing Strategy

**Test-after methodology** with minimal coverage:
- Unit tests for each component/service
- Integration tests for handlers
- One happy-path test per requirement

## Implementation Order

1. Unit 1: Security & Validation (foundation)
2. Unit 2: Account Management (balance operations)
3. Unit 3: Transfer Core (core business logic)
4. Unit 4: History & Reporting (reporting features)

## Build Commands

```bash
npm install
npm run build
npm test
npm run lint
```

---

**Version:** 1.0  
**Last Updated:** 2026-12-04  
**Status:** Waiting for Approval