'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Calendar } from '@/components/ui/calendar';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { toast } from 'sonner';
import { type Locale } from '@/i18n-config';
import { type Dictionary } from '@/get-dictionary';
import { AuthService, ApiError } from '@/lib/requests';
import { RegisterSchema, type RegisterInput } from '@/types/services';
import { CalendarIcon, Eye, EyeOff } from 'lucide-react';
import StackIcon from 'tech-stack-icons';
import { cn } from '@/lib/utils';
import {
  formatDateLong,
  getCalendarLocale,
  getCalendarDirection,
  dateToISOString,
  isoToDate,
} from '@/lib/date-utils';
import { localizeErrorMessage } from '@/lib/error-localization';

const makeRegisterFormSchema = (messages: {
  confirmPasswordRequired: string;
  passwordsNotMatch: string;
  acceptTermsRequired: string;
}) =>
  RegisterSchema.extend({
    confirmPassword: z.string().min(1, messages.confirmPasswordRequired),
  })
    .refine((data) => data.password === data.confirmPassword, {
      error: messages.passwordsNotMatch,
      path: ['confirmPassword'],
    })
    .refine((data) => data.acceptTerms === true, {
      error: messages.acceptTermsRequired,
      path: ['acceptTerms'],
    });

type RegisterFormInput = RegisterInput & {
  confirmPassword: string;
};

export default function Register({
  dictionary,
  lang,
}: {
  dictionary: Dictionary;
  lang: Locale;
}) {
  const router = useRouter();
  const [showSuccessDialog, setShowSuccessDialog] = useState(false);
  const [showEmailNotConfirmedDialog, setShowEmailNotConfirmedDialog] =
    useState(false);
  const [unconfirmedEmail, setUnconfirmedEmail] = useState('');
  const [isResending, setIsResending] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const form = useForm<RegisterFormInput>({
    resolver: zodResolver(
      makeRegisterFormSchema({
        confirmPasswordRequired:
          dictionary.pages.register.errors.confirmPasswordRequired,
        passwordsNotMatch: dictionary.pages.register.errors.passwordsNotMatch,
        acceptTermsRequired:
          dictionary.pages.register.errors.acceptTermsRequired,
      })
    ),
    defaultValues: {
      username: '',
      email: '',
      password: '',
      confirmPassword: '',
      firstName: '',
      lastName: '',
      birthdate: '',
      acceptTerms: false,
      phoneNumber: '',
    },
    mode: 'onChange',
  });

  const acceptTerms = useWatch({
    control: form.control,
    name: 'acceptTerms',
  });

  const registerMutation = useMutation({
    mutationFn: (data: RegisterInput) => AuthService.register(data),
    onSuccess: (response) => {
      setUnconfirmedEmail(response.email);
      setShowSuccessDialog(true);
    },
    onError: (error: unknown) => {
      if (error instanceof ApiError) {
        switch (error.type) {
          case 'USERNAME_TAKEN': {
            toast.error(dictionary.pages.register.usernameTaken);
            break;
          }
          case 'ACCOUNT_EXISTS': {
            toast.error(dictionary.pages.register.emailAlreadyRegistered);
            setTimeout(() => {
              router.push(`/${lang}/login`);
            }, 1500);
            break;
          }
          case 'EMAIL_NOT_CONFIRMED': {
            setUnconfirmedEmail(error.email || '');
            setShowEmailNotConfirmedDialog(true);
            break;
          }
          default: {
            toast.error(
              localizeErrorMessage(
                error,
                dictionary,
                dictionary.pages.register.registrationFailed
              )
            );
          }
        }
      } else {
        toast.error(
          localizeErrorMessage(
            error,
            dictionary,
            dictionary.pages.register.registrationFailed
          )
        );
      }
    },
  });

  const onSubmit = (data: RegisterFormInput) => {
    const { confirmPassword, ...registerData } = data;
    void confirmPassword;
    registerMutation.mutate(registerData);
  };

  const handleResendConfirmation = async () => {
    setIsResending(true);
    try {
      await AuthService.resendConfirmationEmail({ email: unconfirmedEmail });
      setShowEmailNotConfirmedDialog(false);
      toast.success(dictionary.pages.register.resendSuccessMessage);
    } catch (error: unknown) {
      toast.error(
        localizeErrorMessage(
          error,
          dictionary,
          dictionary.pages.register.resendErrorMessage
        )
      );
    } finally {
      setIsResending(false);
    }
  };

  const handleGoogleRegister = () => {
    const url = AuthService.getGoogleAuthUrl({ lang, mode: 'register' });
    globalThis.location.assign(url);
  };

  return (
    <main className="bg-muted/30 flex min-h-[calc(100vh-var(--header-footer-height))] items-center justify-center py-8">
      <Card className="mx-4 w-full max-w-lg" tabIndex={-1}>
        <CardHeader className="space-y-1 text-center">
          <CardTitle className="text-2xl font-bold" tabIndex={-1}>
            {dictionary.pages.register.title}
          </CardTitle>
          <CardDescription className="text-base" tabIndex={-1}>
            {dictionary.pages.register.description}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Form {...form}>
            <form
              method="post"
              onSubmit={form.handleSubmit(onSubmit)}
              className="space-y-4"
            >
              <fieldset
                className="grid grid-cols-1 gap-4 sm:grid-cols-2"
                aria-label={dictionary.pages.register.personalInfoLabel}
              >
                <FormField
                  control={form.control}
                  name="firstName"
                  render={({ field }) => (
                    <FormItem className="gap-1.5">
                      <FormLabel htmlFor="firstName">
                        {dictionary.pages.register.firstNameLabel}
                      </FormLabel>
                      <FormControl>
                        <Input
                          id="firstName"
                          type="text"
                          placeholder={
                            dictionary.pages.register.firstNamePlaceholder
                          }
                          aria-describedby="firstName-error"
                          aria-invalid={!!form.formState.errors.firstName}
                          autoComplete="given-name"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage
                        id="firstName-error"
                        role="alert"
                        aria-live="polite"
                      />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="lastName"
                  render={({ field }) => (
                    <FormItem className="gap-1.5">
                      <FormLabel htmlFor="lastName">
                        {dictionary.pages.register.lastNameLabel}
                      </FormLabel>
                      <FormControl>
                        <Input
                          id="lastName"
                          type="text"
                          placeholder={
                            dictionary.pages.register.lastNamePlaceholder
                          }
                          aria-describedby="lastName-error"
                          aria-invalid={!!form.formState.errors.lastName}
                          autoComplete="family-name"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage
                        id="lastName-error"
                        role="alert"
                        aria-live="polite"
                      />
                    </FormItem>
                  )}
                />
              </fieldset>

              <fieldset
                aria-label={dictionary.pages.register.accountInfoLabel}
                className="mt-6 space-y-4"
              >
                <FormField
                  control={form.control}
                  name="username"
                  render={({ field }) => (
                    <FormItem className="gap-1.5">
                      <FormLabel htmlFor="username">
                        {dictionary.pages.register.usernameLabel}
                      </FormLabel>
                      <FormControl>
                        <Input
                          id="username"
                          type="text"
                          placeholder={
                            dictionary.pages.register.usernamePlaceholder
                          }
                          aria-describedby="username-error"
                          aria-invalid={!!form.formState.errors.username}
                          autoComplete="username"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage
                        id="username-error"
                        role="alert"
                        aria-live="polite"
                      />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem className="gap-1.5">
                      <FormLabel htmlFor="email">
                        {dictionary.pages.register.emailLabel}
                      </FormLabel>
                      <FormControl>
                        <Input
                          id="email"
                          type="email"
                          placeholder={
                            dictionary.pages.register.emailPlaceholder
                          }
                          aria-describedby="email-error"
                          aria-invalid={!!form.formState.errors.email}
                          autoComplete="email"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage
                        id="email-error"
                        role="alert"
                        aria-live="polite"
                      />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="birthdate"
                  render={({ field }) => (
                    <FormItem className="gap-1.5">
                      <FormLabel htmlFor="birthdate">
                        {dictionary.pages.register.birthdateLabel}
                      </FormLabel>
                      <Popover>
                        <PopoverTrigger asChild>
                          <FormControl>
                            <Button
                              variant="outline"
                              className={cn(
                                'w-full pl-3 text-left font-normal',
                                !field.value && 'text-muted-foreground'
                              )}
                            >
                              {field.value ? (
                                formatDateLong(field.value)
                              ) : (
                                <span>
                                  {
                                    dictionary.pages.register
                                      .birthdatePlaceholder
                                  }
                                </span>
                              )}
                              <CalendarIcon className="ms-auto h-4 w-4 opacity-50" />
                            </Button>
                          </FormControl>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                          <Calendar
                            mode="single"
                            selected={
                              field.value ? isoToDate(field.value) : undefined
                            }
                            onSelect={(date) => {
                              const newValue = date
                                ? dateToISOString(date)
                                : '';
                              if (newValue !== field.value) {
                                field.onChange(newValue);
                              }
                            }}
                            disabled={(date) =>
                              date > new Date() || date < new Date('1900-01-01')
                            }
                            captionLayout="dropdown"
                            locale={getCalendarLocale(lang)}
                            dir={getCalendarDirection(lang)}
                          />
                        </PopoverContent>
                      </Popover>
                      <FormMessage
                        id="birthdate-error"
                        role="alert"
                        aria-live="polite"
                      />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="phoneNumber"
                  render={({ field }) => (
                    <FormItem className="gap-1.5">
                      <FormLabel htmlFor="phoneNumber">
                        {dictionary.pages.register.phoneNumberLabel}
                      </FormLabel>
                      <FormControl>
                        <Input
                          id="phoneNumber"
                          type="tel"
                          placeholder={
                            dictionary.pages.register.phoneNumberPlaceholder
                          }
                          aria-describedby="phoneNumber-error"
                          aria-invalid={!!form.formState.errors.phoneNumber}
                          autoComplete="tel"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage
                        id="phoneNumber-error"
                        role="alert"
                        aria-live="polite"
                      />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem className="gap-1.5">
                      <FormLabel htmlFor="password">
                        {dictionary.pages.register.passwordLabel}
                      </FormLabel>
                      <FormControl>
                        <div className="relative">
                          <Input
                            id="password"
                            type={showPassword ? 'text' : 'password'}
                            placeholder={
                              dictionary.pages.register.passwordPlaceholder
                            }
                            aria-describedby="password-error"
                            aria-invalid={!!form.formState.errors.password}
                            autoComplete="new-password"
                            className="pe-10"
                            {...field}
                          />
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            className="absolute end-1 top-1 h-8 w-8"
                            onClick={() => setShowPassword((v) => !v)}
                            aria-label={
                              showPassword
                                ? dictionary.common.hidePassword
                                : dictionary.common.showPassword
                            }
                            aria-pressed={showPassword}
                          >
                            {showPassword ? (
                              <EyeOff className="h-4 w-4" />
                            ) : (
                              <Eye className="h-4 w-4" />
                            )}
                          </Button>
                        </div>
                      </FormControl>
                      <FormMessage
                        id="password-error"
                        role="alert"
                        aria-live="polite"
                      />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="confirmPassword"
                  render={({ field }) => (
                    <FormItem className="gap-1.5">
                      <FormLabel htmlFor="confirmPassword">
                        {dictionary.pages.register.confirmPasswordLabel}
                      </FormLabel>
                      <FormControl>
                        <div className="relative">
                          <Input
                            id="confirmPassword"
                            type={showConfirmPassword ? 'text' : 'password'}
                            placeholder={
                              dictionary.pages.register
                                .confirmPasswordPlaceholder
                            }
                            aria-describedby="confirmPassword-error"
                            aria-invalid={
                              !!form.formState.errors.confirmPassword
                            }
                            autoComplete="new-password"
                            className="pe-10"
                            {...field}
                          />
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            className="absolute end-1 top-1 h-8 w-8"
                            onClick={() => setShowConfirmPassword((v) => !v)}
                            aria-label={
                              showConfirmPassword
                                ? dictionary.common.hidePassword
                                : dictionary.common.showPassword
                            }
                            aria-pressed={showConfirmPassword}
                          >
                            {showConfirmPassword ? (
                              <EyeOff className="h-4 w-4" />
                            ) : (
                              <Eye className="h-4 w-4" />
                            )}
                          </Button>
                        </div>
                      </FormControl>
                      <FormMessage
                        id="confirmPassword-error"
                        role="alert"
                        aria-live="polite"
                      />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="acceptTerms"
                  render={({ field }) => (
                    <FormItem className="space-y-2">
                      <div className="flex flex-row items-start gap-3">
                        <FormControl>
                          <Checkbox
                            id="acceptTerms"
                            checked={field.value}
                            onCheckedChange={(checked) => {
                              if (typeof checked === 'boolean') {
                                field.onChange(checked);
                              }
                            }}
                            aria-describedby="acceptTerms-error"
                            aria-invalid={!!form.formState.errors.acceptTerms}
                            className="mt-0.5"
                          />
                        </FormControl>
                        <FormLabel
                          htmlFor="acceptTerms"
                          className="cursor-pointer text-sm font-normal"
                        >
                          {dictionary.pages.register.termsAndConditions}
                        </FormLabel>
                      </div>
                      <FormMessage
                        id="acceptTerms-error"
                        role="alert"
                        aria-live="polite"
                      />
                    </FormItem>
                  )}
                />
              </fieldset>

              <Button
                type="submit"
                className="w-full"
                disabled={registerMutation.isPending || !acceptTerms}
                aria-describedby="acceptTerms-error"
              >
                {registerMutation.isPending
                  ? dictionary.pages.register.creatingAccountButton
                  : dictionary.pages.register.registerButton}
              </Button>

              <Button
                type="button"
                variant="outline"
                className="w-full"
                onClick={handleGoogleRegister}
              >
                <StackIcon name="google" className="size-4" />
                {dictionary.pages.register.continueWithGoogle}
              </Button>
            </form>
          </Form>

          <Separator className="my-6" />

          <nav
            className="text-center"
            aria-label={dictionary.pages.register.authNavLabel}
          >
            <p className="text-muted-foreground text-sm">
              {dictionary.pages.register.hasAccount}{' '}
              <Link
                href={`/${lang}/login`}
                className="text-primary focus:ring-primary hover:underline focus:ring-2 focus:ring-offset-2 focus:outline-none"
                aria-label={dictionary.pages.register.signIn}
              >
                {dictionary.pages.register.signIn}
              </Link>
            </p>
          </nav>
        </CardContent>
      </Card>

      <Dialog open={showSuccessDialog} onOpenChange={setShowSuccessDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <span className="text-green-600">✓</span>
              {dictionary.pages.register.dialog.registrationSuccessTitle}
            </DialogTitle>
            <DialogDescription>
              {dictionary.pages.register.dialog.registrationSuccessMessage}
              <br />
              <span className="font-medium">{unconfirmedEmail}</span>
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              onClick={() => {
                setShowSuccessDialog(false);
                router.push(`/${lang}/login`);
              }}
              className="w-full"
            >
              {dictionary.pages.register.dialog.loginButton}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog
        open={showEmailNotConfirmedDialog}
        onOpenChange={setShowEmailNotConfirmedDialog}
      >
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>
              {dictionary.pages.register.dialog.emailNotConfirmedTitle}
            </DialogTitle>
            <DialogDescription>
              {dictionary.pages.register.dialog.emailNotConfirmedDescription.replace(
                '{email}',
                unconfirmedEmail
              )}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="flex flex-col gap-2 sm:flex-row">
            <Button
              variant="outline"
              onClick={() => setShowEmailNotConfirmedDialog(false)}
            >
              {dictionary.pages.register.dialog.cancelButton}
            </Button>
            <Button onClick={handleResendConfirmation} disabled={isResending}>
              {isResending
                ? dictionary.pages.register.dialog.resendingButton
                : dictionary.pages.register.dialog.resendConfirmationButton}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </main>
  );
}
