# Design System Mapping — API de Transferências Bancárias

**Timestamp:** 2026-12-03T04:45:00Z

## API Design Principles

### Consistency

- **Naming:** camelCase for JSON fields (ex: `account_from`)
- **Structure:** Consistent error response format
- **Status Codes:** Standard HTTP codes with specific meanings

### Simplicity

- **Minimal endpoints:** 6 core endpoints for MVP
- **Clear payloads:** Simple JSON, no nested complexity
- **Predictable behavior:** Same patterns across all endpoints

### Robustness

- **Validation:** All inputs validated server-side
- **Error handling:** Comprehensive error codes
- **Idempotency:** Transfer creation is idempotent (future enhancement)

## Component Mapping

### Core Entities

| Entity | Fields | Validations |
|---|---|---|
| Transfer | id, account_from, account_to, amount, status, timestamp | Non-null, valid UUID, balance check |
| Account | id, balance, created_at | Non-null, balance ≥ 0 |
| Transaction | id, type, account_id, amount, timestamp | Non-null, valid timestamp |

### API Resources

| Resource | Operations | Auth | Rate Limit |
|---|---|---|---|
| /transfers | POST, GET | JWT | TDB |
| /accounts/{id}/balance | GET | JWT | TDB |
| /accounts/{id}/transfers | GET | JWT | TDB |

## API Contract Terms

### Request Headers

| Header | Required | Type | Description |
|---|---|---|---|
| Authorization | Yes | string | Bearer token |
| Content-Type | Yes (POST/PUT) | string | application/json |

### Response Headers

| Header | Type | Description |
|---|---|---|
| Content-Type | string | application/json |
| X-Request-ID | string | Unique request identifier |

### Query Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| start | string | No | ISO 8601 date (inclusive) |
| end | string | No | ISO 8601 date (inclusive) |
| status | string | No | Filter by status |

---

**Version:** 1.0  
**Last Updated:** 2026-12-03