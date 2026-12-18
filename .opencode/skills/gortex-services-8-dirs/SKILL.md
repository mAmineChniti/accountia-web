---
name: gortex-services-8-dirs
description: 'Work in the services +8 dirs area — 554 symbols across 36 files (87% cohesion)'
---

# services +8 dirs

554 symbols | 36 files | 87% cohesion

## When to Use

Use this skill when working on files in:

- ``
- `components/app/auth/OAuthCallback.tsx`
- `components/app/business-accountant/BusinessAccountant.tsx`
- `components/app/dashboard/BusinessManagement.tsx`
- `components/app/portal/ClientPortal.tsx`
- `components/app/recurring-invoices/RecurringInvoices.tsx`
- `external-call::stdlib:ky`
- `lib/requests.ts`
- `lib/services/accountant.ts`
- `lib/services/analytics.ts`
- `lib/services/audit.ts`
- `lib/services/auth.ts`
- `lib/services/chat.ts`
- `lib/services/client-portal-admin.ts`
- `lib/services/collections.ts`
- `lib/services/comments.ts`
- `lib/services/expenses.ts`
- `lib/services/invoices.ts`
- `lib/services/notifications.ts`
- `lib/services/products.ts`
- `lib/services/purchase-orders.ts`
- `lib/services/recurring-invoices.ts`
- `lib/services/reports.ts`
- `lib/services/service-error.ts`
- `lib/services/vendors.ts`
- `types/services/accountantSchemas.ts`
- `types/services/authResponses.ts`
- `types/services/authSchemas.ts`
- `types/services/expensesResponses.ts`
- `types/services/expensesSchemas.ts`
- `types/services/invoicesResponses.ts`
- `types/services/invoicesSchemas.ts`
- `types/services/notificationsResponses.ts`
- `types/services/purchaseOrdersResponses.ts`
- `types/services/recurringInvoicesResponses.ts`
- `types/services/vendorsResponses.ts`

## Key Files

| File                                                        | Symbols                                                                                                                        |
| ----------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| ``                                                          | replace, delete, get                                                                                                           |
| `components/app/auth/OAuthCallback.tsx`                     | setRuntimeError, parseError, OAuthCallback, runtimeError, searchParams, ...                                                    |
| `components/app/business-accountant/BusinessAccountant.tsx` | data, createJobMutation.mutationFn                                                                                             |
| `components/app/dashboard/BusinessManagement.tsx`           | variables, \_\_, reviewMutation.onSettled                                                                                      |
| `components/app/portal/ClientPortal.tsx`                    | url, queryFn, queryFn, url, url, ...                                                                                           |
| `components/app/recurring-invoices/RecurringInvoices.tsx`   | id, deleteMutation.mutationFn                                                                                                  |
| `external-call::stdlib:ky`                                  | ky                                                                                                                             |
| `lib/requests.ts`                                           | createAuthenticatedClient                                                                                                      |
| `lib/services/accountant.ts`                                | params, result, searchParams, searchParams, AccountantService.listJobs, ...                                                    |
| `lib/services/analytics.ts`                                 | error, client, searchParams, params, AnalyticsService.getDashboard                                                             |
| `lib/services/audit.ts`                                     | action, client, page, result, limit, ...                                                                                       |
| `lib/services/auth.ts`                                      | client, AuthService.deleteUser, AuthService.unbanUser, error, data, ...                                                        |
| `lib/services/chat.ts`                                      | data, sendMessage                                                                                                              |
| `lib/services/client-portal-admin.ts`                       | GeneratePortalTokenResponse, client, data, ClientPortalAdminService.generateToken, error                                       |
| `lib/services/collections.ts`                               | endpoint, CollectionsService.generateReminder, error, businessId, client, ...                                                  |
| `lib/services/comments.ts`                                  | client, error, data, businessId, error, ...                                                                                    |
| `lib/services/expenses.ts`                                  | businessId, ExpensesService.getExpenseById, data, client, file, ...                                                            |
| `lib/services/invoices.ts`                                  | client, data, formData, error, client, ...                                                                                     |
| `lib/services/notifications.ts`                             | error, error, error, NotificationsService.markAsRead, client, ...                                                              |
| `lib/services/products.ts`                                  | ProductsService.deleteProduct, client, id, error, payload, ...                                                                 |
| `lib/services/purchase-orders.ts`                           | data, id, client, data, client, ...                                                                                            |
| `lib/services/recurring-invoices.ts`                        | params, data, id, businessId, data, ...                                                                                        |
| `lib/services/reports.ts`                                   | params, ReportsService.getVatReport, error, client, searchParams                                                               |
| `lib/services/service-error.ts`                             | errorData, handleServiceError, error                                                                                           |
| `lib/services/vendors.ts`                                   | VendorsService.getVendors, VendorsService.getVendorById, error, VendorsService.deleteVendor, data, ...                         |
| `types/services/accountantSchemas.ts`                       | CreateAccountingJobInput, CalculateTaxesQuery, GetTaxesQuery, ListAccountingJobsQuery, GetJobResultsParams, ...                |
| `types/services/authResponses.ts`                           | FetchUserResponse, TwoFASetupResponse, UserStripeOnboardingLinkResponse, UserStripeConnectStatusResponse, TwoFAVerifyResponse  |
| `types/services/authSchemas.ts`                             | TwoFAVerifyInput, TwoFADisableInput, ResendConfirmationInput, TwoFALoginInput, FetchUserByIdInput, ...                         |
| `types/services/expensesResponses.ts`                       | ExtractedReceiptData, ExpenseResponse, Expense                                                                                 |
| `types/services/expensesSchemas.ts`                         | ReviewExpenseInput, UpdateExpenseInput                                                                                         |
| `types/services/invoicesResponses.ts`                       | InvoiceListResponseDto, InvoiceRecipientType, InvoicePaymentConfirmResponse, InvoiceRecipientResponseDto, InvoiceResponse, ... |
| `types/services/invoicesSchemas.ts`                         | CreateInvoiceCheckoutSessionInput, TransitionInvoiceInput, UpdateInvoiceInput, MockInvoicePaymentInput                         |
| `types/services/notificationsResponses.ts`                  | Notification, NotificationType, NotificationListResponse                                                                       |
| `types/services/purchaseOrdersResponses.ts`                 | PurchaseOrderResponse                                                                                                          |
| `types/services/recurringInvoicesResponses.ts`              | RecurringInvoiceResponse, RecurringLineItem, RecurringInvoice                                                                  |
| `types/services/vendorsResponses.ts`                        | Vendor, VendorResponse                                                                                                         |

## Entry Points

- `components/app/auth/OAuthCallback.tsx::OAuthCallback`

## Connected Communities

- **app/business-invoices +9 dirs** (2 cross-edges)
- **services +2 dirs** (2 cross-edges)
- **actions +11 dirs** (1 cross-edges)
- **. +4 dirs · finalizeOAuth** (1 cross-edges)
- **app/business-products +10 dirs** (1 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-79")
explore(operation:"context", task:"understand services +8 dirs", format:"gcx")
relations(operation:"usages", target:{symbol:"components/app/auth/OAuthCallback.tsx::OAuthCallback"}, format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
