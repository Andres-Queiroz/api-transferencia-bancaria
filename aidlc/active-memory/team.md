<!-- AI-DLC keeps this copy in step with aidlc/spaces/default/memory/team.md. Edit that file; this copy is replaced. -->
# Team-Level Rules

> This team's affirmed practices and corrections. Loaded after `org.md` as
> strict-additive guidance.
> Populated by the practices-discovery affirmation gate. Edit at the gate,
> not directly.

## Way of Working

- **Integration branch**: main

We use trunk-based development with `main` as the integration branch. All work merges directly into main, with short-lived branches that resolve within 1-2 days. Hotfixes branch from main and merge back immediately after review.

## Walking Skeleton

Build a thin end-to-end slice first. A walking skeleton is a minimal version that runs the whole way through, built first to prove the pieces connect before the real features go in.

We will build the skeleton first to establish the complete flow from API endpoints through authentication, database operations, and response formatting before adding business logic enhancements.

## Testing Posture

- **Methodology**: test-after
- **Methodology evidence**: Default per org.md for greenfield work where no specific methodology has been affirmed. The team will write tests after implementation to verify correctness.
- **Ordering**: Implement each applicable testable layer first, then write and run tests for that layer.
- **Coverage**: 80% line-coverage floor (per scope feature requirements)
- **Test strategy**: Standard — unit tests for all components, integration tests for API endpoints and database interactions
- **CI execution**: Tests must run in CI before merge

## Guard Policy

<!-- Affirmed by the team. Mode: strict, relaxed, or off. Strict here holds for every intent, whatever one person asks in chat; relaxed or off here applies to every intent whose policy came from its scope, unless project.md or the person sets another; changing this line changes it. A section under the retired Change Control heading, written by an earlier release, is still read. -->

## Deployment

Deploy on merge to staging environments. Production deploys require separate manual approval (tech lead + product owner sign-off). This solo/small team project will use a simple approach with manual approvals until automation investment is justified.

## Code Style

Defer to project-level configurations:
- Formatter: Prettier for JavaScript/TypeScript (to be configured in repo root with `.prettierrc`)
- Linter: ESLint (to be configured in repo root)
- Naming conventions: camelCase for JavaScript/TypeScript, snake_case for database columns
- No project-wide rename rules beyond language idioms

When the framework makes a code-style suggestion, read the project's linter config first; suggestions only fire if the linter doesn't already cover the pattern.## Forbidden

<!-- Team-specific forbidden patterns -->

## Mandated

<!-- Team-specific mandates -->

## Corrections

<!-- Self-learning loop appends here. -->
