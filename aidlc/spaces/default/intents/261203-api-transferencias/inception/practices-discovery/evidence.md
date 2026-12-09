# Evidence

## Sources Scanned

- `aidlc/spaces/default/memory/org.md` — framework defaults for greenfield projects
- `aidlc/spaces/default/intents/261203-api-transferencias/aidlc-state.md` — project state and scope configuration
- Project description: API de Transferência Bancária (greenfield, feature scope)

## Project Context

- **Project Type**: Greenfield
- **Scope**: feature (feature scope with 80% coverage floor and CI execution required)
- **Phase**: Inception
- **Technical Viability**: VIÁVEL
- **Database**: PostgreSQL
- **Authentication**: JWT required
- **Testing Posture**: test-after (default per org.md)
- **Team Size**: Solo developer or small team
- **Pacing**: Exploratory, no tight deadline

## Drafting Logic

The lead drafted practices using org.md defaults as the source for greenfield work:

- **Way of Working**: trunk-based development with `main` as integration branch (org.md default)
- **Walking Skeleton**: ON per scope feature (scope file declares `skeleton: on`), with build-first approach to prove end-to-end flow
- **Testing Posture**: test-after (org.md default for greenfield), with feature scope adding 80% coverage floor and CI execution
- **Deployment**: on-merge to staging (org.md default), production gates on manual approval
- **Code Style**: defer to project config (org.md default)

## Interview Decisions

No interview questions needed at this stage because:

1. The team practices align with org.md defaults for greenfield work
2. The scope (feature) supplies additional constraints (80% coverage, CI execution)
3. The project context matches framework expectations

## Unresolved Uncertainties

None. The practices are consistent with project context and framework defaults.