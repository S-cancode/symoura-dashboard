import { google } from 'googleapis';
import path from 'path';

const SPREADSHEET_ID = '1IfeFLyv_eioJtxpjUIgLd_EQOzSZXCfWMB6ab_I4cpU';
const SHEET_NAME = 'Invoice Tracker';

// Initialize Google Sheets API
export async function getGoogleSheetsClient() {
  const auth = new google.auth.GoogleAuth({
    keyFile: path.join(process.cwd(), 'google-credentials.json'),
    scopes: ['https://www.googleapis.com/auth/spreadsheets'], // Full read/write access
  });

  const sheets = google.sheets({ version: 'v4', auth });
  return sheets;
}

// Fetch all invoice data from Google Sheets
export async function fetchInvoicesFromSheet() {
  try {
    const sheets = await getGoogleSheetsClient();

    const response = await sheets.spreadsheets.values.get({
      spreadsheetId: SPREADSHEET_ID,
      range: `${SHEET_NAME}!A:Z`, // Get all columns
    });

    const rows = response.data.values;

    if (!rows || rows.length === 0) {
      return [];
    }

    // First row is headers
    const headers = rows[0];
    const dataRows = rows.slice(1);

    // Map each row to an object using headers as keys
    const invoices = dataRows.map((row) => {
      const invoice: Record<string, any> = {};
      headers.forEach((header, index) => {
        invoice[header] = row[index] || '';
      });
      return invoice;
    });

    return invoices;
  } catch (error) {
    console.error('Error fetching from Google Sheets:', error);
    throw error;
  }
}

// Map Google Sheets data to dashboard Invoice type
export function mapSheetRowToInvoice(row: Record<string, any>, index: number) {
  const reviewStatus = row['Review Status'] || '';
  const statusMessage = row['Status'] || '';
  const invoiceNumber = row['Invoice Number'] || '';

  // Debug logging for first few rows
  if (index < 3) {
    console.log(`Row ${index}:`, {
      invoiceNumber,
      reviewStatus,
      vendor: row['Vendor'],
      amount: row['Amount']
    });
  }

  // Determine exception type from Review Status and Status
  let exceptionType: string | undefined;
  let exceptionMessage: string | undefined;

  // Determine exception type from Status message (works for both RED and resolved GREEN invoices)
  if (statusMessage.includes('High Value') || statusMessage.includes('high value') || statusMessage.includes('threshold')) {
    exceptionType = 'amount_threshold';
    exceptionMessage = statusMessage;
  } else if (statusMessage.includes('New Supplier') || statusMessage.includes('Unknown') || statusMessage.includes('supplier')) {
    exceptionType = 'supplier_mismatch';
    exceptionMessage = statusMessage;
  } else if (statusMessage.includes('Duplicate') || statusMessage.includes('duplicate')) {
    exceptionType = 'duplicate_invoice';
    exceptionMessage = statusMessage;
  } else if (statusMessage.includes('VAT') || statusMessage.includes('Tax') || statusMessage.includes('vat')) {
    exceptionType = 'invalid_vat';
    exceptionMessage = statusMessage;
  } else if (reviewStatus === 'RED' || (reviewStatus === 'GREEN' && statusMessage.includes('Approved'))) {
    // For RED status OR GREEN with "Approved" (resolved exception)
    exceptionType = 'supplier_mismatch'; // Default exception type
    exceptionMessage = statusMessage || 'Manual Review Required';
  }

  // Debug logging for exceptions
  if ((reviewStatus === 'RED' || statusMessage.includes('Approved')) && index < 5) {
    console.log(`Exception detected: Row ${index}, Status="${statusMessage}", Type=${exceptionType}, ReviewStatus=${reviewStatus}`);
  }

  // Parse date to ISO format if needed
  const parseDate = (dateStr: string) => {
    if (!dateStr) return new Date().toISOString();
    // If already in ISO format, return as is
    if (dateStr.includes('T')) return dateStr;
    // Otherwise try to parse UK format
    try {
      return new Date(dateStr).toISOString();
    } catch {
      return new Date().toISOString();
    }
  };

  // Map to Invoice type
  return {
    id: `inv-${index + 1}`,
    invoiceNumber,
    supplier: row['Vendor'] || '',
    supplierEmail: '', // Not in sheet
    amount: parseFloat(row['Amount']?.toString().replace(/[£,]/g, '') || '0'),
    currency: 'GBP', // Normalize to GBP
    vatAmount: 0, // Would need VAT column in sheet
    netAmount: parseFloat(row['Amount']?.toString().replace(/[£,]/g, '') || '0'),
    dueDate: parseDate(row['Due Date']),
    receivedDate: parseDate(row['Date Processed']),
    status: mapReviewStatusToInvoiceStatus(reviewStatus, statusMessage),
    poNumber: undefined, // Not in sheet
    description: row['Category'] || 'Invoice',
    lineItems: [], // Would need line items in sheet
    validationResults: [],
    auditTrail: [
      {
        timestamp: parseDate(row['Date Processed']),
        action: 'Invoice Processed',
        actor: 'System',
        details: statusMessage,
      },
    ],
    exceptionType,
    exceptionMessage,
  };
}

// Map Review Status to Invoice Status
function mapReviewStatusToInvoiceStatus(reviewStatus: string, statusMessage: string) {
  // Handle traffic light status explicitly
  if (reviewStatus === 'GREEN') {
    return 'approved';
  } else if (reviewStatus === 'AMBER') {
    return 'awaiting_approval';
  } else if (reviewStatus === 'RED') {
    return 'exception';
  }

  // For rows without traffic light status (showing "1"), use Status column
  if (statusMessage?.includes('Review')) {
    return 'awaiting_approval';
  } else {
    return 'validating';
  }
}

// Find row number by invoice number
export async function findRowByInvoiceNumber(invoiceNumber: string): Promise<number | null> {
  try {
    const sheets = await getGoogleSheetsClient();

    // Get all data to find the right column
    const response = await sheets.spreadsheets.values.get({
      spreadsheetId: SPREADSHEET_ID,
      range: `${SHEET_NAME}!A:Z`,
    });

    const rows = response.data.values;
    if (!rows || rows.length === 0) {
      console.error('No rows found in Google Sheets');
      return null;
    }

    // First row contains headers
    const headers = rows[0];
    const invoiceNumberColIndex = headers.findIndex(h => h === 'Invoice Number');

    if (invoiceNumberColIndex === -1) {
      console.error('Invoice Number column not found in headers:', headers);
      return null;
    }

    console.log(`Searching for invoice: "${invoiceNumber}"`);
    console.log(`Invoice Number column index: ${invoiceNumberColIndex}`);
    console.log(`Total rows in sheet: ${rows.length}`);

    // Find the row (skip header row 0)
    for (let i = 1; i < rows.length; i++) {
      const sheetInvoiceNumber = rows[i][invoiceNumberColIndex]?.toString().trim();
      const searchInvoiceNumber = invoiceNumber.trim();

      if (sheetInvoiceNumber === searchInvoiceNumber) {
        console.log(`✓ Found invoice "${invoiceNumber}" at row ${i + 1}`);
        return i + 1; // Sheet rows are 1-indexed (header is row 1, data starts at row 2)
      }
    }

    console.error(`❌ Invoice "${invoiceNumber}" not found in column "${headers[invoiceNumberColIndex]}"`);
    console.error(`First 5 invoice numbers in sheet:`, rows.slice(1, 6).map(r => r[invoiceNumberColIndex]));
    return null;
  } catch (error) {
    console.error('Error finding row:', error);
    return null;
  }
}

// Update review status (e.g., RED → GREEN to resolve exception)
export async function updateInvoiceStatus(
  invoiceNumber: string,
  newStatus: 'GREEN' | 'AMBER' | 'RED',
  statusMessage?: string,
  resolvedBy?: string,
  notes?: string
) {
  try {
    const rowNumber = await findRowByInvoiceNumber(invoiceNumber);
    if (!rowNumber) {
      throw new Error(`Invoice ${invoiceNumber} not found`);
    }

    const sheets = await getGoogleSheetsClient();

    // Get headers to find column indices
    const headersResponse = await sheets.spreadsheets.values.get({
      spreadsheetId: SPREADSHEET_ID,
      range: `${SHEET_NAME}!1:1`,
    });

    const headers = headersResponse.data.values?.[0] || [];
    const reviewStatusCol = headers.indexOf('Review Status');
    const statusCol = headers.indexOf('Status');

    console.log('Headers:', headers);
    console.log('Review Status column index:', reviewStatusCol);
    console.log('Status column index:', statusCol);

    // Convert column index to letter (0=A, 1=B, 2=C, etc.)
    const getColumnLetter = (index: number) => {
      let letter = '';
      let temp = index;
      while (temp >= 0) {
        letter = String.fromCharCode((temp % 26) + 65) + letter;
        temp = Math.floor(temp / 26) - 1;
      }
      return letter;
    };

    // Update Review Status column
    if (reviewStatusCol !== -1) {
      const colLetter = getColumnLetter(reviewStatusCol);
      console.log(`Updating ${colLetter}${rowNumber} to ${newStatus}`);

      await sheets.spreadsheets.values.update({
        spreadsheetId: SPREADSHEET_ID,
        range: `${SHEET_NAME}!${colLetter}${rowNumber}`,
        valueInputOption: 'RAW',
        requestBody: {
          values: [[newStatus]],
        },
      });
    }

    // Update Status message column with timestamp, preserving original exception reason
    if (statusCol !== -1) {
      const colLetter = getColumnLetter(statusCol);

      // Get current status to preserve exception type
      const currentRow = await sheets.spreadsheets.values.get({
        spreadsheetId: SPREADSHEET_ID,
        range: `${SHEET_NAME}!${rowNumber}:${rowNumber}`,
      });
      const currentData = currentRow.data.values?.[0] || [];
      const currentStatus = currentData[statusCol] || '';

      const timestamp = new Date().toLocaleString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });

      let message = statusMessage;
      if (!message && newStatus === 'GREEN') {
        // Preserve the original exception reason, append approval
        if (currentStatus && !currentStatus.includes('Approved')) {
          message = `${currentStatus} - Approved ${timestamp}`;
        } else {
          message = `Approved - ${timestamp}`;
        }
      } else if (!message) {
        message = 'Exception';
      }

      console.log(`Updating ${colLetter}${rowNumber} from "${currentStatus}" to "${message}"`);

      await sheets.spreadsheets.values.update({
        spreadsheetId: SPREADSHEET_ID,
        range: `${SHEET_NAME}!${colLetter}${rowNumber}`,
        valueInputOption: 'RAW',
        requestBody: {
          values: [[message]],
        },
      });
    }

    console.log(`✓ Successfully updated invoice ${invoiceNumber} to ${newStatus}`);
    return { success: true, rowNumber };
  } catch (error) {
    console.error('Error updating invoice status:', error);
    throw error;
  }
}

// Add or update notes for an invoice
export async function addInvoiceNotes(invoiceNumber: string, notes: string, author: string) {
  try {
    const rowNumber = await findRowByInvoiceNumber(invoiceNumber);
    if (!rowNumber) {
      throw new Error(`Invoice ${invoiceNumber} not found`);
    }

    const sheets = await getGoogleSheetsClient();
    const timestamp = new Date().toLocaleString('en-GB');
    const noteEntry = `[${timestamp} - ${author}] ${notes}`;

    // Update notes column (column M)
    await sheets.spreadsheets.values.update({
      spreadsheetId: SPREADSHEET_ID,
      range: `${SHEET_NAME}!M${rowNumber}`,
      valueInputOption: 'RAW',
      requestBody: {
        values: [[noteEntry]],
      },
    });

    return { success: true };
  } catch (error) {
    console.error('Error adding notes:', error);
    throw error;
  }
}
