'use client';

import { Globe } from 'lucide-react';
import { usePathname, useRouter } from 'next/navigation';
import { i18n, type Locale } from '@/i18n-config';
import { setLocale } from '@/actions/cookies';

import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';

const localeNames: Record<Locale, string> = {
  en: 'English',
  fr: 'Français',
  ar: 'العربية',
};

const localeFlags: Record<Locale, string> = {
  en: '🇺🇸',
  fr: '🇫🇷',
  ar: '🇸🇦',
};

const handleLocaleChange = async (newLocale: Locale) => {
  await setLocale(newLocale);
};

export default function LocaleSwitcher({
  label = 'Switch language',
}: {
  label?: string;
} = {}) {
  const pathname = usePathname();
  const router = useRouter();

  const redirectedPathname = (locale: Locale) => {
    if (!pathname) return '/';
    const segments = pathname.split('/');
    segments[1] = locale;
    return segments.join('/');
  };

  const handleLocaleClick = async (locale: Locale, href: string) => {
    await handleLocaleChange(locale).catch(() => {});
    router.push(href);
  };

  const getCurrentLocale = (): Locale => {
    const segments = pathname.split('/');
    const locale = segments[1] as Locale;
    return i18n.locales.includes(locale) ? locale : i18n.defaultLocale;
  };

  const currentLocale = getCurrentLocale();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="icon" className="w-auto px-3">
          <Globe className="h-[1.2rem] w-[1.2rem]" />
          <span className="ms-2 hidden text-sm font-medium sm:inline">
            {localeFlags[currentLocale]} {localeNames[currentLocale]}
          </span>
          <span className="sr-only">{label}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {i18n.locales.map((locale) => {
          const isActive = locale === currentLocale;
          return (
            <DropdownMenuItem
              key={locale}
              className={cn(isActive && 'bg-accent text-accent-foreground')}
              onClick={() =>
                handleLocaleClick(locale, redirectedPathname(locale))
              }
            >
              <div className="flex items-center">
                <span className="me-2">{localeFlags[locale]}</span>
                <span>{localeNames[locale]}</span>
                {isActive && (
                  <span className="text-muted-foreground ms-auto text-xs">
                    ✓
                  </span>
                )}
              </div>
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
