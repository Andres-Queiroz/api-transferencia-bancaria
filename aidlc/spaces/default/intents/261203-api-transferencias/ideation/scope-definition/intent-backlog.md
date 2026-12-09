# Intent Backlog — API de Transferências Bancárias

**Timestamp:** 2026-12-03T04:33:29Z  
**Priorização:** MoSCoW  
**Sequenciamento:** Dependency-first (validação → operação → histórico)

## Must-have (Core MVP)

### Unit U1: Validação de Saldo

**Prioridade:** Must  
**Dependência:** Nenhuma (primeiro)  
**Tamanho estimado:** Small  
**Critérios de aceite:**
- Given uma conta com saldo X, when consultar saldo, then retornar X
- Given uma conta sem saldo, when consultar saldo, then retornar 0

### Unit U2: Operação de Transferência

**Prioridade:** Must  
**Dependência:** U1 (validação de saldo)  
**Tamanho estimado:** Small  
**Critérios de aceite:**
- Given conta_origem com saldo suficiente, when transferir para conta_destino, then debitado conta_origem e creditado conta_destino
- Given conta_origem com saldo insuficiente, when transferir, then falha sem alterar saldos
- Given transação, then registro criado com timestamp, valor e status

### Unit U3: Registro de Transação

**Prioridade:** Must  
**Dependência:** Nenhuma (pode ser desenvolvido em paralelo com U2)  
**Tamanho estimado:** Small  
**Critérios de aceite:**
- Given transferência aprovada, when consultar, then retorno completo com dados da transação
- Given histórico, when consultar por conta, then lista de transações ordenadas por tempo

## Should-have

### Unit U4: Histórico Detalhado

**Prioridade:** Should  
**Dependência:** U3 (registro de transação)  
**Tamanho estimado:** Medium  
**Critérios de aceite:**
- Given múltiplas transações, when consultar histórico, then lista completa ordenada
- Given filtros por período, when aplicar, then lista filtrada

### Unit U5: Filtros

**Prioridade:** Should  
**Dependência:** U4 (histórico)  
**Tamanho estimado:** Medium  
**Critérios de aceite:**
- Given histórico, when filtrar por data, then resultados correspondentes
- Given histórico, when filtrar por status, then resultados correspondentes

## Could-have

### Unit U6: Exportação de Relatórios

**Prioridade:** Could  
**Dependência:** U4 (histórico)  
**Tamanho estimado:** Medium  
**Critérios de aceite:**
- Given histórico, when exportar CSV, then arquivo formatado corretamente

### Unit U7: Notificações

**Prioridade:** Could  
**Dependência:** U3 (registro)  
**Tamanho estimado:** Medium  
**Critérios de aceite:**
- Given transferência aprovada, when ocorrer, then notificação disparada (opcional)

## Won't-have (Future)

- Integração Pix/TED
- Interface web
- Multi-moeda
- Estorno/chargeback automático
- Dashboards analíticos

## Dependency DAG

```
U1 (validação) → U2 (transferência)
U3 (registro) → U4 (histórico) → U5 (filtros)
U4 (histórico) → U6 (exportação)
U3 (registro) → U7 (notificações)
```

**Sequência de desenvolvimento (dependency-first):**
1. U1 — Validação de Saldo
2. U2 — Operação de Transferência
3. U3 — Registro de Transação
4. U4 — Histórico Detalhado
5. U5 — Filtros
6. U6 — Exportação ( Could-have)
7. U7 — Notificações ( Could-have)
