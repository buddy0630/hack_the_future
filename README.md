
# Civic Voice

A civic issues platform UI with a clean layout and a pluggable mock API, so you can later swap in a real backend without changing the UI code.

## Run locally

1. Install deps:

```bash
npm i
```

2. Start dev server:

```bash
npm run dev
```

## Mock API service

All data access goes through `src/lib/api.ts`, which provides async functions that simulate a backend using in-memory data:

- `fetchIssues()`
- `fetchIssueById(id)`
- `getTrendingIssues(limit?)`
- `voteIssue(id, up)`
- `fetchCommentsByIssue(issueId)`
- `addComment(issueId, author, text)`
- `createIssue(payload)`
- `getMetaStats()`
- `getCategories()` / `getDistricts()`
- `resetMockData()`

These APIs return Promises and add small artificial delays to mimic network latency. Pages (`Home`, `IssueDetail`, `Categories`, `PostIssue`) are already wired to use these functions.

### Replace with a real backend later

Swap the implementations inside `src/lib/api.ts` with real HTTP calls (e.g., `fetch`/`axios`). Keep the same function names and return types to avoid UI changes. For example:

```ts
export async function fetchIssues() {
  const res = await fetch('/api/issues');
  return await res.json();
}
```

You can also keep the mock as a fallback for local development and gate real calls with an env flag.

## Design & layout

- Responsive layout with sticky header, clear sections, and accessible controls.
- Filterable/sortable list on Home with empty states and helpful toasts.
- Issue detail includes status, timeline, comments, and a location placeholder.
- Categories page aggregates stats from the service.
- Post Issue form uses validation and submits via the service.

## Notes

- Mock seed data lives in `src/lib/mock-data.ts` and types in `src/lib/types.ts`.
- If things get out of sync during testing, call `resetMockData()` from the dev console to restore the seed state.
  
