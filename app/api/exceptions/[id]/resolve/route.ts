import { NextResponse } from 'next/server';
import { updateInvoiceStatus, fetchInvoicesFromSheet, mapSheetRowToInvoice } from '@/lib/googleSheets';

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { notes, resolvedBy } = body;

    // First, fetch all invoices to find the one matching this ID
    const sheetData = await fetchInvoicesFromSheet();
    const invoices = sheetData.map((row, index) => mapSheetRowToInvoice(row, index));

    const invoice = invoices.find(inv => inv.id === id);

    if (!invoice) {
      return NextResponse.json(
        { success: false, error: 'Invoice not found' },
        { status: 404 }
      );
    }

    // Validate invoice number before updating
    if (!invoice.invoiceNumber || invoice.invoiceNumber.trim() === '' || invoice.invoiceNumber === 'GREEN' || invoice.invoiceNumber === 'AMBER' || invoice.invoiceNumber === 'RED') {
      console.error('Invalid invoice number:', invoice.invoiceNumber, 'for invoice ID:', id);
      return NextResponse.json(
        { success: false, error: `Invalid invoice number: ${invoice.invoiceNumber}` },
        { status: 400 }
      );
    }

    console.log(`Resolving exception for invoice ${invoice.invoiceNumber} (ID: ${id})`);

    // Update the status in Google Sheets
    await updateInvoiceStatus(
      invoice.invoiceNumber,
      'GREEN', // Resolve means approve
      undefined, // Let the function generate the timestamp
      resolvedBy || 'System',
      notes
    );

    return NextResponse.json({
      success: true,
      message: 'Exception resolved successfully',
      invoiceNumber: invoice.invoiceNumber,
    });
  } catch (error) {
    console.error('Error resolving exception:', error);
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to resolve exception',
      },
      { status: 500 }
    );
  }
}
