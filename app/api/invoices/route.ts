import { NextResponse } from 'next/server';
import { fetchInvoicesFromSheet, mapSheetRowToInvoice } from '@/lib/googleSheets';

export async function GET() {
  try {
    const sheetData = await fetchInvoicesFromSheet();

    // Map Google Sheets rows to Invoice objects
    const invoices = sheetData.map((row, index) =>
      mapSheetRowToInvoice(row, index)
    );

    return NextResponse.json({
      success: true,
      count: invoices.length,
      invoices,
    });
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to fetch invoices',
      },
      { status: 500 }
    );
  }
}
