import { NextResponse } from 'next/server';
import { fetchInvoicesFromSheet, mapSheetRowToInvoice } from '@/lib/googleSheets';
import { Supplier } from '@/lib/types';

export async function GET() {
  try {
    const sheetData = await fetchInvoicesFromSheet();
    const invoices = sheetData.map((row, index) => mapSheetRowToInvoice(row, index));

    // Aggregate supplier data from invoices
    const supplierMap = new Map<string, {
      invoices: typeof invoices;
      totalSpend: number;
      lastInvoiceDate: string;
    }>();

    invoices.forEach(invoice => {
      if (!invoice.supplier) return;

      const existing = supplierMap.get(invoice.supplier);
      if (existing) {
        existing.invoices.push(invoice);
        existing.totalSpend += invoice.amount;
        if (new Date(invoice.receivedDate) > new Date(existing.lastInvoiceDate)) {
          existing.lastInvoiceDate = invoice.receivedDate;
        }
      } else {
        supplierMap.set(invoice.supplier, {
          invoices: [invoice],
          totalSpend: invoice.amount,
          lastInvoiceDate: invoice.receivedDate,
        });
      }
    });

    // Convert to Supplier objects
    const suppliers: Supplier[] = Array.from(supplierMap.entries()).map(([name, data], index) => {
      // Determine status based on invoice history
      const hasRecentInvoice = new Date(data.lastInvoiceDate) > new Date(Date.now() - 90 * 24 * 60 * 60 * 1000);
      const hasExceptions = data.invoices.some(inv => inv.status === 'exception');

      return {
        id: `sup-${index + 1}`,
        name,
        email: `finance@${name.toLowerCase().replace(/[^a-z0-9]/g, '')}.co.uk`,
        phone: undefined,
        address: undefined,
        vatNumber: undefined,
        companyNumber: undefined,
        status: hasExceptions ? 'pending' : hasRecentInvoice ? 'approved' : 'approved',
        paymentTerms: '30 days',
        category: data.invoices[0]?.description || 'General',
        notes: undefined,
        addedDate: data.invoices[0]?.receivedDate || new Date().toISOString(),
        lastInvoiceDate: data.lastInvoiceDate,
        invoiceCount: data.invoices.length,
        totalSpend: data.totalSpend,
        totalSpendYTD: data.totalSpend,
      };
    });

    // Sort by total spend descending
    suppliers.sort((a, b) => b.totalSpend - a.totalSpend);

    return NextResponse.json({
      success: true,
      count: suppliers.length,
      suppliers,
    });
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to fetch suppliers',
      },
      { status: 500 }
    );
  }
}
