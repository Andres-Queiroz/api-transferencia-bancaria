# Unit Dependencies — API de Transferências Bancárias

**Timestamp:** 2026-12-04  
**Baseado em:** `unit-of-work.md`

## Dependency Matrix

| From Unit | To Unit | Dependency Type | Reason |
|---|---|---|---|
| Unit 2 (Account) | Unit 1 (Security & Validation) | Reference | Uses JWT validation and validation service |
| Unit 3 (Transfer) | Unit 1 (Security & Validation) | Reference | Uses JWT validation and validation service |
| Unit 3 (Transfer) | Unit 2 (Account) | Reference | Updates account balances |
| Unit 4 (History) | Unit 3 (Transfer) | Reference | Records transaction history |

## Execution Order

1. **Unit 1** (Security & Validation) — No dependencies, runs first
2. **Unit 2** (Account) — Waits for Unit 1
3. **Unit 3** (Transfer) — Waits for Units 1 & 2
4. **Unit 4** (History) — Waits for Unit 3

## Parallel Execution

No parallel execution possible — sequential dependencies require Unit 1 → Unit 2 → Unit 3 → Unit 4.

## Build Order

```
Unit 1 → Unit 2 → Unit 3 → Unit 4
```

## Deployment Order

Same as build order — each unit depends on the previous unit being deployed.

---

**Version:** 1.0  
**Last Updated:** 2026-12-04  
**Status:** Approved