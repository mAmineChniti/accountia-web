---
name: gortex-services-4-dirs-syncusercookie
description: 'Work in the services +4 dirs · syncUserCookie area — 31 symbols across 6 files (78% cohesion)'
---

# services +4 dirs · syncUserCookie

31 symbols | 6 files | 78% cohesion

## When to Use

Use this skill when working on files in:

- `actions/cookies.ts`
- `components/app/profile/Profile.tsx`
- `lib/services/auth.ts`
- `types/auth.ts`
- `types/services/authResponses.ts`
- `types/services/authSchemas.ts`

## Key Files

| File                                 | Symbols                                                    |
| ------------------------------------ | ---------------------------------------------------------- |
| `actions/cookies.ts`                 | maxAge, userData, cookieStore, getAuthStatus, getUser, ... |
| `components/app/profile/Profile.tsx` | data, data, onSubmitAccount, mutation.mutationFn           |
| `lib/services/auth.ts`               | AuthService.patchUser, data, user, client, result, ...     |
| `types/auth.ts`                      | UserCookieData                                             |
| `types/services/authResponses.ts`    | UpdateUserResponse                                         |
| `types/services/authSchemas.ts`      | UpdateUserInput                                            |

## Connected Communities

- **services +8 dirs** (5 cross-edges)
- **reusable +7 dirs** (1 cross-edges)
- **. +3 dirs · POST** (1 cross-edges)
- **actions +11 dirs** (1 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-74")
explore(operation:"context", task:"understand services +4 dirs · syncUserCookie", format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
