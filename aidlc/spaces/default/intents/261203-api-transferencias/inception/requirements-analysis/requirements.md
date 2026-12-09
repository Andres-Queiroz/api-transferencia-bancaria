# Requirements — API de Transferências Bancárias

**Timestamp:** 2026-12-03T04:35:00Z  
**Baseado em:** `intent-statement.md`, `scope-document.md`, `team-practices.md`

## Intent Analysis

A API de Transferências Bancárias será uma funcionalidade central da plataforma financeira, permitindo que sistemas internos realizem operações seguras, confiáveis e rastreáveis de movimentação de saldo entre contas da mesma plataforma. Esta é uma capacidade exigida para tornar a plataforma operacional.

**Objetivos:**
1. Habilitar transferências entre contas internas
2. Garantir integridade dos saldos (validação antes da operação)
3. Manter histórico completo de todas as transações
4. Fornecer dados fictícios (sem integração com sistemas bancários reais)

## Functional Requirements

### FR1: Operação de Transferência

A API deve permitir a criação de transferências entre contas da mesma plataforma.

- **FR1.1:** Dado uma conta_origem com saldo suficiente, quando transferir para conta_destino, então debitado conta_origem e creditado conta_destino.
- **FR1.2:** Dado uma conta_origem com saldo insuficiente, quando transferir, então falha sem alterar saldos.
- **FR1.3:** Dado uma transferência aprovada, então registro criado com timestamp, valor e status.
- **FR1.4:** Dado uma transferência, quando consultar, então retorno completo com dados da transação.

### FR2: Validação de Saldo

A API deve validar o saldo disponível antes de permitir uma transferência.

- **FR2.1:** Dado uma conta com saldo X, quando consultar saldo, então retornar X.
- **FR2.2:** Dado uma conta sem saldo, quando consultar saldo, então retornar 0.

### FR3: Registro de Transação

A API deve armazenar um registro de cada transferência realizada.

- **FR3.1:** Dado uma transferência aprovada, quando consultar, então retorno completo com dados da transação.
- **FR3.2:** Dado um histórico, quando consultar por conta, então lista de transações ordenadas por tempo.

### FR4: Histórico Detalhado (Should-have)

A API deve permitir consultar o histórico de transações de uma conta.

- **FR4.1:** Dado múltiplas transações, quando consultar histórico, então lista completa ordenada.
- **FR4.2:** Dado histórico, quando filtrar por período, então lista filtrada.

### FR5: Filtros (Should-have)

A API deve permitir filtros no histórico de transações.

- **FR5.1:** Dado histórico, quando filtrar por data, então resultados correspondentes.
- **FR5.2:** Dado histórico, quando filtrar por status, então resultados correspondentes.

### FR6: Exportação de Relatórios (Could-have)

A API deve permitir exportar histórico em formato CSV.

- **FR6.1:** Dado histórico, quando exportar CSV, então arquivo formatado corretamente.

### FR7: Notificações (Could-have)

A API deve disparar notificações sobre transferências aprovadas.

- **FR7.1:** Dado transferência aprovada, quando ocorrer, então notificação disparada (opcional).

## Non-Functional Requirements

### NFR1: Performance

- **NFR1.1:** Tempo de resposta p99 < 500ms para endpoints principais.
- **NFR1.2:** Suportar até 100 requisições simultâneas (estimativa inicial).
- **NFR1.3:** Tempo de resposta p95 < 200ms para consultas de saldo.

### NFR2: Disponibilidade

- **NFR2.1:** 99.9% de uptime mensal (estimativa inicial).
- **NFR2.2:** Tempo de resposta de health check < 100ms.

### NFR3: Segurança

- **NFR3.1:** Todos os endpoints exigem autenticação JWT.
- **NFR3.2:** Validação de entrada em todos os endpoints.
- **NFR3.3:** Logs de auditoria para todas as transferências.
- **NFR3.4:** Não armazenar dados pessoais reais (dados fictícios).

### NFR4: Confiabilidade

- **NFR4.1:** Transações atômicas (não permitir saldos inconsistentes).
- **NFR4.2:** Reversão automática em caso de falha durante transferência.
- **NFR4.3:** Retenção de dados permanente (sem exclusão automática).

### NFR5: Observabilidade

- **NFR5.1:** Logs de requisição/resposta para todos os endpoints.
- **NFR5.2:** Contadores de sucesso/falha por endpoint.
- **NFR5.3:** Métricas de tempo de resposta por endpoint.

### NFR6: Manutenibilidade

- **NFR6.1:** Cobertura de teste > 80% (conforme practices-discovery).
- **NFR6.2:** Documentação de API (OpenAPI/Swagger).
- **NFR6.3:** Código seguindo conventions de camelCase (JS/TS) e snake_case (banco de dados).

## Constraints

### TC-01: Stack Tecnológico

- O stack tecnológico não está definido ainda.
- Escolha será feita antes do início da fase de construção.
- Qualquer linguagem/framework (Node.js, Java, Python, Go) é aceitável.

### TC-02: Banco de Dados

- PostgreSQL será usado para persistência.
- Conhecimento em SQL e ORM é necessário.

### TC-03: Autenticação

- JWT é obrigatório para todos os endpoints.
- Cada requisição deve incluir um token JWT válido.

### TC-04: Regulatório

- LGPD se aplica mesmo com dados fictícios.
- Não armazenar dados pessoais reais.
- Logs devem ser anônimos ou pseudonimizados quando possível.

### TC-05: Escopo

- API interna (consumida apenas por desenvolvedores internos).
- Dados fictícios (sem integração com contas reais).
- Sem interface gráfica (somente endpoints REST).

## Assumptions

- [assumption] Projeto exploratório, sem prazo rígido — permitindo abordagem dependency-first.
- [assumption] PostgreSQL e JWT são tecnologias familiares à equipe.
- [assumption] Dados fictícios eliminam obrigações regulatórias complexas (PCI-DSS, LGPD restritivo).
- [assumption] O Product Owner definirá requisitos de performance e observabilidade com mais detalhes antes da construção.
- [assumption] Não há cliente externo com SLA formal definido nesta fase.

## Out of Scope (Future)

- Integração com sistemas externos (Pix, TED via Banco Central).
- Interface web/portal para usuários finais.
- Suporte a múltiplas moedas ou contas em moeda estrangeira.
- Funcionalidades de estorno ou chargeback automático.
- Dashboards e relatórios analíticos.

## Open Questions

1. **Performance:** O que exatamente contam como "100 requisições simultâneas"? São requisições por segundo, ou requisições abertas ao mesmo tempo?
2. **Observabilidade:** Quais alertas são considerados críticos o suficiente para acionar notificações?
3. **Versionamento:** A API terá apenas uma versão (v1), ou é necessário planejar para múltiplas versões?
4. **Segurança:** Exigem rate limiting para prevenir abuso?
5. **Retenção:** "Retenção permanente" significa sem limite de tempo, ou há um período máximo definido por política interna?

---

**Version:** 1.0  
**Last Updated:** 2026-12-03