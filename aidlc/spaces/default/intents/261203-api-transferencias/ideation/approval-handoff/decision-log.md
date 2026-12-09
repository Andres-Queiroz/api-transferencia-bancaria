# Decision Log — API de Transferências Bancárias

**Timestamp:** 2026-12-03T04:45:00Z

## Ideation Phase Decisions

### Intent Capture Stage

| Decision ID | Topic | Decision | Date | Source |
|---|---|---|---|
| DEC-001 | Problem Statement | API de transferência entre contas internas com dados fictícios | 2026-12-03 | Intent Statement |
| DEC-002 | Target Customer | Desenvolvedores internos e sistemas da mesma empresa | 2026-12-03 | Intent Statement |
| DEC-003 | Success Metrics | Volume de operações, desempenho (a definir), confiabilidade operacional | 2026-12-03 | Intent Statement |
| DEC-004 | Scope Signal | feature — internal API, dados fictícios | 2026-12-03 | Intent Statement |
| DEC-005 | Out of Scope (v1) | Pix/TED, interface web, multi-moeda, estorno automático, dashboards | 2026-12-03 | Intent Statement |
| DEC-006 | Stakeholders | Product Owner, Engenharia, Negócios, Compliance, Sistemas consumidores | 2026-12-03 | Stakeholder Map |
| DEC-007 | Communication cadence | Semanal com Negócios, contínua com Engenharia, sob demanda com Compliance | 2026-12-03 | Stakeholder Map |

### Feasibility Stage

| Decision ID | Topic | Decision | Date | Source |
|---|---|---|---|
| DEC-008 | Technical Viability | VIÁVEL — stack livre, PostgreSQL, JWT | 2026-12-03 | Feasibility Assessment |
| DEC-009 | Stack Technology | A definir antes da fase de construção | 2026-12-03 | Feasibility Assessment |
| DEC-010 | Security Requirements | JWT, validação de entrada, logs de auditoria | 2026-12-03 | Feasibility Assessment |
| DEC-011 | Regulatory Scope | LGPD aplicável (sem dados pessoais reais), PCI-DSS não aplicável | 2026-12-03 | Feasibility Assessment |
| DEC-012 | Recommendation | PROSSEGUIR — viável tecnicamente, stack a definir | 2026-12-03 | Feasibility Assessment |

### Scope Definition Stage

| Decision ID | Topic | Decision | Date | Source |
|---|---|---|---|
| DEC-013 | Must-have | Criar transferência, validar saldo, registro da transação | 2026-12-03 | Scope Document |
| DEC-014 | Should-have | Histórico detalhado, filtros por período/status/valor | 2026-12-03 | Scope Document |
| DEC-015 | Could-have | Exportação relatórios (CSV/PDF), notificações | 2026-12-03 | Scope Document |
| DEC-016 | Out of Scope (Future) | Pix/TED, interface web, multi-moeda, estorno automático, dashboards | 2026-12-03 | Scope Document |
| DEC-017 | Dependencies | PostgreSQL, JWT, stack tecnológico (a definir) | 2026-12-03 | Scope Document |
| DEC-018 | Project Pacing | Exploratório, sem prazo rígido — abordagem dependency-first | 2026-12-03 | Scope Document |

### Scope Definition — Backlog Prioritization (MoSCoW)

| Unit ID | Priority | Dependencies | Description |
|---|---|---|---|
| U1 | Must | None | Validação de Saldo |
| U2 | Must | U1 | Operação de Transferência |
| U3 | Must | None | Registro de Transação |
| U4 | Should | U3 | Histórico Detalhado |
| U5 | Should | U4 | Filtros |
| U6 | Could | U4 | Exportação de Relatórios |
| U7 | Could | U3 | Notificações |

### Sequencing Decision

| Decision ID | Topic | Decision | Date |
|---|---|---|---|
| DEC-019 | Development Sequence | Dependency-first: U1 (validação) → U2 (transferência) → U3 (registro) → U4 (histórico) → U5 (filtros) → U6 (exportação) → U7 (notificações) | 2026-12-03 |

## Scopes Adjusted

- **Market Research:** Skipped — API é ferramenta interna, sem posicionamento de mercado externo
- **Team Formation:** Skipped — Desenvolvedor único ou pequena equipe
- **Rough Mockups:** Skipped — Projeto API sem interface gráfica

## Open Decisions

| ID | Topic | Owner | Status |
|---|---|---|---|
| DEC-OPEN-001 | Technical Stack Selection | Engineering Lead | Before Construction |

## Decision-Making Process

All decisions were made collaboratively during the Ideation phase, with the Product Owner as the final decision authority for scope and priorities, and Engineering as the technical authority for implementation approach.

## Next Steps

If this initiative is approved:
1. Proceed to Practices Discovery stage to establish team practices
2. Define technical stack before Construction phase
3. Begin Inception phase with Requirements Analysis

---

**Version:** 1.0  
**Last Updated:** 2026-12-03