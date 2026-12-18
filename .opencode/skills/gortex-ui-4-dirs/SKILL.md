---
name: gortex-ui-4-dirs
description: 'Work in the ui +4 dirs area — 185 symbols across 28 files (73% cohesion)'
---

# ui +4 dirs

185 symbols | 28 files | 73% cohesion

## When to Use

Use this skill when working on files in:

- ``
- `components/app/business-accountant/BusinessAccountant.tsx`
- `components/reusable/navbar.tsx`
- `components/reusable/notifications.tsx`
- `components/reusable/user-sidebar.tsx`
- `components/ui/alert.tsx`
- `components/ui/avatar.tsx`
- `components/ui/button.tsx`
- `components/ui/calendar.tsx`
- `components/ui/card.tsx`
- `components/ui/chart.tsx`
- `components/ui/checkbox.tsx`
- `components/ui/combobox.tsx`
- `components/ui/dialog.tsx`
- `components/ui/dropdown-menu.tsx`
- `components/ui/hover-card.tsx`
- `components/ui/input-group.tsx`
- `components/ui/input-otp.tsx`
- `components/ui/navigation-menu.tsx`
- `components/ui/popover.tsx`
- `components/ui/scroll-area.tsx`
- `components/ui/select.tsx`
- `components/ui/separator.tsx`
- `components/ui/sheet.tsx`
- `components/ui/sidebar.tsx`
- `components/ui/table.tsx`
- `components/ui/tabs.tsx`
- `lib/utils.ts`

## Key Files

| File                                                        | Symbols                                                                                                                   |
| ----------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| ``                                                          | match, fill                                                                                                               |
| `components/app/business-accountant/BusinessAccountant.tsx` | status, renderStatusBadge, Icon                                                                                           |
| `components/reusable/navbar.tsx`                            | isAuthenticated, Navbar, dashboardTooltip, setMobileMenuOpen, dashboardLabel, ...                                         |
| `components/reusable/notifications.tsx`                     | businessId, businessIdMatch, isMarkingAllAsRead, t, pathname, ...                                                         |
| `components/reusable/user-sidebar.tsx`                      | tooltipSide, router, PlatformNavItem, lang, isLoadingBusinesses, ...                                                      |
| `components/ui/alert.tsx`                                   | AlertTitle                                                                                                                |
| `components/ui/avatar.tsx`                                  | AvatarFallback, AvatarBadge, AvatarGroupCount, Avatar, AvatarImage, ...                                                   |
| `components/ui/button.tsx`                                  | buttonVariants                                                                                                            |
| `components/ui/calendar.tsx`                                | defaultClassNames, Calendar, Chevron, Root                                                                                |
| `components/ui/card.tsx`                                    | CardFooter, CardAction                                                                                                    |
| `components/ui/chart.tsx`                                   | tooltipLabel, getPayloadConfigFromPayload, payload, config, configLabelKey, ...                                           |
| `components/ui/checkbox.tsx`                                | Checkbox                                                                                                                  |
| `components/ui/combobox.tsx`                                | ComboboxLabel, ComboboxSeparator, ComboboxInput, ComboboxChip, ComboboxTrigger, ...                                       |
| `components/ui/dialog.tsx`                                  | DialogOverlay                                                                                                             |
| `components/ui/dropdown-menu.tsx`                           | DropdownMenuShortcut, DropdownMenuRadioItem, DropdownMenuCheckboxItem, DropdownMenuSeparator, DropdownMenuSubTrigger, ... |
| `components/ui/hover-card.tsx`                              | HoverCardContent, HoverCard                                                                                               |
| `components/ui/input-group.tsx`                             | InputGroupTextarea, InputGroup, InputGroupButton, InputGroupText, inputGroupButtonVariants, ...                           |
| `components/ui/input-otp.tsx`                               | InputOTP, InputOTPGroup                                                                                                   |
| `components/ui/navigation-menu.tsx`                         | navigationMenuTriggerStyle, NavigationMenu, NavigationMenuContent, NavigationMenuList, NavigationMenuItem, ...            |
| `components/ui/popover.tsx`                                 | PopoverTitle, PopoverHeader, PopoverContent, PopoverDescription                                                           |
| `components/ui/scroll-area.tsx`                             | ScrollArea, ScrollBar                                                                                                     |
| `components/ui/select.tsx`                                  | SelectScrollUpButton, SelectScrollDownButton, SelectSeparator                                                             |
| `components/ui/separator.tsx`                               | Separator                                                                                                                 |
| `components/ui/sheet.tsx`                                   | SheetPortal, SheetTitle, SheetDescription, SheetFooter, SheetHeader, ...                                                  |
| `components/ui/sidebar.tsx`                                 | openMobile, SidebarGroupAction, Comp, sidebarMenuButtonVariants, state, ...                                               |
| `components/ui/table.tsx`                                   | TableCaption, TableFooter                                                                                                 |
| `components/ui/tabs.tsx`                                    | tabsListVariants, TabsList, Tabs                                                                                          |
| `lib/utils.ts`                                              | cn, inputs                                                                                                                |

## Entry Points

- `components/reusable/user-sidebar.tsx::UserSidebar`
- `components/ui/calendar.tsx::Calendar`
- `components/ui/chart.tsx::ChartTooltipContent`

## Connected Communities

- **ui +18 dirs** (10 cross-edges)
- **reusable +7 dirs** (7 cross-edges)
- **ui +2 dirs** (5 cross-edges)
- **app/business-products +10 dirs** (2 cross-edges)
- **. +4 dirs · RecurringInvoices** (1 cross-edges)
- **app/business-products +4 dirs** (1 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-80")
explore(operation:"context", task:"understand ui +4 dirs", format:"gcx")
relations(operation:"usages", target:{symbol:"components/reusable/user-sidebar.tsx::UserSidebar"}, format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
