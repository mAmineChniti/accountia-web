'use client';

import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { FileText, Download, AlertCircle, Calculator } from 'lucide-react';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

import { type Locale } from '@/i18n-config';
import { type Dictionary } from '@/get-dictionary';
import { ReportsService } from '@/lib/requests';
import type { VatReportResponse } from '@/types/services';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

type Period = 'monthly' | 'quarterly' | 'yearly' | 'custom';

export function VatReport({
  businessId,
  dictionary,
  lang,
}: {
  businessId: string;
  dictionary: Dictionary;
  lang: Locale;
}) {
  const t = dictionary.pages.vatReport;
  const currentDate = new Date();
  const [period, setPeriod] = useState<Period>('monthly');
  const [year, setYear] = useState(String(currentDate.getFullYear()));
  const [month, setMonth] = useState(String(currentDate.getMonth() + 1));
  const [quarter, setQuarter] = useState('1');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [enabled, setEnabled] = useState(false);

  const { data, isLoading, error } = useQuery({
    queryKey: [
      'vat-report',
      businessId,
      period,
      year,
      month,
      quarter,
      startDate,
      endDate,
    ],
    queryFn: () =>
      ReportsService.getVatReport({
        businessId,
        period,
        year,
        month,
        quarter,
        startDate,
        endDate,
      }),
    enabled,
    staleTime: 5 * 60 * 1000,
  });

  const report = data as VatReportResponse | undefined;

  const handleGenerate = () => setEnabled(true);

  const exportPDF = () => {
    if (!report) return;
    const doc = new jsPDF();
    doc.setFontSize(22);
    doc.setTextColor(138, 34, 34);
    doc.text('Accountia', 14, 20);
    doc.setFontSize(14);
    doc.setTextColor(50);
    doc.text(t.pdfReportTitle, 14, 30);
    doc.setFontSize(10);
    doc.setTextColor(100);
    doc.text(
      `${t.period}: ${new Date(report.startDate).toLocaleDateString(lang)} — ${new Date(report.endDate).toLocaleDateString(lang)}`,
      14,
      40
    );
    doc.text(`${t.pdfGenerated}: ${new Date().toLocaleString(lang)}`, 14, 47);
    doc.setDrawColor(230, 230, 230);
    doc.line(14, 52, 196, 52);

    autoTable(doc, {
      head: [
        [
          t.columnInvoice,
          t.columnDate,
          t.columnClient,
          t.columnNet,
          t.columnVat,
          t.columnGross,
          t.columnStatus,
        ],
      ],
      body: report.invoices.map((inv) => [
        inv.invoiceNumber,
        new Date(inv.issuedDate).toLocaleDateString(lang),
        inv.recipientName,
        `${inv.totalNet.toLocaleString(lang, { minimumFractionDigits: 2 })} TND`,
        `${inv.totalVat.toLocaleString(lang, { minimumFractionDigits: 2 })} TND`,
        `${inv.totalGross.toLocaleString(lang, { minimumFractionDigits: 2 })} TND`,
        inv.status,
      ]),
      startY: 60,
      headStyles: { fillColor: [138, 34, 34], textColor: 255 },
    });

    const finalY =
      (doc as unknown as { lastAutoTable: { finalY: number } }).lastAutoTable
        ?.finalY ?? 200;
    doc.setFontSize(11);
    doc.setTextColor(50);
    doc.text(t.pdfSummary, 14, finalY + 15);
    doc.setFontSize(10);
    doc.text(
      `${t.taxableRevenue}: ${report.totalTaxableRevenue.toLocaleString(lang, { minimumFractionDigits: 2 })} TND`,
      14,
      finalY + 25
    );
    doc.text(
      `${t.outputVatCollected}: ${report.totalOutputVat.toLocaleString(lang, { minimumFractionDigits: 2 })} TND`,
      14,
      finalY + 32
    );
    doc.setFontSize(12);
    doc.setTextColor(138, 34, 34);
    doc.text(
      `${t.netVatPayable}: ${report.netVatPayable.toLocaleString(lang, { minimumFractionDigits: 2 })} TND`,
      14,
      finalY + 42
    );

    doc.save(`vat-report-${period}-${year}.pdf`);
  };

  const exportCSV = () => {
    if (!report) return;
    const headers = [
      t.columnInvoice,
      t.columnDate,
      t.columnClient,
      t.columnNet,
      t.columnVat,
      t.columnGross,
      t.columnStatus,
    ];
    const rows = report.invoices.map((inv) => [
      inv.invoiceNumber,
      new Date(inv.issuedDate).toLocaleDateString(lang),
      `"${inv.recipientName}"`,
      inv.totalNet.toFixed(2),
      inv.totalVat.toFixed(2),
      inv.totalGross.toFixed(2),
      inv.status,
    ]);
    const csv = [headers, ...rows].map((r) => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `vat-report-${period}-${year}.csv`;
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const periodLabels: Record<Period, string> = {
    monthly: t.monthly,
    quarterly: t.quarterly,
    yearly: t.yearly,
    custom: t.customRange,
  };

  return (
    <div className="w-full space-y-6 px-4 py-10 sm:px-6 lg:px-8">
      <div className="space-y-1">
        <h1 className="text-3xl font-bold tracking-tight">{t.title}</h1>
        <p className="text-muted-foreground">{t.description}</p>
      </div>

      {/* Filters */}
      <Card className="dark:bg-card/90 border-0 bg-white/90 shadow-sm">
        <CardHeader>
          <CardTitle className="text-base">{t.reportParameters}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap items-end gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="vat-period">{t.period}</Label>
              <Select
                value={period}
                onValueChange={(v) => {
                  setPeriod(v as Period);
                  setEnabled(false);
                }}
              >
                <SelectTrigger id="vat-period" className="w-40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {(Object.keys(periodLabels) as Period[]).map((value) => (
                    <SelectItem key={value} value={value}>
                      {periodLabels[value]}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            {period !== 'custom' && (
              <div className="space-y-1.5">
                <Label htmlFor="vat-year">{t.year}</Label>
                <Input
                  id="vat-year"
                  value={year}
                  onChange={(e) => {
                    setYear(e.target.value);
                    setEnabled(false);
                  }}
                  className="w-24"
                />
              </div>
            )}
            {period === 'monthly' && (
              <div className="space-y-1.5">
                <Label htmlFor="vat-month">{t.month}</Label>
                <Select
                  value={month}
                  onValueChange={(v) => {
                    setMonth(v);
                    setEnabled(false);
                  }}
                >
                  <SelectTrigger id="vat-month" className="w-36">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {Array.from({ length: 12 }, (_, i) => i + 1).map((m) => (
                      <SelectItem key={m} value={String(m)}>
                        {new Intl.DateTimeFormat(lang, {
                          month: 'long',
                        }).format(new Date(2024, m - 1, 1))}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}
            {period === 'quarterly' && (
              <div className="space-y-1.5">
                <Label htmlFor="vat-quarter">{t.quarter}</Label>
                <Select
                  value={quarter}
                  onValueChange={(v) => {
                    setQuarter(v);
                    setEnabled(false);
                  }}
                >
                  <SelectTrigger id="vat-quarter" className="w-28">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {[1, 2, 3, 4].map((q) => (
                      <SelectItem key={q} value={String(q)}>
                        {t.quarterShort.replace('{quarter}', String(q))}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}
            {period === 'custom' && (
              <>
                <div className="space-y-1.5">
                  <Label htmlFor="vat-start-date">{t.startDate}</Label>
                  <Input
                    id="vat-start-date"
                    type="date"
                    value={startDate}
                    onChange={(e) => {
                      setStartDate(e.target.value);
                      setEnabled(false);
                    }}
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="vat-end-date">{t.endDate}</Label>
                  <Input
                    id="vat-end-date"
                    type="date"
                    value={endDate}
                    onChange={(e) => {
                      setEndDate(e.target.value);
                      setEnabled(false);
                    }}
                  />
                </div>
              </>
            )}
            <Button onClick={handleGenerate} className="gap-2">
              <Calculator className="h-4 w-4" /> {t.generateReport}
            </Button>
          </div>
        </CardContent>
      </Card>

      {isLoading && <Skeleton className="h-64 w-full rounded-xl" />}

      {error && (
        <div className="bg-destructive/10 text-destructive flex items-center gap-3 rounded-lg p-4">
          <AlertCircle className="h-5 w-5" />
          <span>{t.failedToGenerate}</span>
        </div>
      )}

      {report && (
        <>
          {/* Summary Cards */}
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {[
              {
                label: t.taxableRevenue,
                value: report.totalTaxableRevenue,
                color: 'text-blue-600 dark:text-blue-400',
              },
              {
                label: t.outputVatCollected,
                value: report.totalOutputVat,
                color: 'text-green-600 dark:text-green-400',
              },
              {
                label: t.inputVatPaid,
                value: report.totalInputVat,
                color: 'text-orange-600 dark:text-orange-400',
              },
              {
                label: t.netVatPayable,
                value: report.netVatPayable,
                color: 'text-primary font-bold',
              },
            ].map((item) => (
              <Card
                key={item.label}
                className="dark:bg-card/90 border-0 bg-white/90 shadow-sm"
              >
                <CardContent className="p-4">
                  <p className="text-muted-foreground text-sm">{item.label}</p>
                  <p className={`mt-1 text-xl font-bold ${item.color}`}>
                    {item.value.toLocaleString(lang, {
                      minimumFractionDigits: 2,
                    })}{' '}
                    TND
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Export Buttons */}
          <div className="flex justify-end gap-2">
            <Button variant="outline" className="gap-2" onClick={exportCSV}>
              <Download className="h-4 w-4" /> {t.exportCsv}
            </Button>
            <Button variant="outline" className="gap-2" onClick={exportPDF}>
              <FileText className="h-4 w-4" /> {t.exportPdf}
            </Button>
          </div>

          {/* Invoice Table */}
          <Card className="dark:bg-card/90 border-0 bg-white/90 shadow-sm">
            <CardHeader>
              <CardTitle>
                {t.vatBreakdownCount.replace(
                  '{count}',
                  String(report.invoices.length)
                )}
              </CardTitle>
            </CardHeader>
            <CardContent>
              {report.invoices.length === 0 ? (
                <div className="py-12 text-center">
                  <FileText className="text-muted-foreground mx-auto h-10 w-10 opacity-50" />
                  <p className="text-muted-foreground mt-2">{t.noInvoices}</p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b text-start">
                        <th className="pb-2 text-start font-semibold">
                          {t.columnInvoice}
                        </th>
                        <th className="pb-2 text-start font-semibold">
                          {t.columnDate}
                        </th>
                        <th className="pb-2 text-start font-semibold">
                          {t.columnClient}
                        </th>
                        <th className="pb-2 text-end font-semibold">
                          {t.columnNet}
                        </th>
                        <th className="pb-2 text-end font-semibold">
                          {t.columnVat}
                        </th>
                        <th className="pb-2 text-end font-semibold">
                          {t.columnGross}
                        </th>
                        <th className="pb-2 text-start font-semibold">
                          {t.columnStatus}
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {report.invoices.map((inv) => (
                        <tr
                          key={inv.invoiceId}
                          className="hover:bg-muted/50 border-b"
                        >
                          <td className="py-2 font-mono text-xs">
                            {inv.invoiceNumber}
                          </td>
                          <td className="py-2">
                            {new Date(inv.issuedDate).toLocaleDateString(lang)}
                          </td>
                          <td className="py-2">{inv.recipientName}</td>
                          <td className="py-2 text-end">
                            {inv.totalNet.toLocaleString(lang, {
                              minimumFractionDigits: 2,
                            })}{' '}
                            TND
                          </td>
                          <td className="py-2 text-end text-orange-600">
                            {inv.totalVat.toLocaleString(lang, {
                              minimumFractionDigits: 2,
                            })}{' '}
                            TND
                          </td>
                          <td className="py-2 text-end font-medium">
                            {inv.totalGross.toLocaleString(lang, {
                              minimumFractionDigits: 2,
                            })}{' '}
                            TND
                          </td>
                          <td className="py-2">
                            <span className="rounded-full bg-green-100 px-2 py-0.5 text-xs text-green-700 capitalize dark:bg-green-900/30 dark:text-green-400">
                              {inv.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                    <tfoot>
                      <tr className="border-t-2 font-bold">
                        <td colSpan={3} className="pt-2">
                          {t.total}
                        </td>
                        <td className="pt-2 text-end">
                          {report.totalTaxableRevenue.toLocaleString(lang, {
                            minimumFractionDigits: 2,
                          })}{' '}
                          TND
                        </td>
                        <td className="pt-2 text-end text-orange-600">
                          {report.totalOutputVat.toLocaleString(lang, {
                            minimumFractionDigits: 2,
                          })}{' '}
                          TND
                        </td>
                        <td className="pt-2 text-end">
                          {(
                            report.totalTaxableRevenue + report.totalOutputVat
                          ).toLocaleString(lang, {
                            minimumFractionDigits: 2,
                          })}{' '}
                          TND
                        </td>
                        <td />
                      </tr>
                    </tfoot>
                  </table>
                </div>
              )}
            </CardContent>
          </Card>
        </>
      )}
    </div>
  );
}
