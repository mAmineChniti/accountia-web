---
name: gortex-4-dirs-recurringinvoices
description: 'Work in the . +4 dirs · RecurringInvoices area — 48 symbols across 5 files (55% cohesion)'
---

# . +4 dirs · RecurringInvoices

48 symbols | 5 files | 55% cohesion

## When to Use

Use this skill when working on files in:

- ``
- `components/app/business-client-portal/BusinessClientPortal.tsx`
- `components/app/recurring-invoices/RecurringInvoices.tsx`
- `components/ui/label.tsx`
- `types/services/recurringInvoicesResponses.ts`

## Key Files

| File                                                             | Symbols                                                   |
| ---------------------------------------------------------------- | --------------------------------------------------------- |
| ``                                                               | charAt                                                    |
| `components/app/business-client-portal/BusinessClientPortal.tsx` | setResult, setEmail, expiryDays, MAX_DAYS, setCopied, ... |
| `components/app/recurring-invoices/RecurringInvoices.tsx`        | RecurringInvoices, lineAmount, d, products, price, ...    |
| `components/ui/label.tsx`                                        | Label                                                     |
| `types/services/recurringInvoicesResponses.ts`                   | RecurringInvoiceListResponse                              |

## Entry Points

- `components/app/recurring-invoices/RecurringInvoices.tsx::RecurringInvoices`
- `components/app/business-client-portal/BusinessClientPortal.tsx::BusinessClientPortal`

## Connected Communities

- **ui +18 dirs** (10 cross-edges)
- **reusable +7 dirs** (2 cross-edges)
- **ui +14 dirs** (2 cross-edges)
- **services +8 dirs** (2 cross-edges)
- **ui +4 dirs** (1 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-7")
explore(operation:"context", task:"understand . +4 dirs · RecurringInvoices", format:"gcx")
relations(operation:"usages", target:{symbol:"components/app/recurring-invoices/RecurringInvoices.tsx::RecurringInvoices"}, format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
