# Integration Test Instructions — API de Transferências Bancárias

**Timestamp:** 2026-12-04  
**Scope:** express  
**Phase:** Construction

## Integration Tests

### Unit 2 → Unit 1 Integration

- Test account service calls validation service
- Test validation error propagation

### Unit 3 → Unit 2 Integration

- Test transfer service calls account service for balance
- Test balance update after transfer

### Unit 3 → Unit 1 Integration

- Test transfer service calls validation service
- Test validation failure prevents transfer

### Unit 4 → Unit 3 Integration

- Test history service accesses transfer data
- Test history query returns correct data

## Test Commands

```bash
# Run integration tests
npm run test:integration

# Run cross-unit tests
npm run test:integration -- --cross-unit
```

---

**Version:** 1.0  
**Last Updated:** 2026-12-04  
**Status:** Ready for Integration Testing