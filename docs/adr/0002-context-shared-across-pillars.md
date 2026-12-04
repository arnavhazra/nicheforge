# ADR 0002: Share one prospect context across workflows

## Decision

Niche, business, and city context are shared across missed-call, reactivation, visibility, and fulfillment workflows.

## Consequences

The demo exposes inconsistency immediately: a changed prospect propagates through every artifact. The tradeoff is less flexibility for per-pillar scenario overrides.

## Alternatives rejected

Independent pillar inputs were rejected because they let the demo hide drift between what was promised and what was fulfilled.
