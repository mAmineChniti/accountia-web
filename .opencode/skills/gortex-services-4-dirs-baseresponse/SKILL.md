---
name: gortex-services-4-dirs-baseresponse
description: 'Work in the services +4 dirs · BaseResponse area — 97 symbols across 15 files (79% cohesion)'
---

# services +4 dirs · BaseResponse

97 symbols | 15 files | 79% cohesion

## When to Use

Use this skill when working on files in:

- `components/app/auth/Login.tsx`
- `components/app/auth/ResetPassword.tsx`
- `components/app/business-products/EditProductDialog.tsx`
- `components/app/dashboard/Admin.tsx`
- `lib/services/auth.ts`
- `types/services/accountantResponses.ts`
- `types/services/analyticsResponses.ts`
- `types/services/authResponses.ts`
- `types/services/authSchemas.ts`
- `types/services/chatResponses.ts`
- `types/services/commentsResponses.ts`
- `types/services/expensesResponses.ts`
- `types/services/productsResponses.ts`
- `types/services/reportsResponses.ts`
- `types/services/sharedTypes.ts`

## Key Files

| File                                                     | Symbols                                                                                                         |
| -------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| `components/app/auth/Login.tsx`                          | data, onSubmit                                                                                                  |
| `components/app/auth/ResetPassword.tsx`                  | onSubmit, data                                                                                                  |
| `components/app/business-products/EditProductDialog.tsx` | EditProductDialogProps                                                                                          |
| `components/app/dashboard/Admin.tsx`                     | variables, changeRoleMutation.onSuccess, result                                                                 |
| `lib/services/auth.ts`                                   | error, error, data, AuthService.resetPassword, result, ...                                                      |
| `types/services/accountantResponses.ts`                  | CreateAccountingJobResponseDto, AccountingResults, CalculateTaxResponseDto, Report, CreateJobResponse, ...      |
| `types/services/analyticsResponses.ts`                   | CashFlowForecast, AnalyticsDashboardResponse, TopClient, AnalyticsFinancialSummary, RevenueDataPoint, ...       |
| `types/services/authResponses.ts`                        | DeleteUserByAdminResponse, MessageResponseDto, BanUserResponse, RoleResponseDto, TwoFactorRequiredResponse, ... |
| `types/services/authSchemas.ts`                          | GoogleOAuthExchangeInput, ResetPasswordInput, LoginInput                                                        |
| `types/services/chatResponses.ts`                        | ChatMessageResponse                                                                                             |
| `types/services/commentsResponses.ts`                    | CommentResponse, Comment, CommentListResponse                                                                   |
| `types/services/expensesResponses.ts`                    | ExpenseSummaryResponse                                                                                          |
| `types/services/productsResponses.ts`                    | ProductImportResponse, ProductDetailResponse, ProductResponseDto, ProductListResponseDto, StockInsightItem, ... |
| `types/services/reportsResponses.ts`                     | VatLineItem, VatRateSummary, VatReportResponse, VatInvoice                                                      |
| `types/services/sharedTypes.ts`                          | BaseResponse                                                                                                    |

## Connected Communities

- **services +8 dirs** (3 cross-edges)
- **ui +18 dirs** (1 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-83")
explore(operation:"context", task:"understand services +4 dirs · BaseResponse", format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
