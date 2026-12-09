# Performance Test Instructions — API de Transferências Bancárias

**Timestamp:** 2026-12-04  
**Scope:** express  
**Phase:** Construction

## Performance Targets

| Endpoint | Target Latency | Concurrent Requests |
|---|---|---|
| POST /transfers | < 500ms p99 | 100 |
| GET /accounts/{id}/balance | < 200ms p95 | 100 |
| GET /accounts/{id}/transfers | < 500ms p99 | 50 |

## Test Commands

```bash
# Run performance tests
npm run test:performance

# Run with load
npm run test:load -- --requests 1000 --concurrency 100
```

---

**Version:** 1.0  
**Last Updated:** 2026-12-04  
**Status:** Ready for Performance Testing