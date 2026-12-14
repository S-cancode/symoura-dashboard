import { NextResponse } from 'next/server';
import { fetchInvoicesFromSheet, mapSheetRowToInvoice } from '@/lib/googleSheets';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const days = parseInt(searchParams.get('days') || '30');

    const sheetData = await fetchInvoicesFromSheet();
    const invoices = sheetData.map((row, index) => mapSheetRowToInvoice(row, index));

    // Filter by date range
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);
    const filteredInvoices = invoices.filter(inv =>
      new Date(inv.receivedDate) >= startDate
    );

    // Calculate KPI metrics
    const kpis = {
      invoicesProcessed: filteredInvoices.length,
      totalValue: filteredInvoices.reduce((sum, inv) => sum + inv.amount, 0),
      avgProcessingTime: 0, // Would need historical data
      exceptionRate: (filteredInvoices.filter(i => i.status === 'exception').length / filteredInvoices.length) * 100,
      automationRate: (filteredInvoices.filter(i => i.status !== 'exception').length / filteredInvoices.length) * 100,
    };

    // Status breakdown
    const statusBreakdown = {
      approved: filteredInvoices.filter(i => i.status === 'approved').length,
      awaiting_approval: filteredInvoices.filter(i => i.status === 'awaiting_approval').length,
      exception: filteredInvoices.filter(i => i.status === 'exception').length,
      validating: filteredInvoices.filter(i => i.status === 'validating').length,
    };

    // Exception type breakdown
    const exceptionTypes = {
      amount_threshold: filteredInvoices.filter(i => i.exceptionType === 'amount_threshold').length,
      supplier_mismatch: filteredInvoices.filter(i => i.exceptionType === 'supplier_mismatch').length,
      duplicate_invoice: filteredInvoices.filter(i => i.exceptionType === 'duplicate_invoice').length,
      invalid_vat: filteredInvoices.filter(i => i.exceptionType === 'invalid_vat').length,
    };

    // Top suppliers by spend
    const supplierSpend = new Map<string, number>();
    filteredInvoices.forEach(inv => {
      const current = supplierSpend.get(inv.supplier) || 0;
      supplierSpend.set(inv.supplier, current + inv.amount);
    });
    const topSuppliers = Array.from(supplierSpend.entries())
      .map(([name, amount]) => ({ name, amount }))
      .sort((a, b) => b.amount - a.amount)
      .slice(0, 10);

    // Monthly volume (group by month)
    const monthlyVolume = new Map<string, number>();
    filteredInvoices.forEach(inv => {
      const month = new Date(inv.receivedDate).toLocaleDateString('en-GB', { month: 'short', year: 'numeric' });
      monthlyVolume.set(month, (monthlyVolume.get(month) || 0) + 1);
    });
    const monthlyData = Array.from(monthlyVolume.entries()).map(([month, count]) => ({ month, count }));

    // Time series for exception rate (daily)
    const dailyExceptions = new Map<string, { total: number; exceptions: number }>();
    filteredInvoices.forEach(inv => {
      const date = new Date(inv.receivedDate).toISOString().split('T')[0];
      const existing = dailyExceptions.get(date) || { total: 0, exceptions: 0 };
      existing.total++;
      if (inv.status === 'exception') existing.exceptions++;
      dailyExceptions.set(date, existing);
    });
    const exceptionTrend = Array.from(dailyExceptions.entries())
      .map(([date, data]) => ({
        date,
        rate: data.total > 0 ? (data.exceptions / data.total) * 100 : 0,
      }))
      .sort((a, b) => a.date.localeCompare(b.date));

    return NextResponse.json({
      success: true,
      dateRange: { days, startDate: startDate.toISOString() },
      kpis,
      statusBreakdown,
      exceptionTypes,
      topSuppliers,
      monthlyData,
      exceptionTrend,
      rawInvoices: filteredInvoices,
    });
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to generate report',
      },
      { status: 500 }
    );
  }
}
