---
name: gortex-app-business-products-4-dirs
description: 'Work in the app/business-products +4 dirs area — 32 symbols across 6 files (74% cohesion)'
---

# app/business-products +4 dirs

32 symbols | 6 files | 74% cohesion

## When to Use

Use this skill when working on files in:

- `components/app/business-products/BusinessProducts.tsx`
- `components/app/business-products/ImportProductsDialog.tsx`
- `components/app/invoices/ImportInvoicesModal.tsx`
- `components/reusable/notifications.tsx`
- `lib/icu-formatter.ts`
- `types/services/invoicesResponses.ts`

## Key Files

| File                                                        | Symbols                                                     |
| ----------------------------------------------------------- | ----------------------------------------------------------- |
| `components/app/business-products/BusinessProducts.tsx`     | result, bulkDeleteMutation.onSuccess                        |
| `components/app/business-products/ImportProductsDialog.tsx` | result, mutation.onSuccess                                  |
| `components/app/invoices/ImportInvoicesModal.tsx`           | onSuccess, successMessage, data, isPdf, failureMessage, ... |
| `components/reusable/notifications.tsx`                     | seconds, date, getRelativeTime, dateString, hours, ...      |
| `lib/icu-formatter.ts`                                      | message, key, formatter, value, values, ...                 |
| `types/services/invoicesResponses.ts`                       | BulkImportInvoicesResponseDto, BulkImportResultItem         |

## Connected Communities

- **services +8 dirs** (3 cross-edges)
- **ui +18 dirs** (1 cross-edges)
- **app/business-products +10 dirs** (1 cross-edges)
- **ui +14 dirs** (1 cross-edges)
- **app/business-products +14 dirs** (1 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-73")
explore(operation:"context", task:"understand app/business-products +4 dirs", format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
