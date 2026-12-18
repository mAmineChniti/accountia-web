---
name: gortex-app-business-invoices-9-dirs
description: 'Work in the app/business-invoices +9 dirs area — 86 symbols across 16 files (60% cohesion)'
---

# app/business-invoices +9 dirs

86 symbols | 16 files | 60% cohesion

## When to Use

Use this skill when working on files in:

- ``
- `components/app/business-client-portal/BusinessClientPortal.tsx`
- `components/app/business-invoices/CommentsSidebar.tsx`
- `components/app/business-invoices/CreateBusinessInvoicePage.tsx`
- `components/app/business-invoices/ReceivedInvoices.tsx`
- `components/app/business-products/BusinessProducts.tsx`
- `components/app/business/Business.tsx`
- `components/app/business/Chatbot.tsx`
- `components/app/dashboard/BusinessManagement.tsx`
- `components/app/dashboard/Logs.tsx`
- `components/app/invoices/ImportInvoicesModal.tsx`
- `components/app/invoices/Invoices.tsx`
- `components/app/recurring-invoices/RecurringInvoices.tsx`
- `lib/services/products.ts`
- `types/services/productsResponses.ts`
- `types/services/productsSchemas.ts`

## Key Files

| File                                                             | Symbols                                                                         |
| ---------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| ``                                                               | trim, parseInt, values                                                          |
| `components/app/business-client-portal/BusinessClientPortal.tsx` | sanitizedDays, generateMutation.mutationFn, parsedDays, handleGenerate          |
| `components/app/business-invoices/CommentsSidebar.tsx`           | setEditBody, currentUser, CommentsSidebar, newComment, isLoading, ...           |
| `components/app/business-invoices/CreateBusinessInvoicePage.tsx` | client, clientId, handleClientSelect, displayName                               |
| `components/app/business-invoices/ReceivedInvoices.tsx`          | errors, validateMockPaymentForm, v                                              |
| `components/app/business-products/BusinessProducts.tsx`          | data, bulkDeleteMutation.mutationFn                                             |
| `components/app/business/Business.tsx`                           | key, getStatusColorClass, status                                                |
| `components/app/business/Chatbot.tsx`                            | text, renderTextWithBold, parts, lines, FormattedContent                        |
| `components/app/dashboard/BusinessManagement.tsx`                | notes, submitRejectReview                                                       |
| `components/app/dashboard/Logs.tsx`                              | value, isAuditAction                                                            |
| `components/app/invoices/ImportInvoicesModal.tsx`                | selectedFile, ImportInvoicesModal, setFileError, handleImport, queryClient, ... |
| `components/app/invoices/Invoices.tsx`                           | errors, validateMockPaymentForm, v                                              |
| `components/app/recurring-invoices/RecurringInvoices.tsx`        | payload, handleCreate                                                           |
| `lib/services/products.ts`                                       | result, error, data, businessId, error, ...                                     |
| `types/services/productsResponses.ts`                            | BulkDeleteProductsResponse                                                      |
| `types/services/productsSchemas.ts`                              | BulkDeleteProductsInput                                                         |

## Entry Points

- `components/app/business-invoices/CommentsSidebar.tsx::CommentsSidebar`
- `components/app/recurring-invoices/RecurringInvoices.tsx::handleCreate`

## Connected Communities

- **ui +18 dirs** (10 cross-edges)
- **app/business-products +14 dirs** (6 cross-edges)
- **reusable +7 dirs** (6 cross-edges)
- **services +8 dirs** (6 cross-edges)
- **actions +11 dirs** (2 cross-edges)
- **ui +4 dirs** (1 cross-edges)
- **ui +14 dirs** (1 cross-edges)
- **app/business-products +10 dirs** (1 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-55")
explore(operation:"context", task:"understand app/business-invoices +9 dirs", format:"gcx")
relations(operation:"usages", target:{symbol:"components/app/business-invoices/CommentsSidebar.tsx::CommentsSidebar"}, format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
