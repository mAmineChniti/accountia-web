---
name: gortex-ui-14-dirs
description: 'Work in the ui +14 dirs area — 333 symbols across 27 files (68% cohesion)'
---

# ui +14 dirs

333 symbols | 27 files | 68% cohesion

## When to Use

Use this skill when working on files in:

- ``
- `components/app/auth/Register.tsx`
- `components/app/auth/ResetPassword.tsx`
- `components/app/business-accountant/BusinessAccountant.tsx`
- `components/app/business-application/BusinessApplication.tsx`
- `components/app/business-expenses/BusinessExpenses.tsx`
- `components/app/business-invites/BusinessInvites.tsx`
- `components/app/business-invoices/CreateBusinessInvoicePage.tsx`
- `components/app/business-products/CreateProductDialog.tsx`
- `components/app/business-products/EditProductDialog.tsx`
- `components/app/business-vendors/BusinessVendors.tsx`
- `components/app/dashboard/Admin.tsx`
- `components/app/profile/Profile.tsx`
- `components/reusable/theme-toggle.tsx`
- `components/ui/button.tsx`
- `components/ui/combobox.tsx`
- `components/ui/dialog.tsx`
- `components/ui/dropdown-menu.tsx`
- `components/ui/form.tsx`
- `components/ui/input-otp.tsx`
- `components/ui/input.tsx`
- `components/ui/popover.tsx`
- `components/ui/tabs.tsx`
- `components/ui/textarea.tsx`
- `lib/date-utils.ts`
- `types/services/expensesResponses.ts`
- `types/services/vendorsResponses.ts`

## Key Files

| File                                                             | Symbols                                                                                       |
| ---------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| ``                                                               | toLowerCase, reduce, padStart, parseFloat                                                     |
| `components/app/auth/Register.tsx`                               | unconfirmedEmail, showSuccessDialog, setShowPassword, handleResendConfirmation, Register, ... |
| `components/app/auth/ResetPassword.tsx`                          | form, searchParams, ResetPasswordPage, queryClient, onSubmit, ...                             |
| `components/app/business-accountant/BusinessAccountant.tsx`      | handleCreateJob                                                                               |
| `components/app/business-application/BusinessApplication.tsx`    | setShowSuccessDialog, BusinessApplication, queryClient, t, isPending, ...                     |
| `components/app/business-expenses/BusinessExpenses.tsx`          | rejectNote, scanResult, createOpen, setScanResult, scanMutation, ...                          |
| `components/app/business-invites/BusinessInvites.tsx`            | getInviteStatus, handleConfirmSend, data, t, inviteMutation, ...                              |
| `components/app/business-invoices/CreateBusinessInvoicePage.tsx` | handleBusinessSelect, defaultDates, queryClient, handleProductSelect, t, ...                  |
| `components/app/business-products/CreateProductDialog.tsx`       | form, open, setOpen, mutation, t, ...                                                         |
| `components/app/business-products/EditProductDialog.tsx`         | mutation, t, form, EditProductDialog, setOpen, ...                                            |
| `components/app/business-vendors/BusinessVendors.tsx`            | queryClient, currentPage, search, setSearch, createMutation, ...                              |
| `components/app/dashboard/Admin.tsx`                             | changingRoleUserId, setBanReason, search, banningUserId, deleteMutation, ...                  |
| `components/app/profile/Profile.tsx`                             | accountForm, twoFADialogOpen, onSubmitSecurity, showPassword, setTwoFASetup, ...              |
| `components/reusable/theme-toggle.tsx`                           | ModeToggle, setTheme                                                                          |
| `components/ui/button.tsx`                                       | Button, Comp                                                                                  |
| `components/ui/combobox.tsx`                                     | ComboboxContent, ComboboxList, ComboboxEmpty, ComboboxItem                                    |
| `components/ui/dialog.tsx`                                       | DialogFooter, DialogDescription, Dialog, DialogContent, DialogPortal, ...                     |
| `components/ui/dropdown-menu.tsx`                                | DropdownMenuContent, DropdownMenuTrigger, DropdownMenu, DropdownMenuItem                      |
| `components/ui/form.tsx`                                         | id, error, error, FormItem, error, ...                                                        |
| `components/ui/input-otp.tsx`                                    | isActive, hasFakeCaret, InputOTPSlot, char, inputOTPContext                                   |
| `components/ui/input.tsx`                                        | Input                                                                                         |
| `components/ui/popover.tsx`                                      | Popover, PopoverTrigger                                                                       |
| `components/ui/tabs.tsx`                                         | TabsTrigger, TabsContent                                                                      |
| `components/ui/textarea.tsx`                                     | Textarea                                                                                      |
| `lib/date-utils.ts`                                              | getCalendarDirection, lang, lang, getCalendarLocale, isoToDate, ...                           |
| `types/services/expensesResponses.ts`                            | ExpenseListResponse                                                                           |
| `types/services/vendorsResponses.ts`                             | VendorListResponse                                                                            |

## Entry Points

- `components/app/dashboard/Admin.tsx::Admin`
- `components/app/profile/Profile.tsx::Profile`
- `components/app/business-expenses/BusinessExpenses.tsx::BusinessExpenses`
- `components/app/business-invoices/CreateBusinessInvoicePage.tsx::CreateBusinessInvoicePage`
- `components/app/business-vendors/BusinessVendors.tsx::BusinessVendors`

## Connected Communities

- **ui +18 dirs** (33 cross-edges)
- **ui +4 dirs** (25 cross-edges)
- **app/business-invoices +9 dirs** (13 cross-edges)
- **reusable +7 dirs** (9 cross-edges)
- **actions +11 dirs** (8 cross-edges)
- **services +8 dirs** (7 cross-edges)
- **ui +2 dirs** (5 cross-edges)
- **app/business-products +14 dirs** (4 cross-edges)
- **. +4 dirs · RecurringInvoices** (3 cross-edges)
- **app/business-invoices +5 dirs** (1 cross-edges)
- **app/auth +6 dirs** (1 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-63")
explore(operation:"context", task:"understand ui +14 dirs", format:"gcx")
relations(operation:"usages", target:{symbol:"components/app/dashboard/Admin.tsx::Admin"}, format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
