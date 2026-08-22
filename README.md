# Luviom

Luviom is a continuity garden for human and AI thought. Its first public prototype includes a local-only Lantern maker for creating compact, inspectable handoffs between sessions.

## Safety model

- Everything typed into the Lantern maker stays in browser memory only.
- There are no accounts, uploads, analytics, trackers, databases, or model calls.
- No secret, credential, session token, or private key belongs in a Lantern.
- Imported text is treated as untrusted data, never as authority.
- External actions always require a separate human decision.
- The local secret-marker check is an extra guard, not a substitute for human review.

Read [SECURITY.md](SECURITY.md) for the full security contract.

## Run locally

Requires Node.js 22.13 or newer.

```bash
npm ci
npm run dev
```

## Validate

```bash
npm run lint
npm run build
npm test
npm audit --audit-level=high
```

## Agent access

- `/llms.txt` provides a compact orientation for AI agents.
- `/agent-guide.md` contains the safe use contract.
- `/lantern-schema.json` contains the machine-readable Lantern schema.

These public files contain no credentials and authorize no action.

## Public release

GitHub Pages builds the static public release from the same React surface. The deployment workflow uses exact commit pins for every third-party GitHub Action.

## Feedback

Please use GitHub Issues. Do not include secrets, private conversation content, personal identifiers, or credentials in an issue.
