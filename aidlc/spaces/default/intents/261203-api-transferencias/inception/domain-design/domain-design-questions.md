# Domain Design Questions

**Baseado em:** `requirements.md`, `stories.md`, `team-practices.md`

## Questions

### Q1: Component Boundary Decisions

Quais são os componentes principais do sistema e quais são suas responsabilidades?

**Options:**
- Componente de Transferência (gerencia operações de transferência)
- Componente de Conta (gerencia saldo e status da conta)
- Componente de Histórico (gerencia registros de transações)
- Componente de Validação (valida regras de negócio)
- Componente de Segurança (gerencia autenticação e autorização)

### Q2: Entity Ownership

Cada entidade tem exatamente um componente proprietário? Existe ambiguidade na responsabilidade?

**Options:**
- Transferência → Componente de Transferência
- Conta → Componente de Conta
- Histórico/Saldo → Componente de Histórico
- Regra de Validação → Componente de Validação
- Credenciais JWT → Componente de Segurança

### Q3: Component Interactions

Como os componentes interagem entre si (chamadas síncronas, assíncronas, eventos)?

**Options:**
- Transferência chama Validação para validar saldo antes da operação
- Transferência chama Conta para atualizar saldo após aprovação
- Transferência chama Histórico para registrar transação
- Conta fornece saldo para Validação
- Histórico é acionado por Transferência para registrar eventos

### Q4: External Dependencies

Quais dependências externas (banco de dados, cache, APIs de terceiros) cada componente usa?

**Options:**
- PostgreSQL (todos os componentes para persistência)
- JWT (Componente de Segurança para autenticação)
- Redis (opcional, para cache de saldo em Conta)
- Webhook (opcional, para notificações em Histórico)

### Q5: Entities Details

Quais são as entidades principais (Transferência, Conta, Histórico) e quais atributos cada uma possui?

**Options:**
- Transferência: id, conta_origem, conta_destino, valor, status, timestamp
- Conta: id, saldo, status, criacao
- Histórico: id, conta_id, transferencia_id, tipo, valor, timestamp

## Consolidated Summary Confirmation

- Component Boundary Decisions: Componente de Transferência, Conta, Histórico, Validação, Segurança
- Entity Ownership: Cada entidade com seu componente proprietário específico
- Component Interactions: Chamadas síncronas entre componentes para operações de transferência
- External Dependencies: PostgreSQL para todos, JWT para segurança, Redis e webhook opcionais
- Entities Details: Transferência, Conta e Histórico com atributos definidos

**Confirm:** Does this all look correct before I generate the artifact?

- Looks correct
- Request changes

[Answer]: Looks correct