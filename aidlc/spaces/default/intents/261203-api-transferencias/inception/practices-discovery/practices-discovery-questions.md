# Practices Discovery Questions — API de Transferências Bancárias

**Timestamp:** 2026-12-03T04:30:00Z  
**Workflow-selected scope:** `feature`

## Way of Working

**Pergunta:** Qual é a branch de integração para este projeto?

- **A.** main (padrão trunk-based; cada branch resolve em 1-2 dias)
- **B.** develop (merge para main após revisão)
- **C.** feature branches (branch para cada feature, merge quando pronto)
- **D.** gitflow (branches longos para release)
- **E.** Outro (especifique)
- **X.** Other (por favor especifique)

- [Answer]:

## Walking Skeleton

**Pergunta:** Devemos construir uma versão mínima end-to-end primeiro?

Um "walking skeleton" é uma versão mínima que executa tudo do início ao fim, construída primeiro para provar que as peças se conectam antes de adicionar a lógica de negócios real.

- **A.** Sim, construir first (prove end-to-end antes de features)
- **B.** Não, features completas primeiro
- **C.** Depende do escopo (especifique)
- **D.** Outro (especifique)
- **X.** Other (por favor especifique)

- [Answer]:

## Testing Posture

**Pergunta:** Qual metodologia de teste devemos usar?

- **A.** TDD (test-driven development — escrever tests antes do código)
- **B.** BDD (behavior-driven development — cenários antes do código)
- **C.** test-after (código primeiro, tests depois)
- **D.** Atdd (acceptance test-driven development — tests de aceite antes)
- **E.** Outro (especifique)
- **X.** Other (por favor especifique)

- [Answer]:

## Deployment

**Pergunta:** Como deve ser o processo de deployment?

- **A.** Deploy automático em merge para staging
- **B.** Deploy manual em merge para staging
- **C.** Deploy em merge para staging com approval automático
- **D.** Outro (especifique)
- **X.** Other (por favor especifique)

- [Answer]:

## Code Style

**Pergunta:** Qual convenção de naming deve ser seguida?

- **A.** camelCase para JS/TS, snake_case para banco de dados
- **B.** snake_case para tudo
- **C.** PascalCase para tudo
- **D.** Outro (especifique)
- **X.** Other (por favor especifique)

- [Answer]:

## Consolidated Summary Confirmation

- Way of Working: trunk-based com `main` como branch de integração
- Walking Skeleton: ON (build thin end-to-end slice first)
- Testing Posture: test-after (80% coverage floor, CI execution)
- Deployment: merge to staging, approval manual para production
- Code Style: camelCase para JS/TS, snake_case para banco de dados

[Answer]: Looks correct

## Requested Changes Feedback

O que deve ser alterado?

- [Answer]: