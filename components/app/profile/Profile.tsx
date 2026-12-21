'use client';
import Image from 'next/image';
import { type Dictionary } from '@/get-dictionary';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';
import { Input } from '@/components/ui/input';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { useEffect, useState } from 'react';
import { Skeleton } from '@/components/ui/skeleton';
import { Eye, EyeOff, Pencil, Save } from 'lucide-react';
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from '@/components/ui/input-otp';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { AuthService } from '@/lib/requests';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { UpdateUserSchema, type UpdateUserInput } from '@/types/services';
import type { TwoFASetupResponse } from '@/types/services';
import { toast } from 'sonner';
import { Calendar } from '@/components/ui/calendar';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { CalendarIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  formatDateLong,
  getCalendarLocale,
  getCalendarDirection,
  dateToISOString,
  isoToDate,
} from '@/lib/date-utils';
import { type Locale } from '@/i18n-config';
import { useRouter } from 'next/navigation';
import { clearAuthCookies } from '@/actions/cookies';
import { localizeErrorMessage } from '@/lib/error-localization';

export default function Profile({
  dictionary,
  lang,
}: {
  dictionary: Dictionary;
  lang: Locale;
}) {
  const [accountEditMode, setAccountEditMode] = useState(false);
  const [securityEditMode, setSecurityEditMode] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [tab, setTab] = useState('overview');
  const [twoFASetup, setTwoFASetup] = useState<
    TwoFASetupResponse | undefined
  >();
  const [twoFACode, setTwoFACode] = useState('');
  const [twoFADialogOpen, setTwoFADialogOpen] = useState(false);
  const [disable2FADialogOpen, setDisable2FADialogOpen] = useState(false);
  const [disable2FACode, setDisable2FACode] = useState('');
  const router = useRouter();
  const queryClient = useQueryClient();
  const [justEnteredEditMode, setJustEnteredEditMode] = useState(false);
  const accountForm = useForm<UpdateUserInput>({
    resolver: zodResolver(UpdateUserSchema),
    defaultValues: {},
    mode: 'onSubmit',
    reValidateMode: 'onSubmit',
  });

  const securityForm = useForm<{ password: string; confirmPassword: string }>({
    defaultValues: { password: '', confirmPassword: '' },
    mode: 'onSubmit',
    reValidateMode: 'onSubmit',
  });

  const {
    data: userData,
    isLoading,
    isError,
    refetch,
  } = useQuery({
    queryKey: ['user-profile'],
    queryFn: async () => {
      const res = await AuthService.fetchUser();
      return res.user;
    },
    staleTime: 10 * 60 * 1000, // 10 minutes
    gcTime: 45 * 60 * 1000, // 45 minutes
  });

  const setup2FAMutation = useMutation({
    mutationFn: async () => {
      return await AuthService.setupTwoFactor();
    },
    onSuccess: (data) => {
      setTwoFASetup(data);
      setTwoFACode('');
      setTwoFADialogOpen(true);
      toast.success(dictionary.pages.profile.twoFactor.setupSuccess);
    },
    onError: (error: unknown) => {
      toast.error(
        localizeErrorMessage(
          error,
          dictionary,
          dictionary.pages.profile.twoFactor.setupError
        )
      );
    },
  });

  const verify2FAMutation = useMutation({
    mutationFn: async (code: string) => {
      return await AuthService.verifyTwoFactor({ code });
    },
    onSuccess: (data) => {
      if (data.enabled) {
        toast.success(dictionary.pages.profile.twoFactor.enableSuccess);
        setTwoFASetup(undefined);
        setTwoFACode('');
        setTwoFADialogOpen(false);
        refetch();
      } else {
        toast.error(dictionary.pages.profile.twoFactor.invalidCode);
      }
    },
    onError: (error: unknown) => {
      toast.error(
        localizeErrorMessage(
          error,
          dictionary,
          dictionary.pages.profile.twoFactor.verifyError
        )
      );
    },
  });

  const disable2FAMutation = useMutation({
    mutationFn: async (code: string) => {
      return await AuthService.disableTwoFactor({ code });
    },
    onSuccess: () => {
      toast.success(dictionary.pages.profile.twoFactor.disableSuccess);
      setDisable2FADialogOpen(false);
      setDisable2FACode('');
      refetch();
    },
    onError: (error: unknown) => {
      toast.error(
        localizeErrorMessage(
          error,
          dictionary,
          dictionary.pages.profile.twoFactor.disableError
        )
      );
    },
  });

  useEffect(() => {
    if (userData) {
      accountForm.reset({
        username: userData.username,
        email: userData.email,
        firstName: userData.firstName || '',
        lastName: userData.lastName || '',
        birthdate: userData.birthdate || '',
        phoneNumber: userData.phoneNumber || '',
        profilePicture: userData.profilePicture || '',
      });
    }
  }, [userData, accountForm]);

  const mutation = useMutation({
    mutationFn: async (data: UpdateUserInput) => {
      return await AuthService.updateUser(data);
    },
    onSuccess: (data) => {
      // Update query cache with new user data immediately
      if (data.user) {
        queryClient.setQueryData(['user-profile'], data.user);
      }
      refetch();
      setAccountEditMode(false);
      setSecurityEditMode(false);
      securityForm.reset({ password: '', confirmPassword: '' });
      accountForm.clearErrors();
      securityForm.clearErrors();
      toast.success(dictionary.pages.profile.updateSuccess);
    },
    onError: (error) => {
      toast.error(
        localizeErrorMessage(
          error,
          dictionary,
          dictionary.pages.profile.updateError
        )
      );
    },
  });
  const deleteMutation = useMutation({
    mutationFn: async () => {
      return await AuthService.deleteUser();
    },
    onSuccess: async () => {
      setShowDeleteDialog(false);
      await clearAuthCookies();
      router.refresh();
    },
    onError: (error: unknown) => {
      toast.error(
        localizeErrorMessage(
          error,
          dictionary,
          dictionary.pages.profile.deleteError
        )
      );
    },
  });

  const onSubmitAccount = (data: UpdateUserInput) => {
    if (!accountEditMode || justEnteredEditMode) {
      return;
    }

    if (
      userData &&
      data.username === userData.username &&
      data.email === userData.email &&
      data.firstName === userData.firstName &&
      data.lastName === userData.lastName &&
      data.birthdate === userData.birthdate &&
      data.phoneNumber === (userData.phoneNumber || '') &&
      data.profilePicture === (userData.profilePicture || '')
    ) {
      return;
    }

    mutation.mutate(data);
  };

  const onSubmitSecurity = (data: {
    password: string;
    confirmPassword: string;
  }) => {
    if (!securityEditMode) return;
    mutation.mutate({ password: data.password });
  };

  if (isLoading)
    return (
      <main className="from-muted/60 to-background min-h-[90vh] bg-linear-to-br py-10">
        <div className="mx-auto max-w-4xl space-y-8">
          <Card className="dark:bg-card/90 rounded-2xl border-0 bg-white/90 shadow-xl">
            <CardHeader className="flex flex-row items-center gap-6 pb-4">
              <Skeleton className="h-24 w-24 rounded-full" />
              <div className="min-w-0 flex-1 space-y-2">
                <Skeleton className="h-7 w-56" />
                <Skeleton className="h-4 w-72" />
                <Skeleton className="h-5 w-20 rounded-full" />
              </div>
              <div className="flex flex-col items-end gap-2">
                <Skeleton className="h-10 w-28" />
              </div>
            </CardHeader>
          </Card>

          <div className="w-full">
            <div className="mb-4">
              <Skeleton className="h-10 w-80" />
            </div>

            <Card className="dark:bg-card/90 rounded-xl border-0 bg-white/90 shadow">
              <CardHeader>
                <Skeleton className="h-6 w-40" />
                <Skeleton className="h-4 w-64" />
              </CardHeader>
              <Separator />
              <CardContent className="pt-6">
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  <div className="space-y-2">
                    <Skeleton className="h-3 w-24" />
                    <Skeleton className="h-5 w-40" />
                  </div>
                  <div className="space-y-2">
                    <Skeleton className="h-3 w-20" />
                    <Skeleton className="h-5 w-64" />
                  </div>
                  <div className="space-y-2">
                    <Skeleton className="h-3 w-24" />
                    <Skeleton className="h-5 w-40" />
                  </div>
                  <div className="space-y-2">
                    <Skeleton className="h-3 w-24" />
                    <Skeleton className="h-5 w-40" />
                  </div>
                  <div className="space-y-2">
                    <Skeleton className="h-3 w-24" />
                    <Skeleton className="h-5 w-40" />
                  </div>
                  <div className="space-y-2">
                    <Skeleton className="h-3 w-28" />
                    <Skeleton className="h-5 w-44" />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <Skeleton className="h-3 w-28" />
                    <Skeleton className="h-5 w-52" />
                  </div>
                </div>

                <div className="mt-8 flex justify-end">
                  <Skeleton className="h-10 w-40" />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    );

  if (isError || !userData)
    return (
      <main className="from-muted/60 to-background min-h-[90vh] bg-linear-to-br py-10">
        <div className="mx-auto max-w-4xl space-y-8">
          <Card className="dark:bg-card/90 rounded-2xl border-0 bg-white/90 shadow-xl">
            <CardHeader className="flex flex-row items-center gap-6 pb-4">
              <Avatar className="h-24 w-24">
                <AvatarFallback className="text-3xl font-semibold">
                  ?
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 space-y-2">
                <CardTitle>{dictionary.pages.profile.title}</CardTitle>
                <CardDescription className="text-destructive font-semibold">
                  {dictionary.pages.profile.notFound}
                </CardDescription>
              </div>
            </CardHeader>
          </Card>
        </div>
      </main>
    );

  return (
    <main className="from-muted/60 to-background min-h-[90vh] bg-linear-to-br py-10">
      <div className="mx-auto max-w-4xl space-y-8">
        {/* Profile Header */}
        <Card className="dark:bg-card/90 rounded-2xl border-0 bg-white/90 shadow-xl">
          <CardHeader className="flex flex-row items-center gap-6 pb-4">
            <Avatar className="h-24 w-24">
              {userData?.profilePicture ? (
                <AvatarImage
                  src={userData.profilePicture}
                  alt={dictionary.pages.profile.title}
                />
              ) : (
                <AvatarFallback className="text-3xl font-semibold">
                  {userData?.firstName?.[0] || userData?.username?.[0] || 'U'}
                </AvatarFallback>
              )}
            </Avatar>
            <div className="min-w-0 flex-1">
              <CardTitle className="truncate text-2xl font-bold">
                {userData?.firstName ?? userData?.username}
              </CardTitle>
              <CardDescription className="text-muted-foreground truncate">
                {userData?.email}
              </CardDescription>
            </div>
          </CardHeader>
        </Card>
        {/* Tabs Section */}
        <Tabs value={tab} onValueChange={setTab} className="w-full">
          <TabsList className="bg-muted/60 mb-4">
            <TabsTrigger value="overview">
              {dictionary.pages.profile.tabs.overview}
            </TabsTrigger>
            <TabsTrigger value="account">
              {dictionary.pages.profile.tabs.account}
            </TabsTrigger>
            <TabsTrigger value="security">
              {dictionary.pages.profile.tabs.security}
            </TabsTrigger>
          </TabsList>
          {/* Overview Tab */}
          <TabsContent value="overview">
            <Card className="dark:bg-card/90 rounded-xl border-0 bg-white/90 shadow">
              <CardHeader>
                <CardTitle>{dictionary.pages.profile.tabs.overview}</CardTitle>
                <CardDescription>
                  {dictionary.pages.profile.personalInfoSection}
                </CardDescription>
              </CardHeader>
              <Separator />
              <CardContent className="pt-6">
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  <div>
                    <span className="text-muted-foreground mb-1 block text-xs">
                      {dictionary.pages.profile.username}
                    </span>
                    <span className="font-medium">
                      {userData?.username ?? dictionary.common.na}
                    </span>
                  </div>
                  <div>
                    <span className="text-muted-foreground mb-1 block text-xs">
                      {dictionary.pages.profile.email}
                    </span>
                    <span className="font-medium">
                      {userData?.email ?? dictionary.common.na}
                    </span>
                  </div>
                  <div>
                    <span className="text-muted-foreground mb-1 block text-xs">
                      {dictionary.pages.profile.firstName}
                    </span>
                    <span className="font-medium">
                      {userData?.firstName ?? dictionary.common.na}
                    </span>
                  </div>
                  <div>
                    <span className="text-muted-foreground mb-1 block text-xs">
                      {dictionary.pages.profile.lastName}
                    </span>
                    <span className="font-medium">
                      {userData?.lastName ?? dictionary.common.na}
                    </span>
                  </div>
                  <div>
                    <span className="text-muted-foreground mb-1 block text-xs">
                      {dictionary.pages.profile.birthdate}
                    </span>
                    <span className="font-medium">
                      {userData?.birthdate
                        ? formatDateLong(userData.birthdate)
                        : dictionary.common.na}
                    </span>
                  </div>
                  <div>
                    <span className="text-muted-foreground mb-1 block text-xs">
                      {dictionary.pages.profile.phoneNumber}
                    </span>
                    <span className="font-medium">
                      {userData?.phoneNumber ?? dictionary.common.na}
                    </span>
                  </div>
                  <div className="md:col-span-2">
                    <span className="text-muted-foreground mb-1 block text-xs">
                      {dictionary.pages.profile.dateJoined}
                    </span>
                    <span className="font-medium">
                      {userData?.dateJoined
                        ? formatDateLong(userData.dateJoined)
                        : dictionary.common.na}
                    </span>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap justify-end gap-4">
                  <Button
                    type="button"
                    variant="destructive"
                    onClick={() => setShowDeleteDialog(true)}
                    disabled={deleteMutation.isPending}
                    size="lg"
                    className="px-8"
                  >
                    {dictionary.pages.profile.deleteButton}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          {/* Account Tab */}
          <TabsContent value="account">
            <Card className="dark:bg-card/90 rounded-xl border-0 bg-white/90 shadow">
              <CardHeader>
                <CardTitle>{dictionary.pages.profile.tabs.account}</CardTitle>
                <CardDescription>
                  {dictionary.pages.profile.accountSection}
                </CardDescription>
              </CardHeader>
              <Separator />
              <CardContent className="pt-6">
                <Form {...accountForm}>
                  <form
                    method="post"
                    onSubmit={accountForm.handleSubmit(onSubmitAccount)}
                    className="space-y-8"
                  >
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                      <FormField
                        control={accountForm.control}
                        name="username"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>
                              {dictionary.pages.profile.username}
                            </FormLabel>
                            <FormControl>
                              <Input {...field} disabled={!accountEditMode} />
                            </FormControl>
                            <FormMessage className="min-h-5" />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={accountForm.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>
                              {dictionary.pages.profile.email}
                            </FormLabel>
                            <FormControl>
                              <Input
                                type="email"
                                {...field}
                                disabled={!accountEditMode}
                              />
                            </FormControl>
                            <FormMessage className="min-h-5" />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={accountForm.control}
                        name="firstName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>
                              {dictionary.pages.profile.firstName}
                            </FormLabel>
                            <FormControl>
                              <Input {...field} disabled={!accountEditMode} />
                            </FormControl>
                            <FormMessage className="min-h-5" />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={accountForm.control}
                        name="lastName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>
                              {dictionary.pages.profile.lastName}
                            </FormLabel>
                            <FormControl>
                              <Input {...field} disabled={!accountEditMode} />
                            </FormControl>
                            <FormMessage className="min-h-5" />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={accountForm.control}
                        name="birthdate"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>
                              {dictionary.pages.profile.birthdate}
                            </FormLabel>
                            <FormControl>
                              {accountEditMode ? (
                                <Popover>
                                  <PopoverTrigger asChild>
                                    <Button
                                      variant="outline"
                                      className={cn(
                                        'w-full ps-3 text-start font-normal',
                                        !field.value && 'text-muted-foreground'
                                      )}
                                    >
                                      {field.value ? (
                                        formatDateLong(field.value)
                                      ) : (
                                        <span>
                                          {dictionary.pages.profile.selectDate}
                                        </span>
                                      )}
                                      <CalendarIcon className="ms-auto h-4 w-4 opacity-50" />
                                    </Button>
                                  </PopoverTrigger>
                                  <PopoverContent
                                    className="w-auto p-0"
                                    align="start"
                                  >
                                    <Calendar
                                      mode="single"
                                      selected={
                                        field.value
                                          ? isoToDate(field.value)
                                          : undefined
                                      }
                                      onSelect={(date) => {
                                        // Only update if the date actually changed
                                        const newValue = date
                                          ? dateToISOString(date)
                                          : '';
                                        if (newValue !== field.value) {
                                          field.onChange(newValue);
                                        }
                                      }}
                                      disabled={(date) =>
                                        date > new Date() ||
                                        date < new Date('1900-01-01')
                                      }
                                      captionLayout="dropdown"
                                      locale={getCalendarLocale(lang)}
                                      dir={getCalendarDirection(lang)}
                                    />
                                  </PopoverContent>
                                </Popover>
                              ) : (
                                <Input
                                  value={
                                    field.value
                                      ? formatDateLong(field.value)
                                      : dictionary.pages.profile.notSet
                                  }
                                  disabled
                                  readOnly
                                />
                              )}
                            </FormControl>
                            <FormMessage className="min-h-5" />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={accountForm.control}
                        name="phoneNumber"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>
                              {dictionary.pages.profile.phoneNumber}
                            </FormLabel>
                            <FormControl>
                              <Input {...field} disabled={!accountEditMode} />
                            </FormControl>
                            <FormMessage className="min-h-5" />
                          </FormItem>
                        )}
                      />
                      <div className="md:col-span-2">
                        <FormLabel>
                          {dictionary.pages.profile.dateJoined}
                        </FormLabel>
                        <Input
                          value={
                            userData.dateJoined
                              ? formatDateLong(userData.dateJoined)
                              : dictionary.common.na
                          }
                          disabled
                          readOnly
                        />
                      </div>
                    </div>
                    <div className="mt-6 flex flex-wrap justify-end gap-4">
                      {accountEditMode ? (
                        <>
                          <Button
                            type="submit"
                            disabled={mutation.isPending}
                            size="lg"
                            className="px-8"
                          >
                            <Save className="me-2 h-4 w-4" />
                            {dictionary.pages.profile.saveButton}
                          </Button>
                          <Button
                            type="button"
                            variant="secondary"
                            onClick={() => {
                              setAccountEditMode(false);
                              accountForm.reset({
                                username: userData.username,
                                email: userData.email,
                                firstName: userData.firstName || '',
                                lastName: userData.lastName || '',
                                birthdate: userData.birthdate || '',
                                phoneNumber: userData.phoneNumber || '',
                                profilePicture: userData.profilePicture || '',
                              });
                            }}
                            disabled={mutation.isPending}
                            size="lg"
                            className="px-8"
                          >
                            {dictionary.pages.profile.cancelButton}
                          </Button>
                        </>
                      ) : (
                        <Button
                          type="button"
                          onClick={() => {
                            setAccountEditMode(true);
                            setJustEnteredEditMode(true);
                            accountForm.clearErrors();
                            setTimeout(
                              () => setJustEnteredEditMode(false),
                              500
                            );
                          }}
                          size="lg"
                          className="px-8"
                        >
                          <Pencil className="me-2 h-4 w-4" />
                          {dictionary.pages.profile.editButton}
                        </Button>
                      )}
                    </div>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </TabsContent>
          {/* Security Tab */}
          <TabsContent value="security">
            <Card className="dark:bg-card/90 rounded-xl border-0 bg-white/90 shadow">
              <CardHeader>
                <CardTitle>{dictionary.pages.profile.tabs.security}</CardTitle>
                <CardDescription>
                  {dictionary.pages.profile.securitySection}
                </CardDescription>
              </CardHeader>
              <Separator />
              <CardContent className="pt-6">
                <Form {...securityForm}>
                  <form
                    method="post"
                    onSubmit={securityForm.handleSubmit(onSubmitSecurity)}
                    className="space-y-8"
                  >
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                      <FormField
                        control={securityForm.control}
                        name="password"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>
                              {dictionary.pages.register.passwordLabel}
                            </FormLabel>
                            <FormControl>
                              <div className="relative">
                                <Input
                                  type={showPassword ? 'text' : 'password'}
                                  {...field}
                                  autoComplete="new-password"
                                  disabled={!securityEditMode}
                                  className="pe-10"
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
                                  disabled={!securityEditMode}
                                >
                                  {showPassword ? (
                                    <EyeOff className="h-4 w-4" />
                                  ) : (
                                    <Eye className="h-4 w-4" />
                                  )}
                                </Button>
                              </div>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={securityForm.control}
                        name="confirmPassword"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>
                              {dictionary.pages.register.confirmPasswordLabel}
                            </FormLabel>
                            <FormControl>
                              <div className="relative">
                                <Input
                                  type={
                                    showConfirmPassword ? 'text' : 'password'
                                  }
                                  {...field}
                                  autoComplete="new-password"
                                  disabled={!securityEditMode}
                                  className="pe-10"
                                />
                                <Button
                                  type="button"
                                  variant="ghost"
                                  size="icon"
                                  className="absolute end-1 top-1 h-8 w-8"
                                  onClick={() =>
                                    setShowConfirmPassword((v) => !v)
                                  }
                                  aria-label={
                                    showConfirmPassword
                                      ? dictionary.common.hidePassword
                                      : dictionary.common.showPassword
                                  }
                                  aria-pressed={showConfirmPassword}
                                  disabled={!securityEditMode}
                                >
                                  {showConfirmPassword ? (
                                    <EyeOff className="h-4 w-4" />
                                  ) : (
                                    <Eye className="h-4 w-4" />
                                  )}
                                </Button>
                              </div>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    <div className="mt-6 flex flex-wrap justify-end gap-4">
                      {securityEditMode ? (
                        <>
                          <Button
                            type="submit"
                            disabled={mutation.isPending}
                            size="lg"
                            className="px-8"
                          >
                            <Save className="me-2 h-4 w-4" />
                            {dictionary.pages.profile.saveButton}
                          </Button>
                          <Button
                            type="button"
                            variant="secondary"
                            onClick={() => {
                              setSecurityEditMode(false);
                              securityForm.reset({
                                password: '',
                                confirmPassword: '',
                              });
                              securityForm.clearErrors();
                            }}
                            disabled={mutation.isPending}
                            size="lg"
                            className="px-8"
                          >
                            {dictionary.pages.profile.cancelButton}
                          </Button>
                        </>
                      ) : (
                        <Button
                          type="button"
                          onClick={() => {
                            setSecurityEditMode(true);
                            securityForm.reset(
                              {
                                password: '',
                                confirmPassword: '',
                              },
                              { keepDefaultValues: true }
                            );
                            securityForm.clearErrors();
                          }}
                          size="lg"
                          className="px-8"
                        >
                          <Pencil className="me-2 h-4 w-4" />
                          {dictionary.pages.profile.editButton}
                        </Button>
                      )}
                    </div>
                  </form>
                </Form>

                <Separator className="my-8" />

                <div className="space-y-4">
                  <div>
                    <div className="text-base font-semibold">
                      {dictionary.pages.profile.twoFactor.title}
                    </div>
                    <div className="text-muted-foreground text-sm">
                      {dictionary.pages.profile.twoFactor.description}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    {userData.twoFactorEnabled ? (
                      <Button
                        type="button"
                        variant="destructive"
                        onClick={() => {
                          setDisable2FACode('');
                          setDisable2FADialogOpen(true);
                        }}
                        disabled={disable2FAMutation.isPending}
                      >
                        {dictionary.pages.profile.twoFactor.disableButton}
                      </Button>
                    ) : (
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => {
                          if (twoFASetup) setTwoFADialogOpen(true);
                          else setup2FAMutation.mutate();
                        }}
                        disabled={
                          setup2FAMutation.isPending ||
                          verify2FAMutation.isPending
                        }
                      >
                        {setup2FAMutation.isPending
                          ? dictionary.pages.profile.twoFactor.settingUp
                          : dictionary.pages.profile.twoFactor.setupButton}
                      </Button>
                    )}
                  </div>
                </div>

                <Dialog
                  open={disable2FADialogOpen}
                  onOpenChange={(open) => {
                    setDisable2FADialogOpen(open);
                    if (!open) setDisable2FACode('');
                  }}
                >
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>
                        {dictionary.pages.profile.twoFactor.disableButton}
                      </DialogTitle>
                      <DialogDescription>
                        {dictionary.pages.profile.twoFactor.description}
                      </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4 py-2">
                      <div className="text-sm font-medium">
                        {dictionary.pages.profile.twoFactor.enterCode}
                      </div>
                      <InputOTP
                        maxLength={6}
                        value={disable2FACode}
                        onChange={(v) => setDisable2FACode(v)}
                        disabled={disable2FAMutation.isPending}
                      >
                        <InputOTPGroup>
                          <InputOTPSlot index={0} />
                          <InputOTPSlot index={1} />
                          <InputOTPSlot index={2} />
                          <InputOTPSlot index={3} />
                          <InputOTPSlot index={4} />
                          <InputOTPSlot index={5} />
                        </InputOTPGroup>
                      </InputOTP>
                    </div>
                    <DialogFooter>
                      <Button
                        type="button"
                        variant="secondary"
                        onClick={() => {
                          setDisable2FADialogOpen(false);
                          setDisable2FACode('');
                        }}
                        disabled={disable2FAMutation.isPending}
                      >
                        {dictionary.pages.profile.cancelButton}
                      </Button>
                      <Button
                        type="button"
                        variant="destructive"
                        onClick={() =>
                          disable2FAMutation.mutate(disable2FACode.trim())
                        }
                        disabled={
                          disable2FAMutation.isPending ||
                          disable2FACode.trim().length !== 6
                        }
                      >
                        {disable2FAMutation.isPending
                          ? dictionary.pages.profile.twoFactor.disabling
                          : dictionary.pages.profile.twoFactor.disableButton}
                      </Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>

                <Dialog
                  open={twoFADialogOpen}
                  onOpenChange={(open) => {
                    setTwoFADialogOpen(open);
                    if (!open) {
                      setTwoFACode('');
                    }
                  }}
                >
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>
                        {dictionary.pages.profile.twoFactor.title}
                      </DialogTitle>
                      <DialogDescription>
                        {dictionary.pages.profile.twoFactor.description}
                      </DialogDescription>
                    </DialogHeader>

                    <div className="space-y-6">
                      {twoFASetup ? (
                        <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-2">
                          <div className="space-y-3">
                            <div className="text-sm font-medium">
                              {dictionary.pages.profile.twoFactor.scanQr}
                            </div>
                            <div className="bg-background w-fit rounded-lg border p-4">
                              <Image
                                src={twoFASetup.qrCode}
                                alt={dictionary.pages.profile.twoFactor.qrAlt}
                                width={176}
                                height={176}
                                className="h-44 w-44"
                              />
                            </div>
                          </div>

                          <div className="space-y-4">
                            <div className="space-y-2">
                              <div className="text-sm font-medium">
                                {dictionary.pages.profile.twoFactor.manualKey}
                              </div>
                              <div className="bg-muted/40 rounded-md border px-3 py-2 font-mono text-xs break-all">
                                {twoFASetup.secret}
                              </div>
                            </div>

                            <div className="space-y-2">
                              <div className="text-sm font-medium">
                                {dictionary.pages.profile.twoFactor.enterCode}
                              </div>

                              <InputOTP
                                maxLength={6}
                                value={twoFACode}
                                onChange={(v) => setTwoFACode(v)}
                                disabled={verify2FAMutation.isPending}
                              >
                                <InputOTPGroup>
                                  <InputOTPSlot index={0} />
                                  <InputOTPSlot index={1} />
                                  <InputOTPSlot index={2} />
                                  <InputOTPSlot index={3} />
                                  <InputOTPSlot index={4} />
                                  <InputOTPSlot index={5} />
                                </InputOTPGroup>
                              </InputOTP>
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div className="flex justify-end">
                          <Button
                            type="button"
                            variant="outline"
                            onClick={() => setup2FAMutation.mutate()}
                            disabled={setup2FAMutation.isPending}
                          >
                            {setup2FAMutation.isPending
                              ? dictionary.pages.profile.twoFactor.settingUp
                              : dictionary.pages.profile.twoFactor.setupButton}
                          </Button>
                        </div>
                      )}
                    </div>

                    <DialogFooter>
                      <Button
                        type="button"
                        variant="secondary"
                        onClick={() => {
                          setTwoFADialogOpen(false);
                          setTwoFACode('');
                        }}
                        disabled={
                          verify2FAMutation.isPending ||
                          setup2FAMutation.isPending
                        }
                      >
                        {dictionary.pages.profile.cancelButton}
                      </Button>

                      <Button
                        type="button"
                        onClick={() =>
                          verify2FAMutation.mutate(twoFACode.trim())
                        }
                        disabled={
                          verify2FAMutation.isPending ||
                          setup2FAMutation.isPending ||
                          !twoFASetup ||
                          twoFACode.trim().length !== 6
                        }
                      >
                        {verify2FAMutation.isPending
                          ? dictionary.pages.profile.twoFactor.verifying
                          : dictionary.pages.profile.twoFactor.enableButton}
                      </Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        <Dialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{dictionary.pages.profile.deleteTitle}</DialogTitle>
              <DialogDescription>
                {dictionary.pages.profile.deleteDescription}
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <Button
                variant="destructive"
                onClick={() => {
                  deleteMutation.mutate();
                }}
                disabled={deleteMutation.isPending}
              >
                {dictionary.pages.profile.deleteConfirmButton}
              </Button>
              <DialogClose asChild>
                <Button variant="secondary">
                  {dictionary.pages.profile.cancelButton}
                </Button>
              </DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </main>
  );
}
