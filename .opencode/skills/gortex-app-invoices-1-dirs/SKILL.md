---
name: gortex-app-invoices-1-dirs
description: 'Work in the app/invoices +1 dirs area — 70 symbols across 2 files (55% cohesion)'
---

# app/invoices +1 dirs

70 symbols | 2 files | 55% cohesion

## When to Use

Use this skill when working on files in:

- `components/app/invoices/Invoices.tsx`
- `components/ui/select.tsx`

## Key Files

| File                                   | Symbols                                                                                    |
| -------------------------------------- | ------------------------------------------------------------------------------------------ |
| `components/app/invoices/Invoices.tsx` | setMockPaymentErrors, pageSize, setSearchQuery, isGeneratingLink, isMyBusinessesError, ... |
| `components/ui/select.tsx`             | SelectLabel, SelectGroup, SelectItem                                                       |

## Entry Points

- `components/app/invoices/Invoices.tsx::Invoices`

## Connected Communities

- **ui +18 dirs** (16 cross-edges)
- **ui +4 dirs** (8 cross-edges)
- **app/business-invoices +9 dirs** (3 cross-edges)
- **ui +14 dirs** (2 cross-edges)
- **reusable +7 dirs** (2 cross-edges)
- **ui +2 dirs** (2 cross-edges)
- **app/business-products +14 dirs** (1 cross-edges)
- **services +8 dirs** (1 cross-edges)
- **app/business-products +10 dirs** (1 cross-edges)
- **app/auth +6 dirs** (1 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-64")
explore(operation:"context", task:"understand app/invoices +1 dirs", format:"gcx")
relations(operation:"usages", target:{symbol:"components/app/invoices/Invoices.tsx::Invoices"}, format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
