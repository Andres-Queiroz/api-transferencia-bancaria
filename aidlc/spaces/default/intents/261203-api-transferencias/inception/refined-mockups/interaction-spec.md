# Interaction Specification — API de Transferências Bancárias

**Timestamp:** 2026-12-03T04:45:00Z  
**Baseado em:** `mockups.md`

## API Interaction Flow

### Create Transfer

```
Client → POST /transfers
  └─ Body: { account_from, account_to, amount }
  ├─ Validations
  │  ├─ JWT authentication
  │  ├─ Valid JSON payload
  │  ├─ account_from exists
  │  ├─ account_to exists
  │  ├─ account_from ≠ account_to
  │  ├─ amount > 0
  │  └─ account_from has sufficient balance
  ├─ Transaction
  │  ├─ Debit account_from
  │  ├─ Credit account_to
  │  └─ Record transaction
  └─ Response
     ├─ 201 Created (success)
     ├─ 400 Bad Request (validation error)
     └─ 401 Unauthorized (auth error)
```

### Get Transfer Details

```
Client → GET /transfers/{id}
  └─ Validations
     ├─ JWT authentication
     └─ Transaction ID exists
  └─ Response
     ├─ 200 OK (success)
     └─ 404 Not Found
```

### Get Account Balance

```
Client → GET /accounts/{id}/balance
  └─ Validations
     ├─ JWT authentication
     └─ Account ID exists
  └─ Response
     ├─ 200 OK (success)
     └─ 404 Not Found
```

### List Account Transfers

```
Client → GET /accounts/{id}/transfers?[params]
  └─ Validations
     ├─ JWT authentication
     └─ Account ID exists
  └─ Response
     ├─ 200 OK (success)
     └─ 404 Not Found
```

## State Transitions

### Transfer Status Flow

```
[pendente] → (validação) → [aprovada]
              ↘ (falha) → [falha]
```

### Error Recovery

| Error | Recovery |
|---|---|
| saldo_insuficiente | Informar usuário, não tentar novamente |
| conta_nao_encontrada | Informar usuário, verificar ID |
| token_expirado | Renovar token e retry |
| rate_limit | Retry após cooldown |
| server_error | Retry com backoff exponencial |

## API Experience

### Happy Path

1. **Authentication:** Client obtains JWT
2. **Create Transfer:** POST with valid payload
3. **Success:** Receive 201 with transaction ID
4. **Verify:** GET /transfers/{id} to confirm
5. **Check Balance:** GET /accounts/{id}/balance

### Error Paths

1. **Auth Error:** 401, refresh token, retry
2. **Validation Error:** 400, fix payload, retry
3. **Not Found:** 404, verify ID, inform user
4. **Rate Limit:** 429, wait and retry
5. **Server Error:** 500, wait and retry

---

**Version:** 1.0  
**Last Updated:** 2026-12-03