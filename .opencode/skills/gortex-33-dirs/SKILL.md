---
name: gortex-33-dirs
description: 'Work in the . +33 dirs area — 120 symbols across 34 files (89% cohesion)'
---

# . +33 dirs

120 symbols | 34 files | 89% cohesion

## When to Use

Use this skill when working on files in:

- `app/[lang]/(admin)/dashboard/admin/page.tsx`
- `app/[lang]/(admin)/dashboard/businesses/page.tsx`
- `app/[lang]/(admin)/dashboard/logs/page.tsx`
- `app/[lang]/(protected)/business-application/page.tsx`
- `app/[lang]/(protected)/business/[businessId]/accountant/page.tsx`
- `app/[lang]/(protected)/business/[businessId]/analytics/page.tsx`
- `app/[lang]/(protected)/business/[businessId]/client-portal/page.tsx`
- `app/[lang]/(protected)/business/[businessId]/collections/page.tsx`
- `app/[lang]/(protected)/business/[businessId]/company-invoices/page.tsx`
- `app/[lang]/(protected)/business/[businessId]/expenses/page.tsx`
- `app/[lang]/(protected)/business/[businessId]/invites/page.tsx`
- `app/[lang]/(protected)/business/[businessId]/invoices/create/page.tsx`
- `app/[lang]/(protected)/business/[businessId]/invoices/page.tsx`
- `app/[lang]/(protected)/business/[businessId]/members/page.tsx`
- `app/[lang]/(protected)/business/[businessId]/page.tsx`
- `app/[lang]/(protected)/business/[businessId]/products/page.tsx`
- `app/[lang]/(protected)/business/[businessId]/purchase-orders/page.tsx`
- `app/[lang]/(protected)/business/[businessId]/recurring-invoices/page.tsx`
- `app/[lang]/(protected)/business/[businessId]/reports/page.tsx`
- `app/[lang]/(protected)/business/[businessId]/statistics/page.tsx`
- `app/[lang]/(protected)/business/[businessId]/vendors/page.tsx`
- `app/[lang]/(protected)/invoices/page.tsx`
- `app/[lang]/(protected)/profile/page.tsx`
- `app/[lang]/(public)/auth/callback/page.tsx`
- `app/[lang]/(public)/forgot-password/page.tsx`
- `app/[lang]/(public)/login/page.tsx`
- `app/[lang]/(public)/portal/[token]/page.tsx`
- `app/[lang]/(public)/register/page.tsx`
- `app/[lang]/(public)/reset-password/page.tsx`
- `app/[lang]/layout.tsx`
- `app/not-found.tsx`
- `components/reusable/footer.tsx`
- `get-dictionary.ts`
- `types/services/collectionsResponses.ts`

## Key Files

| File                                                                       | Symbols                                                       |
| -------------------------------------------------------------------------- | ------------------------------------------------------------- |
| `app/[lang]/(admin)/dashboard/admin/page.tsx`                              | lang, dictionary, AdminPage                                   |
| `app/[lang]/(admin)/dashboard/businesses/page.tsx`                         | dictionary, BusinessManagementPage, lang                      |
| `app/[lang]/(admin)/dashboard/logs/page.tsx`                               | lang, dictionary, LogsPage                                    |
| `app/[lang]/(protected)/business-application/page.tsx`                     | dictionary, lang, BusinessApplicationPage                     |
| `app/[lang]/(protected)/business/[businessId]/accountant/page.tsx`         | lang, businessId, BusinessAccountantPage, dictionary          |
| `app/[lang]/(protected)/business/[businessId]/analytics/page.tsx`          | dictionary, businessId, lang, AnalyticsPage                   |
| `app/[lang]/(protected)/business/[businessId]/client-portal/page.tsx`      | dictionary, businessId, lang, ClientPortalPage                |
| `app/[lang]/(protected)/business/[businessId]/collections/page.tsx`        | dictionary, businessId, CollectionsPage, lang                 |
| `app/[lang]/(protected)/business/[businessId]/company-invoices/page.tsx`   | businessId, dictionary, lang, CompanyInvoicesPage             |
| `app/[lang]/(protected)/business/[businessId]/expenses/page.tsx`           | ExpensesPage, dictionary, lang, businessId                    |
| `app/[lang]/(protected)/business/[businessId]/invites/page.tsx`            | dictionary, lang, businessId, BusinessInvitesPage             |
| `app/[lang]/(protected)/business/[businessId]/invoices/create/page.tsx`    | lang, businessId, dictionary, CreateInvoicePage               |
| `app/[lang]/(protected)/business/[businessId]/invoices/page.tsx`           | InvoicesPage, dictionary, lang, businessId                    |
| `app/[lang]/(protected)/business/[businessId]/members/page.tsx`            | MembersPage, businessId, lang, dictionary                     |
| `app/[lang]/(protected)/business/[businessId]/page.tsx`                    | lang, dictionary, businessId, BusinessPage                    |
| `app/[lang]/(protected)/business/[businessId]/products/page.tsx`           | businessId, lang, BusinessProductsPage, dictionary            |
| `app/[lang]/(protected)/business/[businessId]/purchase-orders/page.tsx`    | PurchaseOrdersPage, dictionary, businessId, lang              |
| `app/[lang]/(protected)/business/[businessId]/recurring-invoices/page.tsx` | businessId, dictionary, RecurringInvoicesPage, lang           |
| `app/[lang]/(protected)/business/[businessId]/reports/page.tsx`            | dictionary, lang, businessId, ReportsPage                     |
| `app/[lang]/(protected)/business/[businessId]/statistics/page.tsx`         | businessId, lang, StatisticsPage, dictionary                  |
| `app/[lang]/(protected)/business/[businessId]/vendors/page.tsx`            | businessId, lang, VendorsPage, dictionary                     |
| `app/[lang]/(protected)/invoices/page.tsx`                                 | dictionary, lang, InvoicesPage                                |
| `app/[lang]/(protected)/profile/page.tsx`                                  | dictionary, ProfilePage, lang                                 |
| `app/[lang]/(public)/auth/callback/page.tsx`                               | OAuthCallbackPage, dictionary, lang                           |
| `app/[lang]/(public)/forgot-password/page.tsx`                             | ForgotPassword, lang, dictionary                              |
| `app/[lang]/(public)/login/page.tsx`                                       | LoginPage, dictionary, lang                                   |
| `app/[lang]/(public)/portal/[token]/page.tsx`                              | lang, PortalPage, dictionary, token                           |
| `app/[lang]/(public)/register/page.tsx`                                    | lang, dictionary, RegisterPage                                |
| `app/[lang]/(public)/reset-password/page.tsx`                              | lang, ResetPassword, dictionary                               |
| `app/[lang]/layout.tsx`                                                    | LangLayout, dictionary, lang, locale                          |
| `app/not-found.tsx`                                                        | preferredLocale, NotFound, cookieStore, lang, dictionary, ... |
| `components/reusable/footer.tsx`                                           | Footer, FooterSection                                         |
| `get-dictionary.ts`                                                        | locale, getDictionary                                         |
| `types/services/collectionsResponses.ts`                                   | CollectionsDashboard                                          |

## Connected Communities

- **services +8 dirs** (2 cross-edges)
- **. +3 dirs · then** (1 cross-edges)
- **reusable +7 dirs** (1 cross-edges)
- **ui +18 dirs** (1 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-68")
explore(operation:"context", task:"understand . +33 dirs", format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
