# Unit Test Instructions — API de Transferências Bancárias

**Timestamp:** 2026-12-04  
**Scope:** express  
**Testing Posture:** test-after, minimal coverage

## Test Structure

```
test/
├── components/
│   ├── transfer.test.ts
│   ├── account.test.ts
│   └── history.test.ts
├── services/
│   ├── transferService.test.ts
│   ├── accountService.test.ts
│   └── historyService.test.ts
├── handlers/
│   └── handlers.test.ts
└── repositories/
    └── repositories.test.ts
```

## Test Requirements

### Unit 1: Security & Validation

- Test JWT middleware validates tokens correctly
- Test error handler returns proper error responses

### Unit 2: Account Management

- Test account balance queries
- Test account status updates

### Unit 3: Transfer Core

- Test transfer creation with valid data
- Test transfer rejection for insufficient funds
- Test transfer rejection for same account

### Unit 4: History & Reporting

- Test history queries by account
- Test history filtering by period

## Coverage

**Minimal strategy:** One happy-path test per requirement, plus error cases.

---

**Version:** 1.0  
**Last Updated:** 2026-12-04  
**Status:** Approved