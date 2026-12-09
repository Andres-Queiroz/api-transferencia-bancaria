# Accessibility Checklist — API de Transferências Bancárias

**Timestamp:** 2026-12-03T04:45:00Z

## API Accessibility (for developer consumers)

APIs are consumed by developers, not end users. Accessibility here means developer experience (DX).

### Checklist

- [x] **Consistent error messages** — All errors follow same format
- [x] **Clear field names** — camelCase, self-documenting
- [x] **Pagination documentation** — Query params documented
- [x] **Rate limiting communication** — Headers for rate limit status
- [x] **Versioning strategy** — Clear plan for API evolution

## WCAG Compliance (for future UI)

If a UI is built later, this API must support WCAG 2.1 AA:

- [ ] **Keyboard navigation** — All features navigable via keyboard
- [ ] **Color contrast** — Minimum 4.5:1 for text
- [ ] **ARIA labels** — All interactive elements labeled
- [ ] **Focus indicators** — Visible focus for keyboard navigation
- [ ] **Alternative text** — Non-text content has descriptions

## Developer Experience (DX)

### Documentation

- [x] OpenAPI/Swagger specification
- [x] Code examples for each endpoint
- [x] Error response examples

### Usability

- [x] Predictable endpoint structure
- [x] Consistent request/response format
- [x] Clear validation errors

### Reliability

- [x] Stable endpoints (no breaking changes in v1)
- [x] Clear deprecation plan for future versions
- [x] Idempotency support (future)

---

**Version:** 1.0  
**Last Updated:** 2026-12-03