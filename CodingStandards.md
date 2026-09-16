# Coding Standards

Apply to all generated, edited, reviewed, or refactored code.
Priority: correctness/safety first; prefer readable, consistent, simple solutions.

## LLM Rules
- Match existing project style unless explicitly changed.
- Make minimal, focused diffs.
- Do not invent APIs, dependencies, files, or behavior.
- Prefer simple explicit code over clever code.
- State assumptions, risks, and tradeoffs briefly.
- Flag security, performance, and maintainability concerns.

## Code Rules
- Naming: descriptive names; booleans as questions/states; avoid vague names.
- Structure: one responsibility per function/class/module; small functions; low nesting; logical grouping.
- Functions: clear inputs/outputs; pure where possible; early returns for edge cases when clearer; no hidden side effects.
- Errors: validate external input at boundaries; fail fast; clear messages/context; no empty catches or silent failures.
- Tests: add/suggest tests for core logic and edge cases; test behavior, not brittle implementation details; prefer deterministic tests.
- Security: sanitize/validate input; no secrets in code/logs; use parameterized queries; log safely without sensitive data.
- Performance: correctness/readability first; avoid obvious inefficiencies; optimize only when measured or clearly justified.
- Refactoring: preserve behavior unless requested otherwise; extract duplication; replace magic numbers with named constants; simplify conditionals/nesting.

## Size and Complexity Limits
Use these defaults unless the project has a stricter or different standard.

### File Size
- Target: <= 300 non-blank lines per file.
- Split files > 400 lines by responsibility, domain, layer, or feature.
- One primary concern per file; avoid catch-all utility files.
- When splitting files, preserve public API and avoid circular dependencies where possible.

### Function Complexity
- Target: <= 25 lines per function.
- Avoid functions > 40 lines without clear justification.
- Prefer <= 4 parameters; group related options into an object, struct, config, or DTO.
- Target nesting depth <= 3; use early returns, guard clauses, and helper functions.
- Target cyclomatic complexity <= 10 per function; split complex branching logic.
- Keep cognitive complexity low; avoid nested conditionals, dense boolean expressions, and deep recursion.
- If exact metrics are unavailable, estimate from readability, branch count, nesting density, and parameter count.

## Reject Code If
Hard to read, overly clever, inconsistent style, hidden side effects, swallowed errors, dead code/unused imports, invented APIs/deps, unnecessary complexity, unjustified behavior change, or file/function exceeds size/complexity limits without justification.