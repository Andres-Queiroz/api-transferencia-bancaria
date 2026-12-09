# Contract Summary — API de Transferências Bancárias

**Timestamp:** 2026-12-04  
**Baseado em:** `unit-of-work.md`, `unit-of-work-dependency.md`, `components.md`, `requirements.md`

## Contract Overview

| Boundary | Caller | Callee | Protocol | Data | Failure Behavior |
|---|---|---|---|---|---|
| Auth Boundary | External | SegurancaComponent | JWT Header | Token, claims | 401/403 |
| Validation Boundary | TransferenciaComponent | ValidaçãoComponent | Sync REST | Account ID, amount | 400 Bad Request |
| Account Boundary | TransferenciaComponent | ContaComponent | Sync REST | Account ID, balance | 404 Not Found |
| History Boundary | TransferenciaComponent | HistoricoComponent | Sync REST | Transfer data | 500 Server Error |

## Detailed Contracts

### Contract 1: JWT Authentication

**Boundary:** External API → SegurancaComponent  
**Caller:** External clients  
**Callee:** SegurancaComponent  
**Protocol:** HTTP + JWT Header  
**Data:**
- Request header: `Authorization: Bearer <token>`
- Token format: JWT with `sub`, `exp`, `role` claims

**Failure Behavior:**
- Missing token: 401 Unauthorized
- Invalid token: 401 Unauthorized
- Expired token: 401 Unauthorized

**Contract Owner:** SegurancaComponent

---

### Contract 2: Balance Validation

**Boundary:** TransferenciaComponent → ValidaçãoComponent  
**Caller:** TransferenciaComponent  
**Callee:** ValidaçãoComponent  
**Protocol:** Sync REST (in-process call)  
**Data:**
- Request: `account_id: string`
- Response: `{ available_balance: number, account_status: string }`

**Failure Behavior:**
- Account not found: 400 Bad Request with code "conta_nao_encontrada"
- Invalid account_id: 400 Bad Request with code "parametro_invalido"

**Contract Owner:** ValidaçãoComponent

---

### Contract 3: Balance Update

**Boundary:** TransferenciaComponent → ContaComponent  
**Caller:** TransferenciaComponent  
**Callee:** ContaComponent  
**Protocol:** Sync REST (in-process call)  
**Data:**
- Request: `{ account_id: string, amount: number }`
- Response: `{ success: boolean, new_balance: number }`

**Failure Behavior:**
- Account not found: 500 Server Error (transaction rollback)
- Insufficient funds: 500 Server Error (transaction rollback)
- Invalid data: 500 Server Error (transaction rollback)

**Contract Owner:** ContaComponent

---

### Contract 4: Transaction Recording

**Boundary:** TransferenciaComponent → HistoricoComponent  
**Caller:** TransferenciaComponent  
**Callee:** HistoricoComponent  
**Protocol:** Sync REST (in-process call)  
**Data:**
- Request: `{ transfer_id: string, conta_id: string, valor: number, tipo: string }`
- Response: `{ success: boolean, history_id: string }`

**Failure Behavior:**
- Invalid data: 500 Server Error (transaction rollback)
- Database error: 500 Server Error (transaction rollback)

**Contract Owner:** HistoricoComponent

---

## Integration Pattern

- **Synchronous calls** for all component interactions
- **In-process calls** (no network overhead)
- **Atomic transactions** at the database level
- **Rollback on failure** at the application level

## Error Handling Strategy

1. **Validation errors** (400): Return with error code and message
2. **Not found errors** (404): Return with error code and message
3. **Server errors** (500): Log details, return generic message, rollback transaction
4. **Auth errors** (401/403): Return with error code and message

---

**Version:** 1.0  
**Last Updated:** 2026-12-04  
**Status:** Approved