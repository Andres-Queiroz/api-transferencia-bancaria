# User Stories — API de Transferências Bancárias

**Timestamp:** 2026-12-03T04:40:00Z  
**Baseado em:** `requirements.md`

## Personas

### Persona: Desenvolvedor Interno

- **Papel:** Desenvolvedor que integra a API em sistemas internos
- **Objetivos:** Realizar transferências, consultar saldos e histórico
- **Necessidades:** API simples, bem documentada, previsível
- **Nível de expertise:** Intermediário a avançado
- **Frustrações comuns:** Documentação deficiente, erros inesperados

## Stories (Must-have)

### US1.1: Criar Transferência (FR1)

**Como** um desenvolvedor interno  
**Quero** criar uma transferência entre contas  
**Para** movimentar saldo entre contas da plataforma  

**Critérios de aceitação:**

**Given** uma conta_origem com saldo suficiente  
**When** POST /transfers com conta_origem, conta_destino e valor  
**Then** transação criada com status "aprovada", saldo debitado de conta_origem e creditado em conta_destino  

**Given** uma conta_origem com saldo insuficiente  
**When** POST /transfers com conta_origem, conta_destino e valor  
**Then** resposta 400 Bad Request com código "saldo_insuficiente"  

**Given** conta_origem igual a conta_destino  
**When** POST /transfers  
**Then** resposta 400 Bad Request com código "contas_iguais"  

**Given** valor <= 0  
**When** POST /transfers  
**Then** resposta 400 Bad Request com código "valor_invalido"  

**Given** transação criada  
**When** GET /transfers/{id}  
**Then** retorno com dados completos da transação (timestamp, valor, status, contas)  

**NFRs aplicadas:**
- NFR3.1: JWT obrigatório no header Authorization
- NFR3.2: Validação de entrada em todos os campos
- NFR3.3: Log de auditoria com quem, quanto, para quem, quando
- NFR4.1: Transação atômica (sem saldo inconsistente)

---

### US1.2: Consultar Saldo (FR2)

**Como** um desenvolvedor interno  
**Quero** consultar o saldo de uma conta  
**Para** verificar disponibilidade antes de transferir  

**Critérios de aceitação:**

**Given** uma conta com saldo X  
**When** GET /accounts/{id}/balance  
**Then** resposta 200 OK com saldo: X  

**Given** uma conta sem saldo  
**When** GET /accounts/{id}/balance  
**Then** resposta 200 OK com saldo: 0  

**Given** conta inexistente  
**When** GET /accounts/{id}/balance  
**Then** resposta 404 Not Found  

**NFRs aplicadas:**
- NFR1.1: Tempo de resposta < 200ms p99

---

### US1.3: Registro de Transação (FR3)

**Como** um desenvolvedor interno  
**Quero** consultar o histórico de transações  
**Para** rastrear movimentações de uma conta  

**Critérios de aceitação:**

**Given** uma conta com múltiplas transações  
**When** GET /accounts/{id}/transfers  
**Then** resposta 200 OK com lista ordenada por timestamp (mais recente primeiro)  

**Given** uma conta sem transações  
**When** GET /accounts/{id}/transfers  
**Then** resposta 200 OK com lista vazia []  

**Given** um período específico  
**When** GET /accounts/{id}/transfers?start=2026-01-01&end=2026-12-31  
**Then** resposta 200 OK com transações filtradas (inclusive no período)  

**NFRs aplicadas:**
- NFR5.1: Logs de requisição/resposta para auditoria
- NFR5.2: Métricas de sucesso/falha por endpoint

---

## Stories (Should-have)

### US2.1: Histórico Detalhado (FR4)

**Como** um desenvolvedor interno  
**Quero** consultar histórico detalhado com filtros  
**Para** analisar movimentações específicas  

**Critérios de aceitação:**

**Given** um histórico com múltiplas transações  
**When** GET /accounts/{id}/transfers?start=2026-01-01&end=2026-12-31  
**Then** resposta 200 OK com transações no período  

**Given** um status específico  
**When** GET /accounts/{id}/transfers?status=aprovada  
**Then** resposta 200 OK com apenas transações aprovadas  

**Given** um período inválido  
**When** GET /accounts/{id}/transfers?start=invalid  
**Then** resposta 400 Bad Request com código "parametro_invalido"  

---

### US2.2: Filtros Avançados (FR5)

**Como** um desenvolvedor interno  
**Quero** filtrar por múltiplos critérios  
**Para** encontrar transações específicas rapidamente  

**Critérios de aceitação:**

**Given** múltiplos filtros válidos  
**When** GET /accounts/{id}/transfers?start=2026-01-01&end=2026-06-30&status=aprovada  
**Then** resposta 200 OK com transações que satisfazem todos os filtros  

**Given** filtros conflitantes (período no futuro)  
**When** GET /accounts/{id}/transfers?start=2030-01-01  
**Then** resposta 200 OK com lista vazia (não erro)  

---

## Stories (Could-have)

### US3.1: Exportação CSV (FR6)

**Como** um desenvolvedor interno  
**Quero** exportar histórico para CSV  
**Para** análise externa ou relatórios  

**Critérios de aceitação:**

**Given** um histórico com múltiplas transações  
**When** GET /accounts/{id}/transfers/export?format=csv  
**Then** resposta 200 OK com CSV formatado (cabeçalhos + dados)  

**Given** sem transações  
**When** GET /accounts/{id}/transfers/export?format=csv  
**Then** resposta 200 OK com CSV vazio (apenas cabeçalhos)  

---

### US3.2: Notificações (FR7)

**Como** um desenvolvedor interno  
**Quero** receber notificações de transferências  
**Para** reagir a eventos em tempo real (opcional)  

**Critérios de aceitação:**

**Given** notificações ativadas  
**When** uma transferência é aprovada  
**Then** webhook disparado para endpoint configurado  

**Given** notificações desativadas  
**When** uma transferência é aprovada  
**Then** nada disparado  

---

## Traceability

| Requirement | Stories | Priority |
|-------------|---------|----------|
| FR1 | US1.1 | Must |
| FR1.1 | US1.1 - acceptance criteria | Must |
| FR1.2 | US1.1 - acceptance criteria | Must |
| FR1.3 | US1.1 - acceptance criteria | Must |
| FR1.4 | US1.1 - acceptance criteria | Must |
| FR2 | US1.2 | Must |
| FR2.1 | US1.2 - acceptance criteria | Must |
| FR2.2 | US1.2 - acceptance criteria | Must |
| FR3 | US1.3 | Must |
| FR3.1 | US1.3 - acceptance criteria | Must |
| FR3.2 | US1.3 - acceptance criteria | Must |
| FR4 | US2.1 | Should |
| FR4.1 | US2.1 - acceptance criteria | Should |
| FR4.2 | US2.1 - acceptance criteria | Should |
| FR5 | US2.2 | Should |
| FR5.1 | US2.2 - acceptance criteria | Should |
| FR5.2 | US2.2 - acceptance criteria | Should |
| FR6 | US3.1 | Could |
| FR6.1 | US3.1 - acceptance criteria | Could |
| FR7 | US3.2 | Could |
| FR7.1 | US3.2 - acceptance criteria | Could |
| NFR1.1 | US1.1, US1.2 - acceptance criteria | Must |
| NFR1.2 | US1.1, US1.2 - acceptance criteria | Must |
| NFR1.3 | US1.2 - acceptance criteria | Must |
| NFR2.1 | US1.1, US1.2, US1.3 - acceptance criteria | Must |
| NFR2.2 | US1.1, US1.2, US1.3 - acceptance criteria | Must |
| NFR3.1 | US1.1, US1.2, US1.3 - acceptance criteria | Must |
| NFR3.2 | US1.1, US1.2, US1.3 - acceptance criteria | Must |
| NFR3.3 | US1.1, US1.2, US1.3 - acceptance criteria | Must |
| NFR3.4 | US1.1, US1.2, US1.3 - acceptance criteria | Must |
| NFR4.1 | US1.1 - acceptance criteria | Must |
| NFR4.2 | US1.1 - acceptance criteria | Must |
| NFR4.3 | US1.1, US1.2, US1.3 - acceptance criteria | Must |
| NFR5.1 | US1.1, US1.2, US1.3 - acceptance criteria | Must |
| NFR5.2 | US1.1, US1.2, US1.3 - acceptance criteria | Must |
| NFR6.1 | Geral - testing requirements | Must |
| NFR6.2 | Geral - documentation | Must |
| NFR6.3 | Geral - code style | Must |

---

**Version:** 1.0  
**Last Updated:** 2026-12-03