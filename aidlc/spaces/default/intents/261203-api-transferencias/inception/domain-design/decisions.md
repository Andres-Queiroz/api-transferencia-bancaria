# Architecture Decision Records — Domain Design

**Date:** 2026-12-04  
**Stage:** Domain Design  
**Status:** Approved

---

## ADR-001: Component Decomposition Strategy

### Context

The API de Transferências Bancárias needs a clear logical structure that supports:
- Clear separation of concerns
- Independent evolution of business capabilities
- Testability and maintainability

We must decide how to decompose the system into logical building blocks.

### Decision

We use a **component-based decomposition** with five distinct components:

1. **TransferenciaComponent** - Core business capability for transfers
2. **ContaComponent** - Account balance management
3. **HistoricoComponent** - Audit trail and reporting
4. **ValidaçãoComponent** - Business rule validation
5. **SegurancaComponent** - Authentication/authorization (cross-cutting)

Each component owns its domain model entities and defines clear interfaces for interaction.

### Consequences

**Positive:**
- Clear boundaries make it easy to understand what each part does
- Components can be tested in isolation
- Easy to add new validation rules without touching core transfer logic
- Security concerns are centralized and consistent

**Negative:**
- Cross-component calls add latency (all synchronous in this design)
- Requires careful coordination to maintain transaction atomicity

### Alternatives Rejected

**Alternative 1: Monolithic Component**

Combine all functionality into a single "TransferenciaService" component.

- **Pros:** Simpler deployment, no cross-component calls
- **Cons:** Harder to test, harder to evolve, no clear boundaries
- **Rejected because:** We want clear separation of concerns and independent evolution of each capability

**Alternative 2: Microservices from the Start**

Split each component into a separate deployable service.

- **Pros:** Complete isolation, independent scaling
- **Cons:** Increased complexity, network overhead, operational burden
- **Rejected because:** This is an internal API with no scaling requirements; monolith with clean component boundaries is simpler

---

## ADR-002: Entity Ownership Model

### Context

Each entity (Transferencia, Conta, Historico) must have exactly one owner component to avoid:
- Ambiguous data ownership
- Concurrent updates causing inconsistencies
- Unclear responsibility for validation

### Decision

Assign ownership as follows:

| Entity | Owning Component |
|--------|------------------|
| Transferencia | TransferenciaComponent |
| Conta | ContaComponent |
| Historico | HistoricoComponent |

Other components reference these entities but never modify their core data.

### Consequences

**Positive:**
- Clear accountability: only the owning component can mutate entity data
- Easy to reason about data flow
- Simplifies validation logic (owner knows all invariants)

**Negative:**
- Components must coordinate for cross-cutting operations (e.g., transfer requires coordination between TransferenciaComponent, ContaComponent, and HistoricoComponent)

### Alternatives Rejected

**Alternative 1: Shared Ownership**

Allow multiple components to modify the same entity.

- **Rejected because:** Leads to race conditions, difficult debugging, and unclear responsibility

**Alternative 2: Read-Only Replication**

Replicate entity data to all components that need it.

- **Rejected because:** Introduces stale data problems and complex synchronization logic

---

## ADR-003: Synchronous vs. Asynchronous Interactions

### Context

Components need to communicate for operations like:
- TransferenciaComponent → ValidaçãoComponent (validate balance)
- TransferenciaComponent → ContaComponent (update balance)
- TransferenciaComponent → HistoricoComponent (record transaction)

### Decision

All component interactions are **synchronous** for the initial implementation:

- Component calls happen within the same request lifecycle
- TransferenciaComponent coordinates all calls and manages rollback on failure

### Consequences

**Positive:**
- Simpler implementation and debugging
- Immediate consistency (no eventual consistency to reason about)
- Easier to implement transactional behavior

**Negative:**
- Sequential calls add latency
- Tighter coupling between components

### Alternatives Rejected

**Alternative 1: Fully Asynchronous**

Use message queues/events for all component interactions.

- **Rejected because:** Overly complex for this scope; synchronous calls are acceptable for internal API with low throughput expectations

**Alternative 2: Hybrid**

Use synchronous for reads, async for writes.

- **Rejected because:** Introduces complexity without clear benefit for this use case

---

## ADR-004: External Dependencies

### Context

The system needs:
- Database for persistence (PostgreSQL)
- Token validation (JWT)
- Optional enhancements (Redis cache, webhook notifications)

### Decision

- **Mandatory:** PostgreSQL for all component data storage
- **Mandatory:** JWT validation handled by SegurancaComponent
- **Optional (future):** Redis for caching account balances
- **Optional (future):** Webhook support for transfer events

### Consequences

**Positive:**
- Clear distinction between mandatory and optional dependencies
- Easy to start simple and add enhancements later
- SegurancaComponent abstracts authentication details

**Negative:**
- Future caching layer requires careful invalidation strategy

### Alternatives Rejected

**Alternative 1: Embed JWT in Each Component**

Each component validates JWT independently.

- **Rejected because:** SegurancaComponent provides centralized authentication, reducing duplication and improving security consistency

**Alternative 2: Embed Redis from Start**

Add Redis caching for all account balance operations.

- **Rejected because:** premature optimization; start with direct database access, add caching only if performance bottlenecks emerge

---

## ADR-005: Validation Component Scope

### Context

We must decide where validation logic lives:
- In TransferenciaComponent (simpler but mixed concerns)
- In separate ValidaçãoComponent (cleaner separation)

### Decision

Create **ValidationComponent** for business rules:
- Balance verification
- Account existence checks
- Value validation (positive, within limits)
- Account equality check

### Consequences

**Positive:**
- Validation rules can be reused by future operations (withdrawals, deposits)
- Clear separation between orchestration (TransferenciaComponent) and rules (ValidaçãoComponent)
- Easier to test validation logic in isolation

**Negative:**
- Extra component call for each validation

### Alternatives Rejected

**Alternative 1: Inline Validation in TransferenciaComponent**

All validation logic lives inside TransferenciaComponent.

- **Rejected because:** Violates separation of concerns; makes it harder to reuse validation for future features

---

## ADR-006: Transaction Atomicity Strategy

### Context

The transfer operation must be atomic: either both accounts update successfully, or neither does. We must decide how to achieve this.

### Decision

- **Application-level coordination:** TransferenciaComponent orchestrates all calls and handles rollback on failure
- **Database-level transactions:** Use PostgreSQL transaction blocks when updating account balances
- **No distributed transactions:** Avoid complex XA or two-phase commit patterns

### Consequences

**Positive:**
- Simple to implement and understand
- PostgreSQL transaction blocks guarantee database consistency
- Application-level coordination handles business-level rollback

**Negative:**
- Requires careful coordination to avoid partial updates if calls fail
- Need to implement compensation logic for rollback

### Alternatives Rejected

**Alternative 1: Compensating Transactions Only**

No database transactions; rely entirely on application-level compensation.

- **Rejected because:** Risk of database inconsistency if calls fail mid-operation

**Alternative 2: Distributed Transactions**

Use XA transactions or similar across components.

- **Rejected because:** Overly complex for this scope; single database (PostgreSQL) simplifies this decision

---

**Next Review:** Upon completion of Contract Design  
**Review Contact:** Architecture Reviewer