# Scope Document — API de Transferências Bancárias

**Timestamp:** 2026-12-03T04:33:29Z  
**Baseado em:** `intent-statement.md` (API para transferências internas entre contas da própria plataforma, dados fictícios)

## In Scope (MVP)

### Must-have

- **Operação de transferência:** Criar transferência entre contas
- **Validação de saldo:** Verificar saldo disponível antes da operação
- **Registro da transação:** Armazenar registro de cada transferência

### Should-have

- **Histórico detalhado:** Listar todas as transferências do usuário/conta
- **Filtros:** Filtrar por período, status, valor

### Could-have

- **Exportação de relatórios:** Exportar histórico em formato (CSV, PDF)
- **Notificações:** Alertas sobre transferências (opcional)

## Out of Scope (Future)

- Integração com sistemas externos (Pix, TED via Banco Central)
- Interface web/portal para usuários finais
- Suporte a múltiplas moedas ou contas em moeda estrangeira
- Funcionalidades de estorno ou chargeback automático
- Dashboards e relatórios analíticos

## Boundaries

- **API interna:** Consumida apenas por desenvolvedores internos via endpoints
- **Dados fictícios:** Sem integração com contas reais de instituições financeiras
- **Autenticação:** JWT obrigatório para todos os endpoints

## Dependencies

- Stack tecnológico não definido (a decidir na construção)
- PostgreSQL (confirmado na viabilidade)
- JWT (confirmado na viabilidade)

## Assumptions

- [assumption] Projeto exploratório, sem prazo rígido — permitindo abordagem dependency-first
- [assumption] PostgreSQL e JWT são tecnologias familiares à equipe
- [assumption] Dados fictícios eliminam obrigações regulatórias complexas (PCI-DSS, LGPD restritivo)
