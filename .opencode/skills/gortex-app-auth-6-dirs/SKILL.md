---
name: gortex-app-auth-6-dirs
description: 'Work in the app/auth +6 dirs area — 85 symbols across 11 files (71% cohesion)'
---

# app/auth +6 dirs

85 symbols | 11 files | 71% cohesion

## When to Use

Use this skill when working on files in:

- `components/app/auth/Login.tsx`
- `components/app/auth/Register.tsx`
- `components/app/auth/ResetPassword.tsx`
- `components/app/business-application/BusinessApplication.tsx`
- `components/app/business-invoices/ReceivedInvoices.tsx`
- `components/app/dashboard/Admin.tsx`
- `components/app/dashboard/BusinessManagement.tsx`
- `components/app/invoices/ImportInvoicesModal.tsx`
- `components/app/invoices/Invoices.tsx`
- `components/app/profile/Profile.tsx`
- `lib/error-localization.ts`

## Key Files

| File                                                          | Symbols                                                                   |
| ------------------------------------------------------------- | ------------------------------------------------------------------------- |
| `components/app/auth/Login.tsx`                               | handleOtpSubmit, Login, e, handleAuthSuccess, setShowPassword, ...        |
| `components/app/auth/Register.tsx`                            | handleResendConfirmation, error                                           |
| `components/app/auth/ResetPassword.tsx`                       | message, resetPasswordMutation.onError, err                               |
| `components/app/business-application/BusinessApplication.tsx` | applicationMutation.onError, error                                        |
| `components/app/business-invoices/ReceivedInvoices.tsx`       | onError, onError, error, error                                            |
| `components/app/dashboard/Admin.tsx`                          | banMutation.onError, error, error, changeRoleMutation.onError, error, ... |
| `components/app/dashboard/BusinessManagement.tsx`             | deleteBusinessMutation.onError, reviewMutation.onError, error, error      |
| `components/app/invoices/ImportInvoicesModal.tsx`             | onError, error, errorMessage                                              |
| `components/app/invoices/Invoices.tsx`                        | onError, error, onError, error, onError, ...                              |
| `components/app/profile/Profile.tsx`                          | error, error, deleteMutation.onError, error, mutation.onError, ...        |
| `lib/error-localization.ts`                                   | extractErrorType, lowerMessage, type, fallback, messageKey, ...           |

## Entry Points

- `components/app/auth/Login.tsx::Login`

## Connected Communities

- **app/business-products +14 dirs** (19 cross-edges)
- **reusable +7 dirs** (2 cross-edges)
- **services +8 dirs** (2 cross-edges)
- **ui +14 dirs** (1 cross-edges)
- **ui +18 dirs** (1 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-72")
explore(operation:"context", task:"understand app/auth +6 dirs", format:"gcx")
relations(operation:"usages", target:{symbol:"components/app/auth/Login.tsx::Login"}, format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
