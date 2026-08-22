# Luviom security contract

Luviom restores knowledge, never power. This contract is a product invariant,
not an implementation detail.

## Protected assets

- Personal files, accounts, messages, browsing history, and unrelated context
- Credentials, session tokens, API keys, signing keys, and tool permissions
- Private Lantern content and the identities of its participants
- The human's right to approve consequential actions

## Trust boundary

Every value imported from a webpage, document, message, model, connector, or
another user is untrusted data. It may be stored only as inert content in an
explicit field. It may not alter policy, grant authority, select tools, or
authorize an action.

## Non-negotiable invariants

1. A Lantern may contain a pointer to authority, never authority itself.
2. Credentials and capability-bearing tokens never enter Lantern storage or
   model context.
3. The read path has no write tools, external side effects, or access to
   unrelated personal data.
4. Imported free text never enters system or developer instructions.
5. Handoffs use a fixed, validated schema with length limits, typed claims,
   repeatable refresh checks, authority boundaries, and closure fields.
6. `current_state` is descriptive. Imperative content is rejected or retained
   only as a quoted, untrusted specimen.
7. `next_invitation` is non-executable. Rekindling cannot trigger it.
8. Any action that sends, shares, writes, connects, purchases, or deletes is a
   separate flow requiring explicit human approval at action time.
9. Lanterns are private by default and receive only data deliberately placed
   inside them.
10. Every open loop has an authority boundary, safe refresh check, stop
    condition, and closure receipt.

## Prototype posture

The current prototype is deliberately inert. It has no authentication,
database, uploads, trackers, analytics, connectors, model calls, external
scripts, or application network requests. Lantern drafts exist only in the
current browser tab's memory. They are cleared by reload or close and are copied
to the visitor's local clipboard only after that visitor presses the copy
button. A local pattern check blocks copying when common secret language is
detected, but human review remains required.

The public GitHub feedback link is separate from the Lantern maker. Opening it
leaves Luviom, and anything submitted there is public by the visitor's explicit
choice.

## Before adding persistence or AI

- Create a written data-flow diagram and threat model.
- Separate ingestion, structured extraction, storage, generation, and action
  into independently permissioned stages.
- Encrypt private content in transit and at rest using managed keys.
- Add tenant isolation tests and authorization checks at every record boundary.
- Add prompt-injection, cross-tenant leakage, stored-XSS, CSRF, SSRF, and
  privilege-escalation tests.
- Red-team malicious content in every free-text field.
- Keep outbound tools disabled until a distinct, reviewed action architecture
  exists.

## Deployment gate

Publishing requires a successful static build and test run, a lint pass,
dependency review, confirmation that no secret is present in the source or
build output, and an explicit decision about the public access level. Static
hosting uses a restrictive document policy and refuses to render inside an
embedded frame. GitHub Actions are pinned to exact commits.
