# Scope Definition Questions

## Q1. [Produto] Qual é o escopo mínimo que entrega valor (MVP)?

A. API básica: criar transferência, consultar saldo e listar transferências
B. MVP expandido: além do básico, incluir histórico detalhado e filtros
C. Versão completa com todos os recursos planejados
X. Other (please specify)

[Answer]: A

---

## Q2. [Produto] Como priorizar as funcionalidades (MoSCoW)?

A. Must have: operação de transferência, validação de saldo, registro de transação  
Should have: histórico detalhado, filtros  
Could have: exportação de relatórios, notificações  
Won't have: integração com sistemas externos (Pix/TED), interface web

B. Must have: operação de transferência, validação de saldo  
Should have: histórico, filtros, registro completo  
Could have: exportação  
Won't have: interface web, notificações, integração externa

C. Must have: operação de transferência  
Should have: validação, histórico, filtros  
Could have: exportação, notificações  
Won't have: interface web, integração externa

X. Other (please specify)

[Answer]: A

---

## Q3. [Arquitetura] Há dependências entre funcionalidades que afetam a sequência de desenvolvimento?

A. Sim — transferência depende de validação de saldo; histórico depende de registros completos
B. Não — cada funcionalidade é independente
C. A definir
X. Other (please specify)

[Answer]: A

---

## Q4. [Entrega] Qual é a preferência de sequenciamento?

A. Risco-first: validar saldo e operação primeiro (core)
B. Value-first: entregar histórico e filtros rapidamente para feedback
C. Dependency-first: seguir ordem natural (validação → operação → histórico)
X. Other (please specify)

[Answer]: C

---

## Consolidated Summary Confirmation

- **Q1 — MVP scope:** API básica (criar transferência, consultar saldo, listar transferências)
- **Q2 — Priorização MoSCoW:** Must: transferência+validação+registro; Should: histórico+filtros; Could: exportação+notificações; Won't: Pix/TED+external+web
- **Q3 — Dependências:** Transferência depende validação de saldo; histórico depende de registros completos
- **Q4 — Sequenciamento:** Dependency-first: validação → operação → histórico

Does this all look correct before I generate the artifact?

- Looks correct
- Request changes

[Answer]: Looks correct
