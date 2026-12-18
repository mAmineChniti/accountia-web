---
name: gortex-app-business-invoices-5-dirs
description: 'Work in the app/business-invoices +5 dirs area — 84 symbols across 7 files (63% cohesion)'
---

# app/business-invoices +5 dirs

84 symbols | 7 files | 63% cohesion

## When to Use

Use this skill when working on files in:

- ``
- `components/app/business-invoices/IssuedInvoices.tsx`
- `components/app/business-invoices/ReceivedInvoices.tsx`
- `components/app/business-products/BusinessProducts.tsx`
- `components/app/business-purchase-orders/BusinessPurchaseOrders.tsx`
- `components/ui/chart.tsx`
- `types/services/purchaseOrdersResponses.ts`

## Key Files

| File                                                                 | Symbols                                                             |
| -------------------------------------------------------------------- | ------------------------------------------------------------------- |
| ``                                                                   | replaceAll, createElement, setAttribute, keys, reject               |
| `components/app/business-invoices/IssuedInvoices.tsx`                | queryFn                                                             |
| `components/app/business-invoices/ReceivedInvoices.tsx`              | queryFn                                                             |
| `components/app/business-products/BusinessProducts.tsx`              | sanitized, url, sanitizeCsvValue, headers, link, ...                |
| `components/app/business-purchase-orders/BusinessPurchaseOrders.tsx` | queryClient, notes, lineItems, setExpectedDelivery, removeLine, ... |
| `components/ui/chart.tsx`                                            | sanitizeChartId, value                                              |
| `types/services/purchaseOrdersResponses.ts`                          | PurchaseOrderListResponse, POLineItem, PurchaseOrder                |

## Entry Points

- `components/app/business-purchase-orders/BusinessPurchaseOrders.tsx::BusinessPurchaseOrders`
- `components/app/business-products/BusinessProducts.tsx::exportToCSV`

## Connected Communities

- **ui +18 dirs** (17 cross-edges)
- **ui +14 dirs** (6 cross-edges)
- **reusable +7 dirs** (5 cross-edges)
- **actions +11 dirs** (1 cross-edges)
- **services +8 dirs** (1 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-30")
explore(operation:"context", task:"understand app/business-invoices +5 dirs", format:"gcx")
relations(operation:"usages", target:{symbol:"components/app/business-purchase-orders/BusinessPurchaseOrders.tsx::BusinessPurchaseOrders"}, format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
