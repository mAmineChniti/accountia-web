'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  Building2,
  LayoutDashboard,
  LogOut,
  ChevronDown,
  FileText,
  Package,
  BarChart3,
  ScrollText,
  Receipt,
  TrendingUp,
  ClipboardList,
  Truck,
  ShoppingCart,
  RefreshCw,
  Users,
  Globe,
  UserPlus,
  Calculator,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { type Locale } from '@/i18n-config';
import { type Dictionary } from '@/get-dictionary';
import { type UserCookieData } from '@/types/auth';
import { logout } from '@/actions/auth';
import { BusinessService } from '@/lib/requests';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarMenuSub,
  SidebarMenuSubItem,
  SidebarMenuSubButton,
} from '@/components/ui/sidebar';
import LocaleSwitcher from '@/components/reusable/locale-switcher';
import { ModeToggle } from '@/components/reusable/theme-toggle';
import { Notifications } from '@/components/reusable/notifications';

// Navigation configuration for platform users (Admin/Owner)
interface PlatformNavItem {
  id: string;
  href: string;
  label: string;
  tooltip: string;
  icon: React.ReactNode;
}

const getPlatformNavigation = (
  lang: Locale,
  dictionary: Dictionary
): PlatformNavItem[] => [
  {
    id: 'dashboard',
    href: `/${lang}/dashboard/admin`,
    label: dictionary.pages.home.navigation.adminDashboard,
    tooltip: dictionary.tooltips.adminDashboard,
    icon: <LayoutDashboard className="h-4 w-4 shrink-0" />,
  },
  {
    id: 'businesses',
    href: `/${lang}/dashboard/businesses`,
    label: dictionary.admin.businessManagement.navLabel,
    tooltip: dictionary.tooltips.businessManagement,
    icon: <Building2 className="h-4 w-4 shrink-0" />,
  },
  {
    id: 'logs',
    href: `/${lang}/dashboard/logs`,
    label: dictionary.admin.logs.navLabel,
    tooltip: dictionary.tooltips.logs,
    icon: <ScrollText className="h-4 w-4 shrink-0" />,
  },
];

// Navigation configuration for client users
interface ClientNavItem {
  id: string;
  href: string;
  label: string;
  tooltip: string;
  icon: React.ReactNode;
}

const getClientNavigation = (
  lang: Locale,
  dictionary: Dictionary
): ClientNavItem[] => [
  {
    id: 'invoices',
    href: `/${lang}/invoices`,
    label: dictionary.pages.home.navigation.invoices,
    tooltip: dictionary.tooltips.invoices,
    icon: <LayoutDashboard className="h-4 w-4 shrink-0" />,
  },
];

// Navigation configuration for business sub-menu items
interface BusinessNavItem {
  id: string;
  href: string;
  label: string;
  tooltip: string;
  icon: React.ReactNode;
}

const getBusinessNavigation = (
  lang: Locale,
  dictionary: Dictionary,
  businessId: string
): BusinessNavItem[] => [
  {
    id: 'issued-invoices',
    href: `/${lang}/business/${businessId}/invoices`,
    label: dictionary.pages.invoices.issuedInvoices,
    tooltip: dictionary.pages.invoices.issuedInvoices,
    icon: <FileText className="h-4 w-4 shrink-0" />,
  },
  {
    id: 'received-invoices',
    href: `/${lang}/business/${businessId}/company-invoices`,
    label: dictionary.pages.invoices.receivedInvoices,
    tooltip: dictionary.pages.invoices.receivedInvoices,
    icon: <FileText className="h-4 w-4 shrink-0" />,
  },
  {
    id: 'members',
    href: `/${lang}/business/${businessId}/members`,
    label: dictionary.pages.businessMembers.title,
    tooltip: dictionary.pages.businessMembers.title,
    icon: <Users className="h-4 w-4 shrink-0" />,
  },
  {
    id: 'invites',
    href: `/${lang}/business/${businessId}/invites`,
    label: dictionary.pages.business.invites.sectionTitle,
    tooltip: dictionary.pages.business.invites.sectionTitle,
    icon: <UserPlus className="h-4 w-4 shrink-0" />,
  },
  {
    id: 'products',
    href: `/${lang}/business/${businessId}/products`,
    label: dictionary.pages.business.viewProducts,
    tooltip: dictionary.pages.business.viewProducts,
    icon: <Package className="h-4 w-4 shrink-0" />,
  },
  {
    id: 'accountant',
    href: `/${lang}/business/${businessId}/accountant`,
    label: dictionary.pages.businessAccountant.title,
    tooltip: dictionary.pages.businessAccountant.title,
    icon: <Calculator className="h-4 w-4 shrink-0" />,
  },
  {
    id: 'statistics',
    href: `/${lang}/business/${businessId}/statistics`,
    label: dictionary.pages.business.statistics,
    tooltip: dictionary.pages.business.statistics,
    icon: <BarChart3 className="h-4 w-4 shrink-0" />,
  },
  {
    id: 'expenses',
    href: `/${lang}/business/${businessId}/expenses`,
    label: dictionary.pages.businessExpenses.title,
    tooltip: dictionary.pages.businessExpenses.title,
    icon: <Receipt className="h-4 w-4 shrink-0" />,
  },
  {
    id: 'analytics',
    href: `/${lang}/business/${businessId}/analytics`,
    label: dictionary.pages.business.analytics,
    tooltip: dictionary.pages.business.analytics,
    icon: <TrendingUp className="h-4 w-4 shrink-0" />,
  },
  {
    id: 'reports',
    href: `/${lang}/business/${businessId}/reports`,
    label: dictionary.pages.business.vatReports,
    tooltip: dictionary.pages.business.vatReports,
    icon: <ClipboardList className="h-4 w-4 shrink-0" />,
  },
  {
    id: 'vendors',
    href: `/${lang}/business/${businessId}/vendors`,
    label: dictionary.pages.businessVendors.title,
    tooltip: dictionary.pages.businessVendors.title,
    icon: <Truck className="h-4 w-4 shrink-0" />,
  },
  {
    id: 'purchase-orders',
    href: `/${lang}/business/${businessId}/purchase-orders`,
    label: dictionary.pages.businessPurchaseOrders.title,
    tooltip: dictionary.pages.businessPurchaseOrders.title,
    icon: <ShoppingCart className="h-4 w-4 shrink-0" />,
  },
  {
    id: 'recurring-invoices',
    href: `/${lang}/business/${businessId}/recurring-invoices`,
    label: dictionary.pages.recurringInvoices.title,
    tooltip: dictionary.pages.recurringInvoices.title,
    icon: <RefreshCw className="h-4 w-4 shrink-0" />,
  },
  {
    id: 'client-portal',
    href: `/${lang}/business/${businessId}/client-portal`,
    label: dictionary.pages.businessClientPortal.title,
    tooltip: dictionary.pages.businessClientPortal.title,
    icon: <Globe className="h-4 w-4 shrink-0" />,
  },
];

export default function UserSidebar({
  lang,
  dictionary,
  user,
  side = 'left',
}: {
  lang: Locale;
  dictionary: Dictionary;
  user: UserCookieData;
  side?: 'left' | 'right';
}) {
  const tooltipSide = side === 'right' ? 'left' : 'right';
  const router = useRouter();
  const queryClient = useQueryClient();
  const pathname = usePathname();
  const [profilePicture] = useState<string | undefined>(() => {
    try {
      return localStorage.getItem('profilePicture') ?? undefined;
    } catch {
      return;
    }
  });
  const [expandedBusinesses, setExpandedBusinesses] = useState<Set<string>>(
    new Set()
  );

  const toggleBusinessExpanded = (businessId: string) => {
    const newExpanded = new Set(expandedBusinesses);
    if (newExpanded.has(businessId)) {
      newExpanded.delete(businessId);
    } else {
      newExpanded.add(businessId);
    }
    setExpandedBusinesses(newExpanded);
  };

  const isPlatformUser = ['PLATFORM_ADMIN', 'PLATFORM_OWNER'].includes(
    user.role ?? ''
  );

  // Fetch businesses for client users
  const { data: businessesData, isLoading: isLoadingBusinesses } = useQuery({
    queryKey: ['my-businesses'],
    queryFn: () => BusinessService.getMyBusinesses(),
    enabled: !isPlatformUser,
    staleTime: 10 * 60 * 1000, // 10 minutes
    gcTime: 45 * 60 * 1000, // 45 minutes
  });

  const handlePostLogout = async () => {
    try {
      localStorage.removeItem('profilePicture');
    } catch {}
    globalThis.dispatchEvent(
      new CustomEvent('auth:changed', { detail: { action: 'logout' } })
    );
    router.refresh();
    router.push(`/${lang}/login`);
  };

  const logoutMutation = useMutation({
    mutationFn: async () => {
      await logout();
    },
    onSuccess: async () => {
      // Clear all cached data on logout
      queryClient.clear();
      await handlePostLogout();
    },
    onError: async () => {
      await handlePostLogout();
    },
  });

  const displayName = user.firstName ?? user.username;
  const fallbackInitial = (user.firstName ?? user.username ?? 'U')
    .charAt(0)
    .toUpperCase();

  const platformNav = getPlatformNavigation(lang, dictionary);
  const clientNav = getClientNavigation(lang, dictionary);
  const businesses = businessesData?.businesses ?? [];

  return (
    <Sidebar
      side={side}
      className={cn(side === 'left' ? 'border-r' : 'border-l')}
    >
      <SidebarContent>
        {/* Platform Navigation */}
        {isPlatformUser && (
          <SidebarGroup>
            <SidebarMenu className="gap-2">
              {platformNav.map((item) => (
                <SidebarMenuItem key={item.id}>
                  <SidebarMenuButton
                    asChild
                    isActive={pathname === item.href}
                    tooltip={item.tooltip}
                    className={cn(
                      'hover:bg-accent hover:text-accent-foreground transition-all'
                    )}
                  >
                    <Link href={item.href}>
                      {item.icon}
                      <span>{item.label}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroup>
        )}

        {/* Client Navigation */}
        {!isPlatformUser && (
          <>
            <SidebarGroup>
              <SidebarMenu className="gap-2">
                {clientNav.map((item) => (
                  <SidebarMenuItem key={item.id}>
                    <SidebarMenuButton
                      asChild
                      isActive={pathname === item.href}
                      tooltip={item.tooltip}
                      className={cn(
                        'hover:bg-accent hover:text-accent-foreground transition-all'
                      )}
                    >
                      <Link href={item.href}>
                        {item.icon}
                        <span>{item.label}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroup>

            {/* Businesses List */}
            {(isLoadingBusinesses || businesses.length > 0) && (
              <SidebarGroup>
                <SidebarGroupLabel>
                  {isLoadingBusinesses
                    ? dictionary.pages.sidebar.loading
                    : dictionary.pages.sidebar.businessesLabel}
                </SidebarGroupLabel>
                <SidebarMenu className="gap-2">
                  {businesses.map((business) => {
                    const businessNav = getBusinessNavigation(
                      lang,
                      dictionary,
                      business.id
                    ).filter((item) => {
                      // Role-based visibility logic
                      const role = (business.role ?? 'UNKNOWN').toUpperCase();

                      // Owners and Admins see everything
                      if (role === 'OWNER' || role === 'ADMIN') return true;

                      // Members see operational items but not management/financial ones
                      if (role === 'MEMBER') {
                        const restrictedForMembers = [
                          'members',
                          'invites',
                          'statistics',
                          'reports',
                          'purchase-orders',
                          'client-portal',
                          'accountant',
                          'analytics',
                        ];
                        return !restrictedForMembers.includes(item.id);
                      }

                      // Clients only see specific portal-related items
                      if (role === 'CLIENT') {
                        const allowedForClients = [
                          'received-invoices',
                          'client-portal',
                        ];
                        return allowedForClients.includes(item.id);
                      }

                      return false;
                    });
                    const businessHref = `/${lang}/business/${business.id}`;
                    const isBusinessActive =
                      businessNav.some((item) => pathname === item.href) ||
                      pathname === businessHref;
                    const isExpanded = expandedBusinesses.has(business.id);

                    return (
                      <SidebarMenuItem key={business.id}>
                        <div className="flex items-center">
                          <SidebarMenuButton
                            asChild
                            isActive={isBusinessActive}
                            tooltip={business.name}
                            className={cn(
                              'hover:bg-accent hover:text-accent-foreground flex-1 transition-all'
                            )}
                          >
                            <Link href={businessHref}>
                              <Building2 className="h-4 w-4 shrink-0" />
                              <span className="truncate">{business.name}</span>
                            </Link>
                          </SidebarMenuButton>
                          <button
                            type="button"
                            onClick={() => toggleBusinessExpanded(business.id)}
                            className={cn(
                              'focus-visible:ring-ring ms-auto flex h-7 w-7 shrink-0 items-center justify-center rounded-md transition-transform focus-visible:ring-2 focus-visible:outline-none',
                              isExpanded && 'rotate-180'
                            )}
                            aria-label={dictionary.a11y.toggleBusinessDetails.replace(
                              '{name}',
                              business.name
                            )}
                            aria-expanded={isExpanded}
                          >
                            <ChevronDown className="h-4 w-4" />
                          </button>
                        </div>
                        {isExpanded && (
                          <SidebarMenuSub>
                            {businessNav.map((item) => (
                              <SidebarMenuSubItem key={item.id}>
                                <SidebarMenuSubButton
                                  asChild
                                  isActive={pathname === item.href}
                                >
                                  <Link href={item.href}>
                                    {item.icon}
                                    <span>{item.label}</span>
                                  </Link>
                                </SidebarMenuSubButton>
                              </SidebarMenuSubItem>
                            ))}
                          </SidebarMenuSub>
                        )}
                      </SidebarMenuItem>
                    );
                  })}
                </SidebarMenu>
              </SidebarGroup>
            )}
          </>
        )}
      </SidebarContent>

      {/* Footer with Profile, Logout, and Utilities */}
      <SidebarFooter>
        {/* Profile link */}
        <div className="mb-3">
          <Link
            href={`/${lang}/profile`}
            className="hover:bg-accent hover:text-accent-foreground flex items-center gap-3 rounded-md px-3 py-3 text-sm font-medium transition-colors"
          >
            <Avatar className="h-8 w-8 shrink-0">
              <AvatarImage src={profilePicture} alt={displayName} />
              <AvatarFallback className="text-xs font-semibold">
                {fallbackInitial}
              </AvatarFallback>
            </Avatar>
            <span className="text-sm font-medium">{displayName}</span>
          </Link>
        </div>

        <Separator className="my-2" />

        {/* Logout */}
        <Button
          variant="ghost"
          className="text-muted-foreground hover:bg-accent hover:text-accent-foreground h-auto w-full justify-start gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-colors"
          onClick={() => logoutMutation.mutate()}
          disabled={logoutMutation.isPending}
        >
          <LogOut className="h-4 w-4 shrink-0" />
          {dictionary.pages.home.navigation.logout}
        </Button>

        <Separator className="my-2" />

        {/* Utilities (notifications + locale + theme) */}
        <div className="flex items-center justify-center gap-1">
          <Tooltip>
            <TooltipTrigger asChild>
              <LocaleSwitcher label={dictionary.tooltips.changeLanguage} />
            </TooltipTrigger>
            <TooltipContent side={tooltipSide}>
              <p>{dictionary.tooltips.changeLanguage}</p>
            </TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger asChild>
              <Notifications lang={lang} dictionary={dictionary} />
            </TooltipTrigger>
            <TooltipContent side={tooltipSide}>
              <p>{dictionary.tooltips.notifications}</p>
            </TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger asChild>
              <ModeToggle
                labels={{
                  light: dictionary.tooltips.themeLight,
                  dark: dictionary.tooltips.themeDark,
                  system: dictionary.tooltips.themeSystem,
                  toggle: dictionary.tooltips.toggleTheme,
                }}
              />
            </TooltipTrigger>
            <TooltipContent side={tooltipSide}>
              <p>{dictionary.tooltips.toggleTheme}</p>
            </TooltipContent>
          </Tooltip>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
