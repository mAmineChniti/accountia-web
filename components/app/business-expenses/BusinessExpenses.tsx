'use client';

import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  Receipt,
  Search,
  Loader2,
  AlertCircle,
  MoreVertical,
  Trash2,
  CheckCircle,
  XCircle,
  PlusCircle,
  TrendingUp,
  Clock,
  DollarSign,
  ScanLine,
  Sparkles,
  Upload,
} from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';

import { useRef } from 'react';
import { type Dictionary } from '@/get-dictionary';
import { ExpensesService } from '@/lib/requests';
import type { ExtractedReceiptData } from '@/types/services';
import { CreateExpenseSchema, type CreateExpenseInput } from '@/types/services';
import type {
  Expense,
  ExpenseListResponse,
  ExpenseSummaryResponse,
} from '@/types/services';
import { cn } from '@/lib/utils';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Skeleton } from '@/components/ui/skeleton';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

const STATUS_COLORS: Record<string, string> = {
  draft: 'bg-gray-100 text-gray-700 dark:bg-gray-900/30 dark:text-gray-400',
  submitted:
    'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
  approved:
    'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
  rejected: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
  reimbursed:
    'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
};

const CATEGORIES = [
  'travel',
  'meals',
  'accommodation',
  'office_supplies',
  'software',
  'hardware',
  'marketing',
  'utilities',
  'professional_services',
  'other',
];

export function BusinessExpenses({
  businessId,
  dictionary,
}: {
  businessId: string;
  dictionary: Dictionary;
}) {
  const queryClient = useQueryClient();
  const d = dictionary.pages.businessExpenses;
  const [search, setSearch] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [createOpen, setCreateOpen] = useState(false);
  const [scanOpen, setScanOpen] = useState(false);
  const [scanResult, setScanResult] = useState<
    ExtractedReceiptData | undefined
  >();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const scanMutation = useMutation({
    mutationFn: (file: File) =>
      ExpensesService.extractReceipt(file, businessId),
    onSuccess: (data) => {
      setScanResult(data);
      form.reset({
        businessId,
        title: data.title,
        amount: data.amount,
        category: data.category as CreateExpenseInput['category'],
        expenseDate: data.expenseDate,
        currency: data.currency,
        vendor: data.vendor,
        description: data.description,
      });
      setScanOpen(false);
      setCreateOpen(true);
      toast.success(
        data.confidence === 'high' ? d.receiptScanned : d.receiptPartial,
        { duration: 4000 }
      );
    },
    onError: (err: Error) => toast.error(err.message || d.scanFailed),
  });

  const [rejectDialog, setRejectDialog] = useState<{
    open: boolean;
    expenseId: string | undefined;
  }>({ open: false, expenseId: undefined });
  const [rejectNote, setRejectNote] = useState('');

  const {
    data: expensesData,
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: ['business-expenses', businessId, currentPage, statusFilter],
    queryFn: () =>
      ExpensesService.getExpenses({
        businessId,
        page: currentPage,
        limit: 10,
        status: statusFilter === 'all' ? undefined : statusFilter,
      }),
    staleTime: 5 * 60 * 1000,
  });

  const { data: summary } = useQuery({
    queryKey: ['expense-summary', businessId],
    queryFn: () => ExpensesService.getSummary(businessId),
    staleTime: 5 * 60 * 1000,
  });

  const form = useForm<CreateExpenseInput>({
    resolver: zodResolver(CreateExpenseSchema),
    defaultValues: {
      businessId,
      title: '',
      amount: 0,
      category: 'other',
      expenseDate: new Date().toISOString().split('T')[0],
      currency: 'TND',
      vendor: '',
      description: '',
    },
  });

  const createMutation = useMutation({
    mutationFn: (data: CreateExpenseInput) =>
      ExpensesService.createExpense(data),
    onSuccess: () => {
      toast.success(d.expenseCreated);
      queryClient.invalidateQueries({
        queryKey: ['business-expenses', businessId],
      });
      queryClient.invalidateQueries({
        queryKey: ['expense-summary', businessId],
      });
      setCreateOpen(false);
      form.reset({
        businessId,
        title: '',
        amount: 0,
        category: 'other',
        expenseDate: new Date().toISOString().split('T')[0],
        currency: 'TND',
        vendor: '',
        description: '',
      });
    },
    onError: (err: Error) => toast.error(err.message || d.failedToCreate),
  });

  const submitMutation = useMutation({
    mutationFn: (id: string) => ExpensesService.submitExpense(id, businessId),
    onSuccess: () => {
      toast.success(d.submittedForReview);
      queryClient.invalidateQueries({
        queryKey: ['business-expenses', businessId],
      });
    },
    onError: (err: Error) => toast.error(err.message || d.failedToSubmit),
  });

  const reviewMutation = useMutation({
    mutationFn: ({
      id,
      decision,
      reviewNotes,
    }: {
      id: string;
      decision: 'approved' | 'rejected';
      reviewNotes?: string;
    }) =>
      ExpensesService.reviewExpense(id, { businessId, decision, reviewNotes }),
    onSuccess: (_, { decision }) => {
      toast.success(
        decision === 'approved' ? d.expenseApproved : d.expenseRejected
      );
      queryClient.invalidateQueries({
        queryKey: ['business-expenses', businessId],
      });
      queryClient.invalidateQueries({
        queryKey: ['expense-summary', businessId],
      });
    },
    onError: (err: Error) => toast.error(err.message || d.failedToReview),
  });

  const reimburseMutation = useMutation({
    mutationFn: (id: string) => ExpensesService.markReimbursed(id, businessId),
    onSuccess: () => {
      toast.success(d.expenseReimbursed);
      queryClient.invalidateQueries({
        queryKey: ['business-expenses', businessId],
      });
      queryClient.invalidateQueries({
        queryKey: ['expense-summary', businessId],
      });
    },
    onError: (err: Error) => toast.error(err.message || d.failedToReimburse),
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => ExpensesService.deleteExpense(id, businessId),
    onSuccess: () => {
      toast.success(d.expenseDeleted);
      queryClient.invalidateQueries({
        queryKey: ['business-expenses', businessId],
      });
    },
    onError: (err: Error) => toast.error(err.message || d.failedToDelete),
  });

  const expenses = (expensesData as ExpenseListResponse)?.expenses ?? [];
  const totalPages = expensesData
    ? Math.ceil((expensesData as ExpenseListResponse).total / 10)
    : 1;
  const summaryData = summary as ExpenseSummaryResponse;

  if (error) {
    return (
      <div className="w-full space-y-6 px-4 py-10 sm:px-6 lg:px-8">
        <div className="bg-destructive/10 text-destructive flex items-center gap-3 rounded-lg p-4">
          <AlertCircle className="h-5 w-5" />
          <span className="text-sm">{d.failedToLoad}</span>
          <Button variant="outline" size="sm" onClick={() => refetch()}>
            {d.retry}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full space-y-6 px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold tracking-tight">{d.title}</h1>
          <p className="text-muted-foreground">{d.description}</p>
        </div>
        <div className="flex gap-2">
          {/* Scan Receipt Dialog */}
          <Dialog open={scanOpen} onOpenChange={setScanOpen}>
            <DialogTrigger asChild>
              <Button variant="outline" className="gap-2">
                <ScanLine className="h-4 w-4" />
                {d.scanReceipt}
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-purple-500" />
                  {d.aiReceiptScanner}
                </DialogTitle>
              </DialogHeader>
              <div className="space-y-4 py-2">
                <p className="text-muted-foreground text-sm">
                  {d.aiScannerDescription}
                </p>
                <Input
                  ref={fileInputRef}
                  type="file"
                  accept="image/png,image/jpeg,image/webp,application/pdf"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) scanMutation.mutate(file);
                  }}
                />
                <Button
                  type="button"
                  variant="ghost"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={scanMutation.isPending}
                  className="border-muted-foreground/30 hover:border-primary/50 hover:bg-muted/50 h-auto w-full cursor-pointer flex-col items-center gap-3 rounded-xl border-2 border-dashed p-8 whitespace-normal transition-colors disabled:cursor-not-allowed"
                >
                  {scanMutation.isPending ? (
                    <>
                      <Loader2 className="h-10 w-10 animate-spin text-purple-500" />
                      <span className="text-sm font-medium">{d.aiReading}</span>
                      <span className="text-muted-foreground text-xs">
                        {d.aiReadingHint}
                      </span>
                    </>
                  ) : (
                    <>
                      <Upload className="text-muted-foreground h-10 w-10" />
                      <span className="text-sm font-medium">
                        {d.clickToUpload}
                      </span>
                      <span className="text-muted-foreground text-xs">
                        {d.uploadFormats}
                      </span>
                    </>
                  )}
                </Button>
                {scanResult && (
                  <div className="bg-muted/50 rounded-lg p-3 text-xs">
                    <span className="font-medium">{d.lastScan}:</span>{' '}
                    {scanResult.vendor || d.unknownVendor} · {scanResult.amount}{' '}
                    {scanResult.currency} ·{' '}
                    <span
                      className={cn(
                        scanResult.confidence === 'high'
                          ? 'text-green-600'
                          : scanResult.confidence === 'medium'
                            ? 'text-yellow-600'
                            : 'text-red-600'
                      )}
                    >
                      {scanResult.confidence} {d.confidence}
                    </span>
                  </div>
                )}
              </div>
            </DialogContent>
          </Dialog>

          <Dialog open={createOpen} onOpenChange={setCreateOpen}>
            <DialogTrigger asChild>
              <Button className="gap-2">
                <PlusCircle className="h-4 w-4" /> {d.newExpense}
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-lg">
              <DialogHeader>
                <DialogTitle>{d.createExpense}</DialogTitle>
              </DialogHeader>
              <Form {...form}>
                <form
                  method="post"
                  onSubmit={form.handleSubmit((d) => createMutation.mutate(d))}
                  className="space-y-4"
                >
                  <FormField
                    control={form.control}
                    name="title"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{d.titleLabel}</FormLabel>
                        <FormControl>
                          <Input {...field} placeholder={d.titlePlaceholder} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <FormField
                      control={form.control}
                      name="amount"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>{d.amountLabel}</FormLabel>
                          <FormControl>
                            <Input
                              type="number"
                              step="0.01"
                              {...field}
                              onChange={(e) =>
                                field.onChange(
                                  Number.parseFloat(e.target.value) || 0
                                )
                              }
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="expenseDate"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>{d.dateLabel}</FormLabel>
                          <FormControl>
                            <Input type="date" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <FormField
                    control={form.control}
                    name="category"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{d.categoryLabel}</FormLabel>
                        <Select
                          onValueChange={field.onChange}
                          defaultValue={field.value}
                        >
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {CATEGORIES.map((c) => (
                              <SelectItem key={c} value={c}>
                                {c
                                  .replace('_', ' ')
                                  .replaceAll(/\b\w/g, (l) => l.toUpperCase())}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="vendor"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{d.vendorOptional}</FormLabel>
                        <FormControl>
                          <Input {...field} placeholder={d.vendorPlaceholder} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="description"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{d.descriptionOptional}</FormLabel>
                        <FormControl>
                          <Input
                            {...field}
                            placeholder={d.descriptionPlaceholder}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <DialogFooter className="pt-2">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setCreateOpen(false)}
                    >
                      {d.cancel}
                    </Button>
                    <Button type="submit" disabled={createMutation.isPending}>
                      {createMutation.isPending ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        d.createExpense
                      )}
                    </Button>
                  </DialogFooter>
                </form>
              </Form>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Summary Cards */}
      {summaryData && (
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <Card className="dark:bg-card/90 border-0 bg-white/90 shadow-sm">
            <CardContent className="p-4">
              <div className="text-muted-foreground flex items-center gap-2 text-sm">
                <DollarSign className="h-4 w-4" />
                {d.totalSpend}
              </div>
              <p className="mt-1 text-2xl font-bold">
                {summaryData.totalAmount?.toLocaleString(undefined, {
                  minimumFractionDigits: 2,
                })}{' '}
                TND
              </p>
            </CardContent>
          </Card>
          <Card className="dark:bg-card/90 border-0 bg-white/90 shadow-sm">
            <CardContent className="p-4">
              <div className="text-muted-foreground flex items-center gap-2 text-sm">
                <Clock className="h-4 w-4" />
                {d.pendingReview}
              </div>
              <p className="mt-1 text-2xl font-bold">
                {summaryData.pendingReview ?? 0}
              </p>
            </CardContent>
          </Card>
          <Card className="dark:bg-card/90 border-0 bg-white/90 shadow-sm">
            <CardContent className="p-4">
              <div className="text-muted-foreground flex items-center gap-2 text-sm">
                <CheckCircle className="h-4 w-4 text-green-500" />
                {d.approved}
              </div>
              <p className="mt-1 text-2xl font-bold">
                {summaryData.byStatus?.find((s) => s.status === 'approved')
                  ?.count ?? 0}
              </p>
            </CardContent>
          </Card>
          <Card className="dark:bg-card/90 border-0 bg-white/90 shadow-sm">
            <CardContent className="p-4">
              <div className="text-muted-foreground flex items-center gap-2 text-sm">
                <TrendingUp className="h-4 w-4" />
                Reimbursed
              </div>
              <p className="mt-1 text-2xl font-bold">
                {summaryData.byStatus
                  ?.find((s) => s.status === 'reimbursed')
                  ?.total?.toLocaleString(undefined, {
                    minimumFractionDigits: 2,
                  }) ?? '0.00'}{' '}
                TND
              </p>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Filters */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative max-w-sm flex-1">
          <Search className="text-muted-foreground absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2" />
          <Input
            placeholder={d.searchPlaceholder}
            className="ps-9"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-48">
            <SelectValue placeholder={d.allStatuses} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{d.allStatuses}</SelectItem>
            {['draft', 'submitted', 'approved', 'rejected', 'reimbursed'].map(
              (s) => (
                <SelectItem key={s} value={s}>
                  {s.charAt(0).toUpperCase() + s.slice(1)}
                </SelectItem>
              )
            )}
          </SelectContent>
        </Select>
      </div>

      {/* Table */}
      <Card className="dark:bg-card/90 border-0 bg-white/90 shadow-sm">
        <CardContent className="p-0">
          {isLoading ? (
            <div className="space-y-2 p-4">
              {Array.from({ length: 6 }).map((_, i) => (
                <Skeleton key={i} className="h-12 w-full" />
              ))}
            </div>
          ) : expenses.length === 0 ? (
            <div className="flex flex-col items-center gap-3 py-16 text-center">
              <Receipt className="text-muted-foreground h-12 w-12 opacity-50" />
              <p className="text-lg font-medium">{d.noExpenses}</p>
              <p className="text-muted-foreground text-sm">
                {d.noExpensesHint}
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="border-border/50 border-b hover:bg-transparent">
                    <TableHead className="font-semibold">
                      {d.columnTitle}
                    </TableHead>
                    <TableHead className="font-semibold">
                      {d.columnCategory}
                    </TableHead>
                    <TableHead className="font-semibold">
                      {d.columnAmount}
                    </TableHead>
                    <TableHead className="font-semibold">
                      {d.columnDate}
                    </TableHead>
                    <TableHead className="font-semibold">
                      {d.columnSubmittedBy}
                    </TableHead>
                    <TableHead className="font-semibold">
                      {d.columnStatus}
                    </TableHead>
                    <TableHead className="w-12" />
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {expenses
                    .filter(
                      (e) =>
                        !search ||
                        e.title.toLowerCase().includes(search.toLowerCase()) ||
                        (e.vendor ?? '')
                          .toLowerCase()
                          .includes(search.toLowerCase())
                    )
                    .map((expense: Expense) => (
                      <TableRow
                        key={expense.id}
                        className="group hover:bg-primary/5 border-border/30 border-b transition-colors"
                      >
                        <TableCell className="font-medium">
                          <div>{expense.title}</div>
                          {expense.vendor && (
                            <div className="text-muted-foreground text-xs">
                              {expense.vendor}
                            </div>
                          )}
                        </TableCell>
                        <TableCell>
                          <span className="capitalize">
                            {expense.category.replace('_', ' ')}
                          </span>
                        </TableCell>
                        <TableCell className="font-medium">
                          {expense.amount.toLocaleString(undefined, {
                            minimumFractionDigits: 2,
                          })}{' '}
                          {expense.currency}
                        </TableCell>
                        <TableCell className="text-muted-foreground text-sm">
                          {new Date(expense.expenseDate).toLocaleDateString()}
                        </TableCell>
                        <TableCell className="text-sm">
                          {expense.submittedByName}
                        </TableCell>
                        <TableCell>
                          <Badge
                            className={cn(STATUS_COLORS[expense.status] ?? '')}
                          >
                            {expense.status.charAt(0).toUpperCase() +
                              expense.status.slice(1)}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          {(expense.status === 'draft' ||
                            expense.status === 'submitted' ||
                            expense.status === 'approved') && (
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button
                                  type="button"
                                  variant="ghost"
                                  size="icon"
                                  className="h-8 w-8 opacity-100 transition-opacity group-focus-within:opacity-100 focus-visible:opacity-100 sm:opacity-0 sm:group-hover:opacity-100"
                                  aria-label={dictionary.a11y.actions}
                                >
                                  <MoreVertical className="h-4 w-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                {expense.status === 'draft' && (
                                  <DropdownMenuItem
                                    className="cursor-pointer gap-2"
                                    onClick={() =>
                                      submitMutation.mutate(expense.id)
                                    }
                                  >
                                    <CheckCircle className="h-4 w-4 text-green-500" />{' '}
                                    {d.submitForReview}
                                  </DropdownMenuItem>
                                )}
                                {expense.status === 'submitted' && (
                                  <DropdownMenuItem
                                    className="cursor-pointer gap-2 text-green-700"
                                    onClick={() =>
                                      reviewMutation.mutate({
                                        id: expense.id,
                                        decision: 'approved',
                                      })
                                    }
                                  >
                                    <CheckCircle className="h-4 w-4" />{' '}
                                    {d.approve}
                                  </DropdownMenuItem>
                                )}
                                {expense.status === 'submitted' && (
                                  <DropdownMenuItem
                                    className="text-destructive cursor-pointer gap-2"
                                    onClick={() => {
                                      setRejectNote('');
                                      setRejectDialog({
                                        open: true,
                                        expenseId: expense.id,
                                      });
                                    }}
                                  >
                                    <XCircle className="h-4 w-4" /> {d.reject}
                                  </DropdownMenuItem>
                                )}
                                {expense.status === 'approved' && (
                                  <DropdownMenuItem
                                    className="cursor-pointer gap-2"
                                    onClick={() =>
                                      reimburseMutation.mutate(expense.id)
                                    }
                                  >
                                    <TrendingUp className="h-4 w-4" />{' '}
                                    {d.markReimbursed}
                                  </DropdownMenuItem>
                                )}
                                {expense.status === 'draft' && (
                                  <DropdownMenuItem
                                    className="text-destructive cursor-pointer gap-2"
                                    onClick={() =>
                                      deleteMutation.mutate(expense.id)
                                    }
                                  >
                                    <Trash2 className="h-4 w-4" /> {d.delete}
                                  </DropdownMenuItem>
                                )}
                              </DropdownMenuContent>
                            </DropdownMenu>
                          )}
                        </TableCell>
                      </TableRow>
                    ))}
                </TableBody>
              </Table>
              {totalPages > 1 && (
                <div className="flex items-center justify-end gap-2 p-4">
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={currentPage === 1}
                    onClick={() => setCurrentPage((p) => p - 1)}
                  >
                    {d.previous}
                  </Button>
                  <span className="text-sm">
                    Page {currentPage} of {totalPages}
                  </span>
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={currentPage === totalPages}
                    onClick={() => setCurrentPage((p) => p + 1)}
                  >
                    {d.next}
                  </Button>
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Reject expense dialog */}
      <Dialog
        open={rejectDialog.open}
        onOpenChange={(open) =>
          setRejectDialog({
            open,
            expenseId: open ? rejectDialog.expenseId : undefined,
          })
        }
      >
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>{d.rejectTitle}</DialogTitle>
          </DialogHeader>
          <div className="space-y-3 py-2">
            <p className="text-muted-foreground text-sm">{d.rejectHint}</p>
            <Input
              placeholder={d.rejectPlaceholder}
              value={rejectNote}
              onChange={(e) => setRejectNote(e.target.value)}
              autoFocus
            />
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() =>
                setRejectDialog({ open: false, expenseId: undefined })
              }
            >
              {d.cancel}
            </Button>
            <Button
              variant="destructive"
              disabled={reviewMutation.isPending}
              onClick={() => {
                if (!rejectDialog.expenseId) return;
                reviewMutation.mutate(
                  {
                    id: rejectDialog.expenseId,
                    decision: 'rejected',
                    reviewNotes: rejectNote || undefined,
                  },
                  {
                    onSuccess: () =>
                      setRejectDialog({ open: false, expenseId: undefined }),
                  }
                );
              }}
            >
              {reviewMutation.isPending ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                d.rejectExpense
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
