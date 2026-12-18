---
name: gortex-ui-2-dirs
description: 'Work in the ui +2 dirs area — 59 symbols across 9 files (80% cohesion)'
---

# ui +2 dirs

59 symbols | 9 files | 80% cohesion

## When to Use

Use this skill when working on files in:

- ``
- `components/ui/calendar.tsx`
- `components/ui/chart.tsx`
- `components/ui/combobox.tsx`
- `components/ui/form.tsx`
- `components/ui/sidebar.tsx`
- `external-call::stdlib:react`
- `hooks/use-mobile.ts`
- `hooks/useNotifications.ts`

## Key Files

| File                          | Symbols                                                                                         |
| ----------------------------- | ----------------------------------------------------------------------------------------------- |
| ``                            | removeEventListener, addEventListener                                                           |
| `components/ui/calendar.tsx`  | defaultClassNames, ref, CalendarDayButton                                                       |
| `components/ui/chart.tsx`     | uniqueId, ChartContainer, ChartContext, chartId                                                 |
| `components/ui/combobox.tsx`  | useComboboxAnchor                                                                               |
| `components/ui/form.tsx`      | formDescriptionId, formState, fieldState, useFormField, fieldContext, ...                       |
| `components/ui/sidebar.tsx`   | contextValue, setOpenMobile, \_open, setOpen, state, ...                                        |
| `external-call::stdlib:react` | react                                                                                           |
| `hooks/use-mobile.ts`         | setIsMobile, onChange, useIsMobile, isMobile                                                    |
| `hooks/useNotifications.ts`   | setIsConnected, isMarkAsReadPending, handleMarkAllAsRead, markAllAsReadMutate, queryClient, ... |

## Entry Points

- `components/ui/sidebar.tsx::SidebarProvider`

## Connected Communities

- **ui +4 dirs** (5 cross-edges)
- **app/business-products +10 dirs** (2 cross-edges)
- **app/business +2 dirs · ChatSocketClient** (1 cross-edges)
- **app/business-invoices +5 dirs** (1 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-67")
explore(operation:"context", task:"understand ui +2 dirs", format:"gcx")
relations(operation:"usages", target:{symbol:"components/ui/sidebar.tsx::SidebarProvider"}, format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
