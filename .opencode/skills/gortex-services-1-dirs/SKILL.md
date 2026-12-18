---
name: gortex-services-1-dirs
description: 'Work in the services +1 dirs area — 34 symbols across 3 files (61% cohesion)'
---

# services +1 dirs

34 symbols | 3 files | 61% cohesion

## When to Use

Use this skill when working on files in:

- `components/app/business/Chatbot.tsx`
- `types/services/chatResponses.ts`
- `types/services/chatSchemas.ts`

## Key Files

| File                                  | Symbols                                        |
| ------------------------------------- | ---------------------------------------------- |
| `components/app/business/Chatbot.tsx` | inputValue, loadedKeyRef, e, userId, user, ... |
| `types/services/chatResponses.ts`     | ChatMessage                                    |
| `types/services/chatSchemas.ts`       | ChatMessageInput                               |

## Entry Points

- `components/app/business/Chatbot.tsx::Chatbot`

## Connected Communities

- **ui +4 dirs** (6 cross-edges)
- **ui +18 dirs** (5 cross-edges)
- **actions +11 dirs** (4 cross-edges)
- **app/business-invoices +9 dirs** (3 cross-edges)
- **app/business +2 dirs · ChatSocketClient** (2 cross-edges)
- **. +3 dirs · POST** (1 cross-edges)
- **services +8 dirs** (1 cross-edges)
- **app/business-products +14 dirs** (1 cross-edges)
- **app/business-products +10 dirs** (1 cross-edges)
- **reusable +7 dirs** (1 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-37")
explore(operation:"context", task:"understand services +1 dirs", format:"gcx")
relations(operation:"usages", target:{symbol:"components/app/business/Chatbot.tsx::Chatbot"}, format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
