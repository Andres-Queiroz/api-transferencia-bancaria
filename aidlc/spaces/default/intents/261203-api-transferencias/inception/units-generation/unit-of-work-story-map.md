# Unit of Work Story Map — API de Transferências Bancárias

**Timestamp:** 2026-12-04  
**Baseado em:** `unit-of-work.md`, `stories.md`

## Epic: API de Transferências Bancárias

### Backlog

| Story ID | Story Title | Unit | Priority | Dependencies |
|---|---|---|---|---|
| US1.1 | Criar Transferência | Unit 3 | Must | Unit 2 (account) |
| US1.2 | Consultar Saldo | Unit 2 | Must | Unit 1 (validation) |
| US1.3 | Registro de Transação | Unit 3 | Must | Unit 3 (core) |
| US2.1 | Histórico Detalhado | Unit 4 | Should | Unit 4 (history) |
| US2.2 | Filtros Avançados | Unit 4 | Should | Unit 4 (history) |
| US3.1 | Exportação CSV | Unit 4 | Could | Unit 4 (history) |
| US3.2 | Notificações | Unit 4 | Could | Unit 4 (history) |

### Walkthrough

1. **Unit 1** (Security & Validation) — Foundation
   - US1.1 (partial) — Validation for transfer
   - US1.2 (partial) — Validation for balance query
   - US1.3 (partial) — Validation for history
   - US2.1 (partial) — Validation for filters
   - US2.2 (partial) — Validation for advanced filters

2. **Unit 2** (Account Management) — Balance Operations
   - US1.2 — Consultar Saldo

3. **Unit 3** (Transfer Core) — Core Business Logic
   - US1.1 — Criar Transferência
   - US1.3 — Registro de Transação

4. **Unit 4** (History & Reporting) — Reporting
   - US2.1 — Histórico Detalhado
   - US2.2 — Filtros Avançados
   - US3.1 — Exportação CSV
   - US3.2 — Notificações

### Walking Skeleton Path

Unit 1 → Unit 2 → Unit 3 (US1.1, US1.2, US1.3)

This proves the complete flow from JWT validation through balance queries and transfer operations before adding filtering and reporting features.

---

**Version:** 1.0  
**Last Updated:** 2026-12-04  
**Status:** Approved