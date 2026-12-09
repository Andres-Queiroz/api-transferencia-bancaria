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

### Unit 1: Security & Validation ✅ COMPLETED

**Files:**
- `src/middleware/jwt.ts` - JWT validation middleware ✅
- `src/middleware/errorHandler.ts` - Global error handler ✅
- `src/services/validation/validator.ts` - Business rule validation ✅
- `src/services/validation/accountValidator.ts` - Account existence checks ✅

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

### Unit 3: Transfer Core ✅ COMPLETED

**Files:**
- `src/components/transfer/transfer.ts` - Transfer entity ✅
- `src/repositories/transferRepository.ts` - Transfer persistence ✅
- `src/services/transferService.ts` - Transfer business logic ✅
- `src/handlers/transferHandler.ts` - Transfer endpoints ✅

**Dependencies:** Unit 1 (validation), Unit 2 (accounts)

---

### Unit 4: History & Reporting ✅ COMPLETED

**Files:**
- `src/components/history/history.ts` - History entity ✅
- `src/repositories/historyRepository.ts` - History persistence ✅
- `src/services/historyService.ts` - History queries ✅
- `src/handlers/historyHandler.ts` - History endpoints ✅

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
**Status:** COMPLETED

## Testing Contract

```json
{
  "version": 1,
  "methodology": "test-after",
  "source": "team",
  "ordering": "Implement each applicable testable layer first, then write and run tests for that layer.",
  "scope": "express",
  "test_strategy": "minimal",
  "project_type": "greenfield",
  "applicable_notes": [
    {
      "layer": "org",
      "text": "We treat tests as a first-class deliverable in every Bolt. The specific\nmethodology (TDD, BDD, ATDD, or classic test-after) is affirmed at\npractices-discovery and recorded in `team.md` under this heading with explicit\n`Methodology` and `Ordering` fields; Code Generation resolves those fields\nindependently from coverage, tooling, and scope notes.\n\nWhen no posture has been affirmed, our default per scope is:\n- **Methodology**: test-after\n- **Ordering**: implement each applicable testable layer, then write and run\n  that layer's tests.\n- `mvp`, `enterprise`, `feature`, `infra` add an 80% line-coverage\n  floor and CI execution before merge.\n- `bugfix`, `security-patch` add a targeted regression for the specific\n  bug/vulnerability and require the existing suite to remain green.\n- `express` uses the Minimal strategy: requirement-driven unit tests (one per\n  requirement, with a happy-path floor per component); existing tests remain\n  green.\n- `poc`, `refactor`, `workshop`, `classic` add no extra new-test floor and require the\n  existing suite to remain green.\n\nThe active `Test Strategy` still applies in every scope and determines test\nvolume/types. Scope floors are additive; they never reduce or replace the\nselected strategy.\n\nBuild and Test verifies defined coverage floors and affirmed quality targets;\nthey may not be weakened to make a step pass.\n\nAffirm a stricter posture in `team.md` if the team commits to one."
    },
    {
      "layer": "team",
      "text": "- **Methodology**: test-after\n- **Methodology evidence**: Default per org.md for greenfield work where no specific methodology has been affirmed. The team will write tests after implementation to verify correctness.\n- **Ordering**: Implement each applicable testable layer first, then write and run tests for that layer.\n- **Coverage**: 80% line-coverage floor (per scope feature requirements)\n- **Test strategy**: Standard — unit tests for all components, integration tests for API endpoints and database interactions\n- **CI execution**: Tests must run in CI before merge"
    }
  ],
  "obligations": {
    "strategy": "minimal",
    "strategy_volume": [
      "One verifiable test per requirement at the narrowest effective level.",
      "At least one happy-path unit test per component.",
      "Unit tests are the default; a bugfix/security scope floor may require an integration or E2E regression when that is the narrowest level that reproduces the defect."
    ],
    "scope_floor": [
      "Keep the existing test suite green.",
      "This scope adds no extra new-test floor beyond the selected test strategy."
    ],
    "combination_rule": "Apply every selected-strategy obligation and every scope-floor obligation; neither replaces the other, and a targeted scope regression may add the narrowest necessary test type beyond the strategy default."
  },
  "plan_profile": {
    "methodology": "test-after",
    "runner_step": "Bootstrap the minimal test runner/configuration and record the exact unit-scoped command.",
    "runner_ready_before_first_test": true,
    "testable_layers": [
      "Data model / database behavior",
      "Repository / data access",
      "Business logic",
      "API / endpoint",
      "Frontend behavior"
    ],
    "steps": [
      "Project structure and production configuration skeleton.",
      "Bootstrap the minimal test runner/configuration and record the exact unit-scoped command.",
      "Data model / database behavior - implement.",
      "Data model / database behavior - write and run its tests after implementation.",
      "Repository / data access - implement.",
      "Repository / data access - write and run its tests after implementation.",
      "Business logic - implement.",
      "Business logic - write and run its tests after implementation.",
      "API / endpoint - implement.",
      "API / endpoint - write and run its tests after implementation.",
      "Frontend behavior - implement.",
      "Frontend behavior - write and run its tests after implementation.",
      "Environment/build configuration.",
      "Documentation and traceability."
    ]
  },
  "input_sha256": "sha256:3169ddac88b92fc9997aa81e33bc5ba532cbd3f61eb71fbc32c4b7f979d1cb4a",
  "contract_sha256": "sha256:81089dd20d638e04fc0e8ee3720e0d6804650fa05a7e3b7e1ad4db8b986a33cd"
}
```
