# Refined Mockups — API de Transferências Bancárias

**Timestamp:** 2026-12-03T04:45:00Z  
**Baseado em:** `stories.md`, `requirements.md`, `team-practices.md`

## API Overview

| Endpoint | Method | Description | Auth | Status |
|---|---|---|---|---|
| `/transfers` | POST | Create transfer between accounts | JWT | MVP |
| `/transfers/{id}` | GET | Get transfer details | JWT | MVP |
| `/transfers` | GET | List transfers by account | JWT | MVP |
| `/accounts/{id}/balance` | GET | Get account balance | JWT | MVP |
| `/accounts/{id}/transfers` | GET | List transfers for account | JWT | MVP |
| `/transfers/export` | GET | Export transfers to CSV | JWT | Could-have |

## Request/Response Schemas

### Transfer Creation

**Request:**
```json
POST /transfers
Authorization: Bearer <token>
Content-Type: application/json

{
  "account_from": "string (required)",
  "account_to": "string (required)",
  "amount": "number (required, > 0)"
}
```

**Response (Success - 201):**
```json
{
  "id": "string",
  "account_from": "string",
  "account_to": "string",
  "amount": "number",
  "status": "aprovada",
  "timestamp": "2026-12-03T04:45:00Z"
}
```

**Response (Insufficient Balance - 400):**
```json
{
  "error": "saldo_insuficiente",
  "message": "Saldo insuficiente para transferência"
}
```

**Response (Same Account - 400):**
```json
{
  "error": "contas_iguais",
  "message": "Contas de origem e destino não podem ser iguais"
}
```

**Response (Invalid Amount - 400):**
```json
{
  "error": "valor_invalido",
  "message": "Valor deve ser maior que zero"
}
```

### Transfer Details

**Request:**
```json
GET /transfers/{id}
Authorization: Bearer <token>
```

**Response (Success - 200):**
```json
{
  "id": "string",
  "account_from": "string",
  "account_to": "string",
  "amount": "number",
  "status": "aprovada|pendente|falha",
  "timestamp": "2026-12-03T04:45:00Z"
}
```

**Response (Not Found - 404):**
```json
{
  "error": "transacao_nao_encontrada",
  "message": "Transferência não encontrada"
}
```

### Account Balance

**Request:**
```json
GET /accounts/{id}/balance
Authorization: Bearer <token>
```

**Response (Success - 200):**
```json
{
  "account_id": "string",
  "balance": "number"
}
```

**Response (Account Not Found - 404):**
```json
{
  "error": "conta_nao_encontrada",
  "message": "Conta não encontrada"
}
```

### List Transfers

**Request:**
```json
GET /accounts/{id}/transfers
Authorization: Bearer <token>
Query params:
  - start: string (ISO 8601 date, optional)
  - end: string (ISO 8601 date, optional)
  - status: string (optional)
```

**Response (Success - 200):**
```json
{
  "account_id": "string",
  "transfers": [
    {
      "id": "string",
      "account_to": "string",
      "amount": "number",
      "status": "aprovada|pendente|falha",
      "timestamp": "2026-12-03T04:45:00Z"
    }
  ]
}
```

## Authentication Flow

### JWT Requirements

- **Header:** `Authorization: Bearer <token>`
- **Token validation:** Every request
- **Expiration:** 1 hour (configurable)
- **Refresh:** Token refresh endpoint (not in MVP)

### Error Responses (Auth Failures)

**Response (Missing Token - 401):**
```json
{
  "error": "token_faltando",
  "message": "Token de autenticação obrigatório"
}
```

**Response (Invalid Token - 401):**
```json
{
  "error": "token_invalido",
  "message": "Token de autenticação inválido"
}
```

**Response (Expired Token - 401):**
```json
{
  "error": "token_expirado",
  "message": "Token de autenticação expirado"
}
```

## Error Handling

### Common Error Codes

| Code | Name | Description |
|---|---|---|
| 400 | Bad Request | Invalid input, validation failed |
| 401 | Unauthorized | Missing or invalid JWT |
| 403 | Forbidden | Insufficient permissions |
| 404 | Not Found | Resource not found |
| 500 | Internal Server Error | Unexpected error |

### Error Response Format

```json
{
  "error": "error_code_snake_case",
  "message": "Human-readable message",
  "details": "Optional additional details",
  "request_id": "uuid-for-tracing"
}
```

## API Contract

### OpenAPI/Swagger Specification

- **Version:** 1.0.0
- **License:** MIT
- **Contact:** dev-team@company.com

### Versioning Strategy

- **Current:** v1 (no version prefix)
- **Future:** /v1/, /v2/ etc.

### Rate Limiting

- **Current:** Not in MVP
- **Planned:** 1000 requests/minute per account

### Pagination

- **Current:** Not in MVP for list endpoints
- **Planned:** offset/limit or cursor-based

---

**Version:** 1.0  
**Last Updated:** 2026-12-03