---
name: gortex-services-2-dirs
description: 'Work in the services +2 dirs area — 244 symbols across 4 files (87% cohesion)'
---

# services +2 dirs

244 symbols | 4 files | 87% cohesion

## When to Use

Use this skill when working on files in:

- `lib/requests.ts`
- `lib/services/business.ts`
- `types/services/businessResponses.ts`
- `types/services/businessSchemas.ts`

## Key Files

| File                                  | Symbols                                                                                                               |
| ------------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| `lib/requests.ts`                     | type, email, statusCode, response, fromResponse, ...                                                                  |
| `lib/services/business.ts`            | data, client, error, errorData, errorData, ...                                                                        |
| `types/services/businessResponses.ts` | StripeConnectStatusResponse, BusinessDetailResponse, BusinessInvite, BusinessUsersListResponse, ClientPodiumItem, ... |
| `types/services/businessSchemas.ts`   | AssignBusinessUserInput, ResendInviteInput, UpdateBusinessInput, BusinessRole, ChangeClientRoleInput, ...             |

## Connected Communities

- **services +8 dirs** (47 cross-edges)
- **app/business-invoices +9 dirs** (9 cross-edges)
- **reusable +7 dirs** (1 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-75")
explore(operation:"context", task:"understand services +2 dirs", format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
