# ADR 0003: Default API access to same origin

## Decision

JSON endpoints do not emit a cross-origin allowance unless the origin is explicitly configured.

## Consequences

Browser integrations must be deliberate. Server-to-server use is unaffected, and same-origin cockpit behavior requires no environment variable.

## Alternatives rejected

A wildcard CORS response was rejected because it makes every JSON endpoint broadly browser-accessible without an operator decision.
