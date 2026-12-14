import { NextResponse } from 'next/server';
import { fetchInvoicesFromSheet } from '@/lib/googleSheets';

export async function GET() {
  try {
    const sheetData = await fetchInvoicesFromSheet();

    // Return all rows so we can see the actual data
    return NextResponse.json({
      headers: sheetData[0] ? Object.keys(sheetData[0]) : [],
      totalRows: sheetData.length,
      allRows: sheetData.map(row => ({
        vendor: row['Vendor'],
        amount: row['Amount'],
        reviewStatus: row['Review Status'],
        status: row['Status'],
        flags: row['Flags'],
      })),
    });
  } catch (error) {
    return NextResponse.json({ error: String(error) }, { status: 500 });
  }
}
