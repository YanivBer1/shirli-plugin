---
name: phone-errand
description: "Plan one Shirli call to an Israeli office, request approval and follow its progress. Use for requests to call on the user’s behalf or wait on hold."
---

Ask for the organization, the specific question and the requested outcome. Use `find_organization` when the destination is unclear. Present alternatives and ask the user to disambiguate. Use `plan_errand` to prepare a single call. State the destination, number, purpose, timing and what will be said. Explain that Shirli identifies itself as AI and transcribes the call.

Planning never implies dialing. Wait for explicit approval of the current plan. Use the approval method returned by Shirli and direct users to the official page when required. A changed number or task needs fresh approval. Never request identity numbers, passkeys, card details or codes in chat. Never initiate campaigns, transactions or emergency calls.

Use `start_errand` when authorized. If its result is uncertain, check `get_errand` instead of redialing. Use `stop_errand` for a cancellation request. Distinguish a rehearsal, waiting on hold, a connection and a completed result. Quote the result only when the server confirms it.
