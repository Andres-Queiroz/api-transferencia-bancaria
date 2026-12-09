# Security Test Instructions — API de Transferências Bancárias

**Timestamp:** 2026-12-04  
**Scope:** express  
**Phase:** Construction

## Security Tests

### Authentication

| Test | Expected Result |
|---|---|
| Missing JWT token | 401 Unauthorized |
| Invalid JWT token | 401 Unauthorized |
| Expired JWT token | 401 Unauthorized |
| Valid JWT token | Request processed |

### Authorization

| Test | Expected Result |
|---|---|
| Valid token for any account | Access allowed |

### Input Validation

| Test | Expected Result |
|---|---|
| Negative transfer amount | 400 Bad Request |
| Same account for transfer | 400 Bad Request |
| Non-existent account | 404 Not Found |

## Test Commands

```bash
# Run security tests
npm run test:security
```

---

**Version:** 1.0  
**Last Updated:** 2026-12-04  
**Status:** Ready for Security Testing