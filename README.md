# NicheForge

Closing-call cockpit for AI agencies: switch a vertical or type a prospect, then inspect missed-call text-back, dead-lead reactivation, answer-engine visibility, and fulfillment-pack generation in one deterministic workspace.

![NicheForge cockpit](docs/assets/hero.png)

## Run locally in under 2 minutes

```bash
npm ci
npm run dev
```

Open http://localhost:3000. No login or API keys are required; the interface runs in deterministic demo mode with checked-in niche scenarios.

## Verify

```bash
npm run lint
npm run typecheck
npm test
npm run build
npm run smoke
```

`npm test` executes `scripts/self-check.ts`, which validates missed-call copy, prospect replies, cohort generation, CSV export, bounded visibility scores, fulfillment sections, and zip export across all checked-in niches.

## Why this exists

Agency closing calls often jump between loose scripts, spreadsheets, and fulfillment promises. NicheForge keeps one prospect context consistent across the offer, the projected reactivation wave, the visibility narrative, and the pack the agency would have to deliver.

This repository does not send SMS, place calls, write to CRMs, or query live answer engines. Those integrations belong behind authenticated tenant-specific adapters.

## Architecture

```mermaid
flowchart LR
  context[Prospect context] --> voice[Missed-call workflow]
  context --> cohort[Dead-lead cohort]
  context --> visibility[Answer-engine report]
  context --> fulfillment[Fulfillment compiler]
  voice --> api[Route handlers]
  cohort --> api
  visibility --> api
  fulfillment --> export[JSON or zip export]
```

See `docs/ARCHITECTURE.md` and `docs/adr/` for boundaries and tradeoffs.

## Configuration

| Variable | Required | Default | Purpose |
|---|---:|---|---|
| `NICHEFORGE_ALLOWED_ORIGINS` | No | empty | Comma-separated origins allowed to call JSON endpoints. Empty means same-origin browser use only. |
| `SMOKE_PORT` | No | `3205` | Port used by `npm run smoke`. |

## Layout

| Path | Purpose |
|---|---|
| `lib/` | Deterministic niche, cohort, conversation, visibility, fulfillment, and zip logic |
| `app/api/` | Thin JSON route handlers |
| `components/` | Four-pillar closing-call cockpit |
| `scripts/` | Self-check and smoke verification |
| `docs/` | Architecture notes, ADRs, and visual proof |
