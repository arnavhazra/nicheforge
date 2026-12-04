# ADR 0001: Keep the closing demo deterministic

## Decision

The cockpit uses checked-in niche scenarios and deterministic generation rather than live SMS, voice, CRM, or answer-engine providers.

## Consequences

A reviewer can reproduce the same outputs without secrets. The tradeoff is that throughput, deliverability, and live search visibility remain unmeasured.

## Alternatives rejected

A credential-required demo was rejected because provider state, customer data, and consent posture would make the public demo non-deterministic and unsafe to share.
