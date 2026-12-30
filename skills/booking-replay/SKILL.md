---
name: booking-replay
description: "Reproduce dropped, doubled or time-shifted Shirli appointments in a repository's calendar importer. Run offline contract checks and turn a failing case into a regression test. Use for calendar exports, pagination, Hebrew booking outcomes and Israel clock changes."
---

# Replay a booking import in the current repository

Work locally with synthetic fixtures. This skill never needs a Shirli login, MCP call, real booking, transcript, API key or external calendar. Do not read customer exports or load production configuration. The caller may supply the symptom in plain language.

1. Identify the calendar consumer and its test boundary. Find callers of `list_appointments`, `next_cursor`, or the booking projection, and the closest existing tests. Read the repository's test instructions. Identify the file and function you intend to exercise. If no consumer exists, demonstrate the fixtures and stop with an integration sketch. Do not claim coverage of the project.
2. Use Node 20+ in the directory containing this skill. Inspect [the fixture runner](scripts/replay.mjs), [example adapter](scripts/example.mjs), [contract](scripts/contract.test.mjs) and [deliberately faulty adapters](scripts/faults.test.mjs). Run `node --test scripts/contract.test.mjs scripts/faults.test.mjs`. A green baseline only verifies the kit.
3. For a JS consumer, use a fresh directory under its existing test tree. Copy the runner and contract there without overwriting files. Replace the example import in the **copy** with a small test adapter around the real function. Inject the supplied list function as its only transport. Use the project's equivalent mocking facility in other languages. Never import an entry point that performs real I/O. If no isolated seam exists, propose a boundary and stop.
4. Project the consumer's result into the four columns below. Keep conversions under test in the consumer. Do not derive missing values from the fixture, fix an offset in the adapter, or call the reference implementation to satisfy the test. Report unsupported columns explicitly and narrow the test when the consumer intentionally aggregates or filters.
5. Run the isolated test under UTC and Asia/Jerusalem. Pin the smallest counterexample in the project's normal test format. If asked to fix the code, change only the implicated mapping or loop, run both zones again and then the surrounding suite. Do not push or file an issue without a request.

## Adapter contract

Export `async function collect(list, query)`. Pass the original inclusive dates and status filter with each request. The list function supplies synthetic pages shaped like the appointment subset of the tool result. Continue with the opaque cursor until it is null. The runner rejects extra requests and missing pages. The test expects an unordered multiset of rows.

| Column | Meaning |
|---|---|
| 0 | Start instant in ISO UTC with milliseconds |
| 1 | Actual elapsed minutes between instants |
| 2 | Outcome mapped from נקבע, הגיע, בוטל, לא הגיע to booked, attended, cancelled, no_show respectively |
| 3 | Date of the start in the business timezone, YYYY-MM-DD |

Two equal time slots may represent distinct bookings. A wall time can repeat when the clocks change. The fixture includes both conditions. The four columns are a test projection, not an MCP response format.

Finish with the consumer path, failing case, expected and observed synthetic value, minimal diff and test commands with outcomes. Distinguish kit-only results from results on the repository. Keep customer data out of the report.
