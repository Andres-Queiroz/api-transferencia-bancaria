# Requirements Analysis Questions — API de Transferências Bancárias

**Timestamp:** 2026-12-03T04:35:00Z  
**Workflow-selected scope:** `feature`

## Q1. [PO] Functional Requirements Scope

Qual funcionalidade básica é essencial para a primeira versão da API?

- **A.** Criar transferência, validar saldo, registro da transação (MVP mínimo)
- **B.** Criar transferência, validar saldo, registro da transação, histórico detalhado
- **C.** Criar transferência, validar saldo, registro da transação, histórico, filtros
- **D.** Todo o escopo do projeto (MVP + exportação + notificações)
- **E.** Outro (especifique)
- **X.** Other (por favor especifique)

- [Answer]:

## Q2. [PO] Performance Requirements

Quais são as expectativas de desempenho para os endpoints da API?

- **A.** Tempo de resposta < 200ms p99, sem requisitos específicos de concorrência
- **B.** Tempo de resposta < 500ms p99, suportar até 100 requisições simultâneas
- **C.** Tempo de resposta < 1s p99, suportar até 1000 requisições simultâneas
- **D.** A definir com PO (precisa de análise mais detalhada)
- **E.** Outro (especifique)
- **X.** Other (por favor especifique)

- [Answer]:

## Q3. [PO] Security Requirements

Quais são os requisitos mínimos de segurança para esta API?

- **A.** JWT obrigatório, validação de entrada básica, logs de auditoria
- **B.** JWT + validação de entrada, logs de auditoria, rate limiting
- **C.** JWT + validação de entrada, logs de auditoria, rate limiting, IP whitelisting
- **D.** Todos os requisitos de segurança do escopo (inclui criptografia de dados)
- **E.** Outro (especifique)
- **X.** Other (por favor especifique)

- [Answer]:

## Q4. [PO] Error Handling

Como devem ser tratados os erros na API?

- **A.** Respostas HTTP padrão (400, 401, 403, 404, 500) com mensagens simples
- **B.** Como A + Body de erro estruturado com código, mensagem e detalhes
- **C.** Como B + retries automáticos para erros transitórios
- **D.** Todos os requisitos de erro do escopo (inclui dead-letter queues)
- **E.** Outro (especifique)
- **X.** Other (por favor especifique)

- [Answer]:

## Q5. [PO] Observability Requirements

Quais métricas e logs são necessários para monitoramento?

- **A.** Logs básicos de requisição/resposta, contadores de sucesso/falha
- **B.** Como A + métricas de tempo de resposta, taxas de erro por endpoint
- **C.** Como B + traces distribuídos para rastreamento de transações
- **D.** Todos os requisitos de observabilidade do escopo (inclui alertas)
- **E.** Outro (especifique)
- **X.** Other (por favor especifique)

- [Answer]:

## Q6. [PO] Data Retention

Qual é a política de retenção de dados para as transações?

- **A.** Retenção permanente (sem exclusão automática)
- **B.** Retenção por 7 anos (padrão fiscal/bancário)
- **C.** Retenção por 2 anos (padrão comum)
- **D.** A definir com PO (precisa de revisão jurídica)
- **E.** Outro (especifique)
- **X.** Other (por favor especifique)

- [Answer]:

## Q7. [PO] API Versioning

Como deve ser feito o versionamento da API?

- **A.** Sem versionamento (v1 será a única versão)
- **B.** Versionamento na URL (/v1/transfers, /v2/transfers)
- **C.** Versionamento por header (Accept: application/vnd.api.v1+json)
- **D.** A definir com PO (precisa de estratégia de evolução)
- **E.** Outro (especifique)
- **X.** Other (por favor especifique)

- [Answer]:

## Q8. [PO] Error Scenarios

Quais cenários de erro precisam ser tratados explicitamente?

- **A.** Saldo insuficiente, conta inexistente, erro interno
- **B.** Como A + validação de entrada, timeout de serviço
- **C.** Como B + concorrência, rate limiting, service unavailable
- **D.** Todos os cenários do escopo (inclui casos complexos de rollback)
- **E.** Outro (especifique)
- **X.** Other (por favor especifique)

- [Answer]:

## Q9. [PO] Audit Requirements

Quais operações precisam ser auditáveis?

- **A.** Todas as transferências (quem, quanto, para quem, quando)
- **B.** Como A + criação de conta, alteração de saldo
- **C.** Como B + autenticação, erros de validação
- **D.** Todos os eventos do sistema (inclui logs de acesso)
- **E.** Outro (especifique)
- **X.** Other (por favor especifique)

- [Answer]:

## Consolidated Summary Confirmation

- Functional scope: Criar transferência, validar saldo, registro da transação
- Performance: A definir com PO (precisa de análise mais detalhada)
- Security: JWT obrigatório, validação de entrada básica, logs de auditoria
- Error handling: Respostas HTTP padrão com mensagens simples
- Observability: Logs básicos de requisição/resposta, contadores de sucesso/falha
- Data retention: Retenção permanente
- API versioning: Sem versionamento (v1 será a única versão)
- Error scenarios: Saldo insuficiente, conta inexistente, erro interno
- Audit: Todas as transferências (quem, quanto, para quem, quando)

[Answer]: Looks correct

## Requested Changes Feedback

O que deve ser alterado?

- [Answer]: