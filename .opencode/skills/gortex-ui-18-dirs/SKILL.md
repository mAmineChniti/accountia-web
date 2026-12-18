---
name: gortex-ui-18-dirs
description: 'Work in the ui +18 dirs area — 507 symbols across 39 files (76% cohesion)'
---

# ui +18 dirs

507 symbols | 39 files | 76% cohesion

## When to Use

Use this skill when working on files in:

- ``
- `app/[lang]/(public)/page.tsx`
- `app/[lang]/layout.tsx`
- `components/app/auth/ForgotPasswordSkeleton.tsx`
- `components/app/auth/ResetPasswordSkeleton.tsx`
- `components/app/business-accountant/BusinessAccountant.tsx`
- `components/app/business-accountant/JobResultsView.tsx`
- `components/app/business-accountant/TaxSummaryView.tsx`
- `components/app/business-analytics/BusinessAnalytics.tsx`
- `components/app/business-invoices/IssuedInvoices.tsx`
- `components/app/business-invoices/ReceivedInvoices.tsx`
- `components/app/business-members/BusinessMembers.tsx`
- `components/app/business-products/BusinessProducts.tsx`
- `components/app/business-statistics/BusinessStatistics.tsx`
- `components/app/business-statistics/BusinessStatisticsSkeleton.tsx`
- `components/app/business/Business.tsx`
- `components/app/collections/CollectionsDashboard.tsx`
- `components/app/dashboard/Admin.tsx`
- `components/app/dashboard/BusinessManagement.tsx`
- `components/app/dashboard/Logs.tsx`
- `components/app/invoices/ImportInvoicesModal.tsx`
- `components/app/portal/ClientPortal.tsx`
- `components/app/reports/VatReport.tsx`
- `components/ui/alert.tsx`
- `components/ui/badge.tsx`
- `components/ui/card.tsx`
- `components/ui/chart.tsx`
- `components/ui/dialog.tsx`
- `components/ui/progress.tsx`
- `components/ui/select.tsx`
- `components/ui/skeleton.tsx`
- `components/ui/table.tsx`
- `components/ui/tooltip.tsx`
- `lib/date-utils.ts`
- `lib/status-labels.ts`
- `types/services/businessResponses.ts`
- `types/services/collectionsResponses.ts`
- `types/services/invoicesResponses.ts`
- `types/services/productsResponses.ts`

## Key Files

| File                                                                | Symbols                                                                                                   |
| ------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| ``                                                                  | find, isArray, from, flatMap, map, ...                                                                    |
| `app/[lang]/(public)/page.tsx`                                      | dictionary, IndexPage, lang                                                                               |
| `app/[lang]/layout.tsx`                                             | generateStaticParams                                                                                      |
| `components/app/auth/ForgotPasswordSkeleton.tsx`                    | ForgotPasswordSkeleton                                                                                    |
| `components/app/auth/ResetPasswordSkeleton.tsx`                     | ResetPasswordSkeleton                                                                                     |
| `components/app/business-accountant/BusinessAccountant.tsx`         | jobs, handleViewResults, setSelectedJobResultsState, taxLoading, BusinessAccountant, ...                  |
| `components/app/business-accountant/JobResultsView.tsx`             | reports, anomaliesDetected, totalExpenses, recommendations, taxCalculations, ...                          |
| `components/app/business-accountant/TaxSummaryView.tsx`             | vatBreakdown, MonthlyDetail, TaxCalendarItem, currency, taxCalendar, ...                                  |
| `components/app/business-analytics/BusinessAnalytics.tsx`           | dashboard, error, maxArAmount, status, getForecastStatusLabel, ...                                        |
| `components/app/business-invoices/IssuedInvoices.tsx`               | filterStatus, invoiceDetails, t, setPagesByNumber, isDetailsOpen, ...                                     |
| `components/app/business-invoices/ReceivedInvoices.tsx`             | refetch, filteredInvoices, setMockPaymentErrors, showMockConfirm, startCheckout, ...                      |
| `components/app/business-members/BusinessMembers.tsx`               | BusinessMembers, refetch, grouped, businessesData, invitesHref, ...                                       |
| `components/app/business-products/BusinessProducts.tsx`             | pageSize, productToDelete, refetch, prioritizedInsights, deleteMutation, ...                              |
| `components/app/business-statistics/BusinessStatistics.tsx`         | profitAnalysisConfig, BusinessStatistics, stockInsightsError, revenueChartConfig, totalInvoiceAmount, ... |
| `components/app/business-statistics/BusinessStatisticsSkeleton.tsx` | BusinessStatisticsSkeleton                                                                                |
| `components/app/business/Business.tsx`                              | t, isLoadingStripeStatus, isClientsError, refetchStripeStatus, business, ...                              |
| `components/app/collections/CollectionsDashboard.tsx`               | criticalAmount, RiskBar, refetch, reminderInvoice, setReminderInvoice, ...                                |
| `components/app/dashboard/Admin.tsx`                                | banMutation.onSuccess, userId, deleteMutation.onSuccess, userId, unbanMutation.onSuccess                  |
| `components/app/dashboard/BusinessManagement.tsx`                   | businesses, rejectNotes, queryClient, reviewMutation, applicationsData, ...                               |
| `components/app/dashboard/Logs.tsx`                                 | data, search, dictionary, actionFilter, getActionLabel, ...                                               |
| `components/app/invoices/ImportInvoicesModal.tsx`                   | query, queryKey, predicate                                                                                |
| `components/app/portal/ClientPortal.tsx`                            | infoError, exportPDF, exportPDF, invoicesRefetch, invoices, ...                                           |
| `components/app/reports/VatReport.tsx`                              | a, rows, setMonth, exportCSV, handleGenerate, ...                                                         |
| `components/ui/alert.tsx`                                           | Alert, alertVariants, AlertDescription                                                                    |
| `components/ui/badge.tsx`                                           | Badge, Comp, badgeVariants                                                                                |
| `components/ui/card.tsx`                                            | CardHeader, CardContent, Card, CardTitle, CardDescription                                                 |
| `components/ui/chart.tsx`                                           | ChartConfig, ChartContextProps, ChartStyle, colorConfig                                                   |
| `components/ui/dialog.tsx`                                          | DialogClose                                                                                               |
| `components/ui/progress.tsx`                                        | Progress                                                                                                  |
| `components/ui/select.tsx`                                          | SelectContent, Select, SelectTrigger, SelectValue                                                         |
| `components/ui/skeleton.tsx`                                        | Skeleton                                                                                                  |
| `components/ui/table.tsx`                                           | TableCell, TableBody, TableHead, TableHeader, TableRow, ...                                               |
| `components/ui/tooltip.tsx`                                         | Tooltip, TooltipContent, TooltipTrigger                                                                   |
| `lib/date-utils.ts`                                                 | dateObj, options, date, formatDate, lang                                                                  |
| `lib/status-labels.ts`                                              | getStatusLabel, d, status, dictionary, statusMap                                                          |
| `types/services/businessResponses.ts`                               | TeamMemberRole                                                                                            |
| `types/services/collectionsResponses.ts`                            | GenerateReminderResponse, RiskLevel, InvoiceRiskScore                                                     |
| `types/services/invoicesResponses.ts`                               | InvoiceStatus                                                                                             |
| `types/services/productsResponses.ts`                               | ProductListResponse                                                                                       |

## Entry Points

- `components/app/business-accountant/BusinessAccountant.tsx::BusinessAccountant`
- `components/app/business-invoices/ReceivedInvoices.tsx::ReceivedInvoices`
- `components/app/business-statistics/BusinessStatistics.tsx::BusinessStatistics`
- `components/app/business-products/BusinessProducts.tsx::BusinessProducts`
- `components/app/dashboard/BusinessManagement.tsx::BusinessManagement`

## Connected Communities

- **ui +4 dirs** (36 cross-edges)
- **reusable +7 dirs** (19 cross-edges)
- **services +8 dirs** (17 cross-edges)
- **ui +14 dirs** (15 cross-edges)
- **app/business-invoices +9 dirs** (15 cross-edges)
- **actions +11 dirs** (8 cross-edges)
- **app/business-products +14 dirs** (6 cross-edges)
- **app/business-products +4 dirs** (5 cross-edges)
- **app/business-products +10 dirs** (4 cross-edges)
- **app/auth +6 dirs** (3 cross-edges)
- **app/business-invoices +5 dirs** (3 cross-edges)
- **. +4 dirs · RecurringInvoices** (2 cross-edges)
- **app/dashboard +1 dirs** (1 cross-edges)
- **. +3 dirs · POST** (1 cross-edges)
- **. +33 dirs** (1 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-22")
explore(operation:"context", task:"understand ui +18 dirs", format:"gcx")
relations(operation:"usages", target:{symbol:"components/app/business-accountant/BusinessAccountant.tsx::BusinessAccountant"}, format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
