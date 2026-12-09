# Units Generation Questions

**Baseado em:** `components.md`, `decisions.md`, `stories.md`, `requirements.md`, `mockups.md`

## Questions

### Q1: Unit Breakdown

Como os 5 componentes devem ser agrupados em Units (unidades de trabalho)?

**Options:**
- Unit 1: TransferenciaComponent (core transferência)
- Unit 2: ContaComponent (gerenciamento de saldo)
- Unit 3: HistoricoComponent (histórico e relatórios)
- Unit 4: ValidaçãoComponent + SegurancaComponent (regras e segurança)

### Q2: Dependencies

Quais são as dependências entre Units?

**Options:**
- Unit 1 depende de Unit 2 e Unit 3
- Unit 4 não depende de outras Units
- Unit 2 e Unit 3 são independentes

### Q3: Order

Em que ordem as Units devem ser implementadas?

**Options:**
- Unit 4 (validação + segurança) primeiro - base para as outras
- Unit 1 (transferência) primeiro - walking skeleton
- Unit 2 e Unit 3 em paralelo - fundamentais
- Unit 4 em paralelo com Unit 1

### Q4: MVP Scope

Quais Units fazem parte do MVP?

**Options:**
- Unit 1: TransferenciaComponent (must have)
- Unit 2: ContaComponent (must have)
- Unit 3: HistoricoComponent (must have)
- Unit 4: Validação + Segurança (should have)

## Consolidated Summary Confirmation

- Unit Breakdown: 4 Units - Unit 1 (Transferência), Unit 2 (Conta), Unit 3 (Histórico), Unit 4 (Validação + Segurança)
- Dependencies: Unit 1 depende de Unit 2 e Unit 3; Unit 4 independente
- Order: Unit 4 (validação + segurança) primeiro - base para as outras
- MVP Scope: Units 1, 2, 3 (must have); Unit 4 (should have)

**Confirm:** Does this all look correct before I generate the artifact?

- Looks correct
- Request changes

[Answer]: Looks correct