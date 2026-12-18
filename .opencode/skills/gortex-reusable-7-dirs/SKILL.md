---
name: gortex-reusable-7-dirs
description: 'Work in the reusable +7 dirs area — 116 symbols across 18 files (63% cohesion)'
---

# reusable +7 dirs

116 symbols | 18 files | 63% cohesion

## When to Use

Use this skill when working on files in:

- ``
- `components/app/business-accountant/BusinessAccountant.tsx`
- `components/app/business-accountant/JobResultsView.tsx`
- `components/app/business-accountant/TaxSummaryView.tsx`
- `components/app/business-invoices/CreateBusinessInvoicePage.tsx`
- `components/app/business-products/CreateProductDialog.tsx`
- `components/app/business-products/ImportProductsDialog.tsx`
- `components/app/invoices/ImportInvoicesModal.tsx`
- `components/reusable/file-upload.tsx`
- `components/reusable/footer.tsx`
- `components/reusable/locale-switcher.tsx`
- `components/reusable/providers.tsx`
- `components/reusable/user-sidebar.tsx`
- `get-dictionary.ts`
- `i18n-config.ts`
- `lib/utils.ts`
- `proxy.ts`
- `types/services/accountantResponses.ts`

## Key Files

| File                                                             | Symbols                                                                 |
| ---------------------------------------------------------------- | ----------------------------------------------------------------------- |
| ``                                                               | some, includes, parse, contains, click, ...                             |
| `components/app/business-accountant/BusinessAccountant.tsx`      | BusinessAccountantProps                                                 |
| `components/app/business-accountant/JobResultsView.tsx`          | JobResultsViewProps                                                     |
| `components/app/business-accountant/TaxSummaryView.tsx`          | TaxSummaryViewProps                                                     |
| `components/app/business-invoices/CreateBusinessInvoicePage.tsx` | CreateBusinessInvoicePageProps                                          |
| `components/app/business-products/CreateProductDialog.tsx`       | CreateProductDialogProps                                                |
| `components/app/business-products/ImportProductsDialog.tsx`      | ImportProductsDialogProps                                               |
| `components/app/invoices/ImportInvoicesModal.tsx`                | ImportInvoicesModalProps                                                |
| `components/reusable/file-upload.tsx`                            | relatedTarget, handleChange, dragActive, i, handleDrop, ...             |
| `components/reusable/footer.tsx`                                 | FooterProps                                                             |
| `components/reusable/locale-switcher.tsx`                        | segments, getCurrentLocale, locale                                      |
| `components/reusable/providers.tsx`                              | locale, segments, getCurrentLocale                                      |
| `components/reusable/user-sidebar.tsx`                           | BusinessNavItem, businessId, lang, dictionary, getBusinessNavigation    |
| `get-dictionary.ts`                                              | Dictionary, DictionaryContent                                           |
| `i18n-config.ts`                                                 | Locale                                                                  |
| `lib/utils.ts`                                                   | isAdminRole, role                                                       |
| `proxy.ts`                                                       | timestampMs, parsed, preferredLocaleCookie, locale, detectedLocale, ... |
| `types/services/accountantResponses.ts`                          | TunisianTaxSummaryResponseDto, TaxResultsResponse, TaxBreakdown         |

## Entry Points

- `proxy.ts::proxy`
- `components/reusable/file-upload.tsx::FileUpload`

## Connected Communities

- **actions +11 dirs** (9 cross-edges)
- **services +8 dirs** (7 cross-edges)
- **ui +18 dirs** (7 cross-edges)
- **ui +4 dirs** (5 cross-edges)
- **ui +14 dirs** (5 cross-edges)
- **app/business-products +4 dirs** (4 cross-edges)
- **app/business-products +10 dirs** (2 cross-edges)
- **app/business-invoices +9 dirs** (2 cross-edges)
- **. +2 dirs** (1 cross-edges)
- **. +3 dirs · ChatCallbacks** (1 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-81")
explore(operation:"context", task:"understand reusable +7 dirs", format:"gcx")
relations(operation:"usages", target:{symbol:"proxy.ts::proxy"}, format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
