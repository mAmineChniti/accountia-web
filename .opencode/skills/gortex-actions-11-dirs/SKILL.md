---
name: gortex-actions-11-dirs
description: 'Work in the actions +11 dirs area — 76 symbols across 15 files (74% cohesion)'
---

# actions +11 dirs

76 symbols | 15 files | 74% cohesion

## When to Use

Use this skill when working on files in:

- ``
- `actions/auth.ts`
- `actions/cookies.ts`
- `app/layout.tsx`
- `components/app/auth/Login.tsx`
- `components/app/auth/ResetPassword.tsx`
- `components/app/business-expenses/BusinessExpenses.tsx`
- `components/app/business-invoices/CreateBusinessInvoicePage.tsx`
- `components/app/business-products/BusinessProducts.tsx`
- `components/app/invoices/Invoices.tsx`
- `components/app/profile/Profile.tsx`
- `components/reusable/token-expiration.tsx`
- `components/reusable/user-sidebar.tsx`
- `hooks/useTokenExpiration.tsx`
- `types/services/authResponses.ts`

## Key Files

| File                                                             | Symbols                                                                                       |
| ---------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| ``                                                               | dispatchEvent, push, split, clear                                                             |
| `actions/auth.ts`                                                | tokenData, logout                                                                             |
| `actions/cookies.ts`                                             | tokenCookie, timestampMs, tokenData, cookieStore, cookieStore, ...                            |
| `app/layout.tsx`                                                 | headersList, isArabic, locale, RootLayout                                                     |
| `components/app/auth/Login.tsx`                                  | response, loginMutation.onSuccess, email, response, handleAuthSuccess, ...                    |
| `components/app/auth/ResetPassword.tsx`                          | resetPasswordMutation.onSuccess                                                               |
| `components/app/business-expenses/BusinessExpenses.tsx`          | createMutation.onSuccess                                                                      |
| `components/app/business-invoices/CreateBusinessInvoicePage.tsx` | onSuccess                                                                                     |
| `components/app/business-products/BusinessProducts.tsx`          | tableColumn, reportTitle, pageCount, i, exportToPDF, ...                                      |
| `components/app/invoices/Invoices.tsx`                           | onSuccess, data                                                                               |
| `components/app/profile/Profile.tsx`                             | deleteMutation.onSuccess                                                                      |
| `components/reusable/token-expiration.tsx`                       | TokenExpiration                                                                               |
| `components/reusable/user-sidebar.tsx`                           | logoutMutation.mutationFn, logoutMutation.onError, logoutMutation.onSuccess, handlePostLogout |
| `hooks/useTokenExpiration.tsx`                                   | lang, tokenExpiresAt, lang, timeUntilExpiry, tokenData, ...                                   |
| `types/services/authResponses.ts`                                | TwoFALoginResponse, AuthResponseDto                                                           |

## Entry Points

- `components/app/business-products/BusinessProducts.tsx::exportToPDF`

## Connected Communities

- **services +8 dirs** (4 cross-edges)
- **reusable +7 dirs** (2 cross-edges)
- **app/business-products +14 dirs** (1 cross-edges)
- **ui +4 dirs** (1 cross-edges)
- **. +4 dirs · finalizeOAuth** (1 cross-edges)
- **services +4 dirs · syncUserCookie** (1 cross-edges)
- **ui +18 dirs** (1 cross-edges)
- **. +2 dirs** (1 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-71")
explore(operation:"context", task:"understand actions +11 dirs", format:"gcx")
relations(operation:"usages", target:{symbol:"components/app/business-products/BusinessProducts.tsx::exportToPDF"}, format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
