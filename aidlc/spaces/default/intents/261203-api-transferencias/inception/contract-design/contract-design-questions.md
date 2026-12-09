# Contract Design Questions

**Baseado em:** `unit-of-work.md`, `unit-of-work-dependency.md`, `components.md`, `requirements.md`

## Questions

### Q1: Contract Summary

Quais são os contratos entre Units e como eles são definidos?

**Options:**
- Contract 1: JWT Authentication (External → SegurancaComponent)
- Contract 2: Balance Validation (Transferencia → Validação)
- Contract 3: Balance Update (Transferencia → Conta)
- Contract 4: Transaction Recording (Transferencia → Histórico)

### Q2: Integration Pattern

Como os contratos são implementados?

**Options:**
- Synchronous REST calls for all component interactions
- In-process calls (no network overhead)
- Atomic transactions at database level
- Rollback on failure at application level

### Q3: Error Handling

Como os erros são tratados?

**Options:**
- Validation errors: 400 with error code
- Not found errors: 404 with error code
- Server errors: 500 with rollback
- Auth errors: 401/403 with error code

### Q4: Contract Owners

Quem é o owner de cada contrato?

**Options:**
- SegurancaComponent: JWT Authentication
- ValidaçãoComponent: Balance Validation
- ContaComponent: Balance Update
- HistoricoComponent: Transaction Recording

[Answer]: