import { NextResponse } from 'next/server';
import { updateInvoiceStatus, fetchInvoicesFromSheet, mapSheetRowToInvoice } from '@/lib/googleSheets';

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { reason, rejectedBy } = body;

    if (!reason) {
      return NextResponse.json(
        { success: false, error: 'Rejection reason is required' },
        { status: 400 }
      );
    }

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

    // Update the status in Google Sheets (keep as RED or set to a REJECTED status)
    await updateInvoiceStatus(
      invoice.invoiceNumber,
      'RED',
      `Rejected: ${reason}`,
      rejectedBy || 'System',
      `REJECTED - ${reason}`
    );

    return NextResponse.json({
      success: true,
      message: 'Exception rejected successfully',
      invoiceNumber: invoice.invoiceNumber,
    });
  } catch (error) {
    console.error('Error rejecting exception:', error);
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to reject exception',
      },
      { status: 500 }
    );
  }
}
