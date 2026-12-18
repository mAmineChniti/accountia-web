---
name: gortex-app-business-products-14-dirs
description: 'Work in the app/business-products +14 dirs area — 127 symbols across 20 files (76% cohesion)'
---

# app/business-products +14 dirs

127 symbols | 20 files | 76% cohesion

## When to Use

Use this skill when working on files in:

- ``
- `components/app/auth/Register.tsx`
- `components/app/business-accountant/BusinessAccountant.tsx`
- `components/app/business-client-portal/BusinessClientPortal.tsx`
- `components/app/business-expenses/BusinessExpenses.tsx`
- `components/app/business-invites/BusinessInvites.tsx`
- `components/app/business-invoices/CommentsSidebar.tsx`
- `components/app/business-invoices/CreateBusinessInvoicePage.tsx`
- `components/app/business-invoices/ReceivedInvoices.tsx`
- `components/app/business-products/BusinessProducts.tsx`
- `components/app/business-products/CreateProductDialog.tsx`
- `components/app/business-products/EditProductDialog.tsx`
- `components/app/business-products/ImportProductsDialog.tsx`
- `components/app/business-purchase-orders/BusinessPurchaseOrders.tsx`
- `components/app/business-vendors/BusinessVendors.tsx`
- `components/app/business/Business.tsx`
- `components/app/collections/CollectionsDashboard.tsx`
- `components/app/dashboard/Logs.tsx`
- `components/app/profile/Profile.tsx`
- `components/app/recurring-invoices/RecurringInvoices.tsx`

## Key Files

| File                                                                 | Symbols                                                                                                 |
| -------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| ``                                                                   | error, isNaN                                                                                            |
| `components/app/auth/Register.tsx`                                   | registerMutation.onError, error                                                                         |
| `components/app/business-accountant/BusinessAccountant.tsx`          | err, taskId, e, err, handleViewResults, ...                                                             |
| `components/app/business-client-portal/BusinessClientPortal.tsx`     | generateMutation.onError, err                                                                           |
| `components/app/business-expenses/BusinessExpenses.tsx`              | err, deleteMutation.onError, scanMutation.onError, err, err, ...                                        |
| `components/app/business-invites/BusinessInvites.tsx`                | revokeMutation.onError, resendMutation.onError, error, inviteMutation.onError, error, ...               |
| `components/app/business-invoices/CommentsSidebar.tsx`               | err, updateMutation.onError, deleteMutation.onError, createMutation.onError, err, ...                   |
| `components/app/business-invoices/CreateBusinessInvoicePage.tsx`     | onError, onError, error, errorMessage                                                                   |
| `components/app/business-invoices/ReceivedInvoices.tsx`              | onComplete                                                                                              |
| `components/app/business-products/BusinessProducts.tsx`              | err, error, bulkDeleteMutation.onError, err, deleteMutation.onError, ...                                |
| `components/app/business-products/CreateProductDialog.tsx`           | err, error, mutation.onError                                                                            |
| `components/app/business-products/EditProductDialog.tsx`             | err, mutation.onError, error                                                                            |
| `components/app/business-products/ImportProductsDialog.tsx`          | error, handleImport, mutation.onError, err                                                              |
| `components/app/business-purchase-orders/BusinessPurchaseOrders.tsx` | item, handleReceive, err, err, err, ...                                                                 |
| `components/app/business-vendors/BusinessVendors.tsx`                | deleteMutation.onError, createMutation.onError, err, err                                                |
| `components/app/business/Business.tsx`                               | message, mutationError, connectStripeMutation.onError                                                   |
| `components/app/collections/CollectionsDashboard.tsx`                | getRiskLabels, d, error\_, copied, ReminderDialog, ...                                                  |
| `components/app/dashboard/Logs.tsx`                                  | value, lang, getIntlLocale, lang, log, ...                                                              |
| `components/app/profile/Profile.tsx`                                 | data, verify2FAMutation.onSuccess                                                                       |
| `components/app/recurring-invoices/RecurringInvoices.tsx`            | createMutation.onError, deleteMutation.onError, err, resumeMutation.onError, pauseMutation.onError, ... |

## Entry Points

- `components/app/business-purchase-orders/BusinessPurchaseOrders.tsx::handleCreate`
- `components/app/business-invoices/ReceivedInvoices.tsx::onComplete@1204`

## Connected Communities

- **app/auth +6 dirs** (4 cross-edges)
- **app/business-invoices +9 dirs** (3 cross-edges)
- **actions +11 dirs** (2 cross-edges)
- **ui +14 dirs** (2 cross-edges)
- **services +8 dirs** (2 cross-edges)
- **ui +18 dirs** (1 cross-edges)
- **reusable +7 dirs** (1 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-5")
explore(operation:"context", task:"understand app/business-products +14 dirs", format:"gcx")
relations(operation:"usages", target:{symbol:"components/app/business-purchase-orders/BusinessPurchaseOrders.tsx::handleCreate"}, format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
