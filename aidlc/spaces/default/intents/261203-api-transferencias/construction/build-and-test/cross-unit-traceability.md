# Cross-Unit Traceability — API de Transferências Bancárias

**Timestamp:** 2026-12-04  
**Scope:** express  
**Phase:** Construction

## Unit Dependencies

| Unit | Depends On | Integration Points |
|---|---|---|
| Unit 1 | None | JWT middleware, error handler |
| Unit 2 | Unit 1 | Validation service calls |
| Unit 3 | Unit 1, Unit 2 | Validation + Account calls |
| Unit 4 | Unit 3 | Transfer data access |

## Test Coverage by Requirement

| Requirement | Unit | Test Type |
|---|---|---|
| POST /transfers | Unit 3 | Integration |
| GET /transfers/{id} | Unit 3 | Integration |
| GET /transfers | Unit 3 | Integration |
| GET /accounts/{id}/balance | Unit 2 | Integration |
| GET /accounts/{id}/transfers | Unit 4 | Integration |
| GET /transfers/export | Unit 4 | Integration |

## Integration Test Scenarios

1. End-to-end transfer flow (Unit 3 → Unit 2)
2. History recording (Unit 4 → Unit 3)
3. Balance verification (Unit 3 → Unit 1 → Unit 2)

---

**Version:** 1.0  
**Last Updated:** 2026-12-04  
**Status:** Ready for Integration Testing