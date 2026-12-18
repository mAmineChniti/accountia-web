---
name: gortex-app-business-products-10-dirs
description: 'Work in the app/business-products +10 dirs area — 62 symbols across 16 files (71% cohesion)'
---

# app/business-products +10 dirs

62 symbols | 16 files | 71% cohesion

## When to Use

Use this skill when working on files in:

- ``
- `components/app/auth/ForgotPassword.tsx`
- `components/app/business-invoices/ReceivedInvoices.tsx`
- `components/app/business-products/BusinessProducts.tsx`
- `components/app/business-products/ImportProductsDialog.tsx`
- `components/app/dashboard/BusinessManagement.tsx`
- `components/app/invoices/ImportInvoicesModal.tsx`
- `components/app/invoices/Invoices.tsx`
- `components/reusable/focus-route-handler.tsx`
- `components/reusable/user-sidebar.tsx`
- `components/ui/input-group.tsx`
- `hooks/use-focus-route.ts`
- `hooks/useNotifications.ts`
- `lib/services/auth.ts`
- `types/services/authSchemas.ts`
- `types/services/invoicesResponses.ts`

## Key Files

| File                                                        | Symbols                                                                               |
| ----------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| ``                                                          | endsWith, has, focus, querySelector, add                                              |
| `components/app/auth/ForgotPassword.tsx`                    | form, onSubmit, onSubmit, ForgotPassword, data, ...                                   |
| `components/app/business-invoices/ReceivedInvoices.tsx`     | invoice, invoice, canPayInvoice, mutationFn                                           |
| `components/app/business-products/BusinessProducts.tsx`     | productId, toggleProductSelection                                                     |
| `components/app/business-products/ImportProductsDialog.tsx` | file, handleFileSelect, isValidFile, file, fileName                                   |
| `components/app/dashboard/BusinessManagement.tsx`           | reviewMutation.onMutate                                                               |
| `components/app/invoices/ImportInvoicesModal.tsx`           | handleFileSelect, fileName, file, isValidFile, file                                   |
| `components/app/invoices/Invoices.tsx`                      | canPayInvoice, invoice, mutationFn, invoice                                           |
| `components/reusable/focus-route-handler.tsx`               | FocusRouteHandler                                                                     |
| `components/reusable/user-sidebar.tsx`                      | newExpanded, businessId, toggleBusinessExpanded                                       |
| `components/ui/input-group.tsx`                             | InputGroupAddon, inputGroupAddonVariants                                              |
| `hooks/use-focus-route.ts`                                  | pathname, useFocusRoute                                                               |
| `hooks/useNotifications.ts`                                 | backendUrl, pathname, url, socketUrl, initSocket, ...                                 |
| `lib/services/auth.ts`                                      | AuthService.getGoogleAuthUrl, url, redirectUri, options, baseUrl                      |
| `types/services/authSchemas.ts`                             | ForgotPasswordInput                                                                   |
| `types/services/invoicesResponses.ts`                       | ReceivedInvoiceListResponse, InvoiceReceiptListResponseDto, InvoiceReceiptResponseDto |

## Entry Points

- `hooks/useNotifications.ts::initSocket`

## Connected Communities

- **ui +18 dirs** (4 cross-edges)
- **app/business-products +14 dirs** (3 cross-edges)
- **services +8 dirs** (2 cross-edges)
- **reusable +7 dirs** (2 cross-edges)
- **ui +14 dirs** (2 cross-edges)
- **actions +11 dirs** (1 cross-edges)
- **. +3 dirs · POST** (1 cross-edges)
- **app/business +2 dirs · ChatSocketClient** (1 cross-edges)
- **ui +4 dirs** (1 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-69")
explore(operation:"context", task:"understand app/business-products +10 dirs", format:"gcx")
relations(operation:"usages", target:{symbol:"hooks/useNotifications.ts::initSocket"}, format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
