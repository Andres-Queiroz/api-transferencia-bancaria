# Stakeholder Map — API de Transferências Bancárias

## Key Stakeholders

| Stakeholder | Papel | Interesses Principais | Autoridade | Source |
|---|---|---|---|---|
| Product Owner / Product Manager | Decisor de escopo e prioridade | Velocidade de entrega, funcionalidades alinhadas ao produto, ROI | Decisão final sobre escopo e prioridade | [Q6] |
| Equipe de Engenharia / Tecnologia | Consumidor interno principal e executor | Qualidade técnica, escalabilidade, design de API consistente, documentação | Influenciador técnico | [Q2][Q5] |
| Área de Negócios / Produto | Sponsor e receptor de valor | Lançamento do produto, funcionalidades disponíveis, time-to-market | Influenciador estratégico | [Q5] |
| Compliance / Jurídico | Garantia de conformidade | Auditabilidade das transações, rastreabilidade, segurança dos dados | Influenciador regulatório | [Q5] |
| Sistemas consumidores da API | Usuários técnicos diretos | Estabilidade de contrato de API, documentação clara, SLA, comportamento previsível | N/A (consumidor) | [Q2][Q5] |

## Decision-Makers vs. Influencers

| Papel | Tipo | Decisões | Source |
|---|---|---|---|
| Product Owner / Product Manager | **Decisor** | Escopo, prioridades, critérios de aceite de funcionalidades | [Q6] |
| Equipe de Engenharia | **Influenciador** | Decisões técnicas de implementação, arquitetura, contratos de API | [Q2][Q5] |
| Área de Negócios | **Influenciador** | Requisitos funcionais, expectativas de lançamento | [Q5] |
| Compliance / Jurídico | **Influenciador** | Requisitos de auditoria e segurança | [Q5] |

## Communication Requirements

| Stakeholder | Canal / Cadência | Conteúdo | Source |
|---|---|---|---|
| Área de Negócios | Reunião semanal de status | Progresso da entrega, riscos, decisões abertas | [Q7] |
| Equipe de Engenharia | Comunicação contínua / assíncrona | Decisões técnicas, revisões de design, bloqueios | [Q2][Q5] |
| Compliance / Jurídico | Sob demanda | Questões de conformidade, rastreabilidade de transações | [Q5] |
| Sistemas consumidores | Documentação de API (async) | Contratos, changelogs, guias de integração | [Q2][Q5] |

## Assumptions & Open Questions

- [assumption] Não foi identificado um patrocinador executivo (CTO, VP) com envolvimento ativo — o Product Owner / Product Manager é o decisor operacional.
- [assumption] Não há cliente externo ou parceiro com SLA formal definido nesta fase; os consumidores são sistemas internos.
- [assumption] A cadência de comunicação com compliance é informal nesta fase (sob demanda), não há relatórios formais periódicos exigidos.
