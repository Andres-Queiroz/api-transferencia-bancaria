# Componente Catalogue — API de Transferências Bancárias

## Entity capture depth

This version captures entities at the **ownership + shape** level only — which component owns each entity, its identifier, its attribute names, and any cross-component references. Data types, validation constraints, allowed values, and relationship cardinality belong to Functional Design (`entities.md`).

## Part A — machine-readable catalogue

```yaml
components:
  - name: TransferenciaComponent
    summary: Gerencia operações de transferência entre contas
    behaviour: >
      Valida transferências, processa solicitações, atualiza saldos e registra histórico.
      Impede transferências com saldo insuficiente, contas iguais ou valores inválidos.
      Garante atomicidade das transações.
    responsibilities:
      - Receber solicitações de transferência via POST /transfers
      - Validar saldo disponível antes de processar
      - Atualizar saldos das contas envolvidas
      - Registrar histórico da transação
      - Retornar status e dados da transferência
    depends_on:
      - component: ValidaçãoComponent
        interaction: Valida regras de negócio antes de processar
        style: sync
      - component: ContaComponent
        interaction: Atualiza saldo das contas origem e destino
        style: sync
      - component: HistoricoComponent
        interaction: Registra transação no histórico
        style: sync
    dependents: []
    external_dependencies:
      - name: PostgreSQL
        kind: database
        purpose: Persistência de dados de transferência
    entities:
      - name: Transferencia
        identifier: id
        attributes: [id, conta_origem, conta_destino, valor, status, timestamp]
        references:
          - entity: Conta
            owned_by: ContaComponent
            relationship: cada Transferência envolve duas Contas (origem e destino)

  - name: ContaComponent
    summary: Gerencia saldo e status da conta
    behaviour: >
      Fornece saldo disponível, valida existência da conta,
      e permite atualização de saldo para transferências.
    responsibilities:
      - Fornecer saldo atual de uma conta
      - Validar existência da conta
      - Atualizar saldo após transferência
    depends_on: []
    dependents:
      - component: TransferenciaComponent
        interaction: Fornece saldo para validação e atualiza após transferência
      - component: HistoricoComponent
        interaction: Fornece dados da conta para registro
    external_dependencies:
      - name: PostgreSQL
        kind: database
        purpose: Persistência de dados da conta
    entities:
      - name: Conta
        identifier: id
        attributes: [id, saldo, status, criacao]
        references: []

  - name: HistoricoComponent
    summary: Gerencia registros de transações
    behaviour: >
      Armazena histórico completo de todas as transações,
      permite consultas por conta e filtros por período/status.
    responsibilities:
      - Registrar cada transação com detalhes completos
      - Fornecer histórico por conta ordenado por tempo
      - Suportar filtros por período e status
      - Suportar exportação para CSV
    depends_on: []
    dependents:
      - component: TransferenciaComponent
        interaction: Registra transação após aprovação
      - component: ContaComponent
        interaction: Fornece dados da conta para histórico
    external_dependencies:
      - name: PostgreSQL
        kind: database
        purpose: Persistência de histórico de transações
    entities:
      - name: Historico
        identifier: id
        attributes: [id, conta_id, transferencia_id, tipo, valor, timestamp]
        references:
          - entity: Conta
            owned_by: ContaComponent
            relationship: cada Histórico pertence a uma Conta
          - entity: Transferencia
            owned_by: TransferenciaComponent
            relationship: cada Histórico关联a uma Transferência

  - name: ValidaçãoComponent
    summary: Valida regras de negócio
    behaviour: >
      Verifica saldo suficiente, impede contas iguais,
      valida valores positivos e verifica existência das contas.
    responsibilities:
      - Verificar saldo disponível da conta origem
      - Impedir transferência com contas iguais
      - Validar valor positivo da transferência
      - Verificar existência das contas envolvidas
    depends_on:
      - component: ContaComponent
        interaction: Consulta saldo da conta origem
        style: sync
    dependents: []
    external_dependencies:
      - name: PostgreSQL
        kind: database
        purpose: Consulta de saldo da conta
    entities: []

  - name: SegurancaComponent
    summary: Gerencia autenticação e autorização
    behaviour: >
      Valida tokens JWT em todos os endpoints,
      extrai identidade do usuário/token para logs de auditoria.
    responsibilities:
      - Validar token JWT em todos os endpoints
      - Extrair identidade do token para auditoria
      - Recusar requisições inválidas ou expiradas
    depends_on: []
    dependents:
      - component: TransferenciaComponent
        interaction: Valida JWT antes de processar transferência
      - component: ContaComponent
        interaction: Valida JWT antes de fornecer saldo
      - component: HistoricoComponent
        interaction: Valida JWT antes de fornecer histórico
    external_dependencies:
      - name: PostgreSQL
        kind: database
        purpose: Armazenamento de tokens revogados (opcional)
    entities: []
```

## Part B — human-readable view

### Component Diagram

```mermaid
graph LR
    SegurancaComponent -->|valida JWT| TransferenciaComponent
    SegurancaComponent -->|valida JWT| ContaComponent
    SegurancaComponent -->|valida JWT| HistoricoComponent
    TransferenciaComponent -->|valida saldo| ValidaçãoComponent
    TransferenciaComponent -->|atualiza saldo| ContaComponent
    TransferenciaComponent -->|registra histórico| HistoricoComponent
    ValidaçãoComponent -->|consulta saldo| ContaComponent
```

**Text fallback:** A set of 5 nodes labeled TransferenciaComponent, ContaComponent, HistoricoComponent, ValidaçãoComponent, and SegurancaComponent. TransferenciaComponent calls ValidaçãoComponent (why: validate business rules), ContaComponent (why: update balance after approval), and HistoricoComponent (why: record transaction). ContaComponent is called by TransferenciaComponent and HistoricoComponent. HistoricoComponent is called by TransferenciaComponent and calls ContaComponent for account data.

### Component Summary

| Component | Purpose | Depends On | Dependents | Entities Owned |
|-----------|---------|------------|------------|----------------|
| TransferenciaComponent | Gerencia operações de transferência | ValidaçãoComponent, ContaComponent, HistoricoComponent | None | Transferencia |
| ContaComponent | Gerencia saldo e status da conta | None | TransferenciaComponent, HistoricoComponent | Conta |
| HistoricoComponent | Gerencia registros de transações | None | TransferenciaComponent | Historico |
| ValidaçãoComponent | Valida regras de negócio | ContaComponent | TransferenciaComponent | None |
| SegurancaComponent | Autenticação e autorização | None | TransferenciaComponent, ContaComponent, HistoricoComponent | None |

### Entity Ownership

| Entity | Owning Component | Identifier | Attributes | References |
|--------|------------------|------------|------------|------------|
| Transferencia | TransferenciaComponent | id | id, conta_origem, conta_destino, valor, status, timestamp | Conta (origem/destino) |
| Conta | ContaComponent | id | id, saldo, status, criacao | None |
| Historico | HistoricoComponent | id | id, conta_id, transferencia_id, tipo, valor, timestamp | Conta, Transferencia |

### External Dependencies

| Component | Dependency | Kind | Purpose |
|-----------|------------|------|---------|
| TransferenciaComponent | PostgreSQL | database | Persistência de dados de transferência |
| ContaComponent | PostgreSQL | database | Persistência de dados da conta |
| HistoricoComponent | PostgreSQL | database | Persistência de histórico de transações |
| ValidaçãoComponent | PostgreSQL | database | Consulta de saldo da conta |
| SegurancaComponent | PostgreSQL | database | Armazenamento de tokens revogados (opcional) |

### Rationale

| Component | Reason |
|-----------|--------|
| TransferenciaComponent | Distinct lifecycle: processes transfer requests, coordinates with other components, and handles transaction atomicity. High change rate due to business logic evolution. |
| ContaComponent | Distinct concern: account balance management. Stable interface, low change rate. |
| HistoricoComponent | Distinct concern: audit trail and reporting. Requires different query patterns than core operations. |
| ValidaçãoComponent | Distinct concern: business rule validation. Reusable across multiple components (future transfers, withdrawals, etc.). |
| SegurancaComponent | Distinct concern: authentication/authorization. Cross-cutting concern that applies to all endpoints. |

---

**Component Catalogue Version:** 1.0  
**Last Updated:** 2026-12-04  
**Review Status:** Awaiting Architecture Review