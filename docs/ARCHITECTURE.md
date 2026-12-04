# Architecture

NicheForge is a deterministic closing-call cockpit with four offer workflows over shared niche context.

```mermaid
flowchart LR
  context[Niche, business, and city context] --> voice[Missed-call and voice workflow]
  context --> cohort[Dead-lead cohort workflow]
  context --> aeo[Answer-engine visibility report]
  context --> pack[Fulfillment pack compiler]
  voice --> api[Next.js route handlers]
  cohort --> api
  aeo --> api
  pack --> zip[JSON or zip export]
  api --> cockpit[React cockpit]
```

## Boundaries

- `lib/` owns deterministic niche context, cohort construction, answer-engine scoring, conversation copy, fulfillment compilation, and zip export.
- `app/api/` is a thin transport layer. JSON endpoints default to same-origin browser use; cross-origin access requires explicit configuration.
- `components/` presents the four operator workflows.
- `scripts/self-check.ts` verifies deterministic output shape across all checked-in niches.

## Failure handling

Unknown niches and malformed messages return 400 responses. The cockpit does not claim that messages were sent, calls were placed, or external visibility was measured live.
