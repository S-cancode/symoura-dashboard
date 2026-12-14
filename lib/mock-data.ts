import {
  Invoice,
  Activity,
  Exception,
  ExceptionType,
  PipelineStage,
  DashboardStats,
  InvoiceStatus,
  ExceptionExtended,
  ExceptionPriority,
  ExceptionStatus,
  ExceptionStats,
  Supplier,
  SupplierStatus,
  SupplierStats,
  Settings,
  TeamMember,
  ReportMetrics,
  ChartData,
  TimeSeriesData,
} from "./types";

// UK Suppliers
const suppliers = [
  { name: "Office Supplies Ltd", email: "accounts@officesupplies.co.uk" },
  { name: "Tech Solutions UK", email: "invoices@techsolutions.co.uk" },
  { name: "Rapid Logistics", email: "billing@rapidlogistics.com" },
  { name: "Creative Design Agency", email: "finance@creativedesign.co.uk" },
  { name: "Green Energy Services", email: "accounts@greenenergy.co.uk" },
  { name: "Premier Catering Co", email: "invoices@premiercatering.co.uk" },
  { name: "CloudHost Systems", email: "billing@cloudhost.io" },
  { name: "SafeSecure Ltd", email: "accounts@safesecure.co.uk" },
  { name: "Print & Copy Centre", email: "invoices@printcopy.co.uk" },
  { name: "Maintenance Pro UK", email: "finance@maintenancepro.co.uk" },
];

function generateInvoiceNumber(): string {
  const prefix = ["INV", "SI", "PI"][Math.floor(Math.random() * 3)];
  const number = Math.floor(Math.random() * 90000) + 10000;
  return `${prefix}-${number}`;
}

function randomDate(daysAgo: number): string {
  const date = new Date();
  date.setDate(date.getDate() - Math.floor(Math.random() * daysAgo));
  return date.toISOString();
}

function formatTimestamp(daysAgo: number, hoursAgo: number = 0): string {
  const date = new Date();
  date.setDate(date.getDate() - daysAgo);
  date.setHours(date.getHours() - hoursAgo);
  return date.toISOString();
}

export const mockInvoices: Invoice[] = [
  {
    id: "inv-001",
    invoiceNumber: "INV-78234",
    supplier: "Office Supplies Ltd",
    supplierEmail: "accounts@officesupplies.co.uk",
    amount: 1250.0,
    currency: "GBP",
    vatAmount: 250.0,
    netAmount: 1000.0,
    dueDate: "2025-02-15",
    receivedDate: formatTimestamp(0, 2),
    status: "awaiting_approval",
    poNumber: "PO-2025-0456",
    description: "Monthly office supplies order",
    lineItems: [
      { description: "A4 Paper (Box of 5)", quantity: 10, unitPrice: 25.0, total: 250.0, vatRate: 20 },
      { description: "Ink Cartridges", quantity: 8, unitPrice: 45.0, total: 360.0, vatRate: 20 },
      { description: "Desk Organizers", quantity: 5, unitPrice: 78.0, total: 390.0, vatRate: 20 },
    ],
    validationResults: [
      { check: "Supplier Verification", passed: true, message: "Supplier found in approved list" },
      { check: "PO Match", passed: true, message: "PO number matches open purchase order" },
      { check: "Amount Threshold", passed: true, message: "Below £5,000 auto-approval limit" },
      { check: "VAT Calculation", passed: true, message: "VAT correctly calculated at 20%" },
    ],
    auditTrail: [
      { timestamp: formatTimestamp(0, 2), action: "Invoice Received", actor: "System", details: "Email parsed from accounts@officesupplies.co.uk" },
      { timestamp: formatTimestamp(0, 1.5), action: "Data Extracted", actor: "System", details: "AI extraction completed with 98% confidence" },
      { timestamp: formatTimestamp(0, 1), action: "Validation Passed", actor: "System", details: "All 4 validation checks passed" },
      { timestamp: formatTimestamp(0, 0.5), action: "Pending Approval", actor: "System", details: "Awaiting manual approval" },
    ],
  },
  {
    id: "inv-002",
    invoiceNumber: "SI-45892",
    supplier: "Tech Solutions UK",
    supplierEmail: "invoices@techsolutions.co.uk",
    amount: 4800.0,
    currency: "GBP",
    vatAmount: 800.0,
    netAmount: 4000.0,
    dueDate: "2025-02-20",
    receivedDate: formatTimestamp(1, 3),
    status: "synced",
    poNumber: "PO-2025-0423",
    description: "IT equipment and software licenses",
    lineItems: [
      { description: "Laptop Dell XPS 15", quantity: 2, unitPrice: 1200.0, total: 2400.0, vatRate: 20 },
      { description: "Microsoft 365 License (Annual)", quantity: 10, unitPrice: 99.0, total: 990.0, vatRate: 20 },
      { description: "Monitor 27\" 4K", quantity: 2, unitPrice: 305.0, total: 610.0, vatRate: 20 },
    ],
    validationResults: [
      { check: "Supplier Verification", passed: true, message: "Supplier found in approved list" },
      { check: "PO Match", passed: true, message: "PO number matches open purchase order" },
      { check: "Amount Threshold", passed: true, message: "Below £5,000 auto-approval limit" },
      { check: "VAT Calculation", passed: true, message: "VAT correctly calculated at 20%" },
    ],
    auditTrail: [
      { timestamp: formatTimestamp(1, 3), action: "Invoice Received", actor: "System" },
      { timestamp: formatTimestamp(1, 2.5), action: "Data Extracted", actor: "System" },
      { timestamp: formatTimestamp(1, 2), action: "Validation Passed", actor: "System" },
      { timestamp: formatTimestamp(1, 1), action: "Approved", actor: "Sarah Chen" },
      { timestamp: formatTimestamp(0, 5), action: "Synced to Xero", actor: "System" },
    ],
  },
  {
    id: "inv-003",
    invoiceNumber: "INV-67123",
    supplier: "Rapid Logistics",
    supplierEmail: "billing@rapidlogistics.com",
    amount: 856.8,
    currency: "GBP",
    vatAmount: 142.8,
    netAmount: 714.0,
    dueDate: "2025-02-10",
    receivedDate: formatTimestamp(0, 4),
    status: "validating",
    description: "Courier and shipping services - January",
    lineItems: [
      { description: "Next Day Delivery (x25)", quantity: 25, unitPrice: 18.0, total: 450.0, vatRate: 20 },
      { description: "International Shipping (x4)", quantity: 4, unitPrice: 66.0, total: 264.0, vatRate: 20 },
    ],
    validationResults: [
      { check: "Supplier Verification", passed: true, message: "Supplier found in approved list" },
      { check: "PO Match", passed: false, message: "No matching PO found - checking contract" },
    ],
    auditTrail: [
      { timestamp: formatTimestamp(0, 4), action: "Invoice Received", actor: "System" },
      { timestamp: formatTimestamp(0, 3.5), action: "Data Extracted", actor: "System" },
      { timestamp: formatTimestamp(0, 3), action: "Validation In Progress", actor: "System" },
    ],
  },
  {
    id: "inv-004",
    invoiceNumber: "PI-89012",
    supplier: "Creative Design Agency",
    supplierEmail: "finance@creativedesign.co.uk",
    amount: 7500.0,
    currency: "GBP",
    vatAmount: 1250.0,
    netAmount: 6250.0,
    dueDate: "2025-02-25",
    receivedDate: formatTimestamp(2, 1),
    status: "exception",
    poNumber: "PO-2025-0398",
    description: "Brand refresh project - Phase 2",
    exceptionType: "amount_threshold",
    exceptionMessage: "Invoice amount £7,500 exceeds auto-approval threshold of £5,000. Requires senior approval.",
    lineItems: [
      { description: "Brand Strategy Workshop", quantity: 1, unitPrice: 2500.0, total: 2500.0, vatRate: 20 },
      { description: "Logo Design & Guidelines", quantity: 1, unitPrice: 3000.0, total: 3000.0, vatRate: 20 },
      { description: "Website Mockups", quantity: 1, unitPrice: 750.0, total: 750.0, vatRate: 20 },
    ],
    validationResults: [
      { check: "Supplier Verification", passed: true, message: "Supplier found in approved list" },
      { check: "PO Match", passed: true, message: "PO number matches open purchase order" },
      { check: "Amount Threshold", passed: false, message: "Amount exceeds £5,000 auto-approval limit" },
      { check: "VAT Calculation", passed: true, message: "VAT correctly calculated at 20%" },
    ],
    auditTrail: [
      { timestamp: formatTimestamp(2, 1), action: "Invoice Received", actor: "System" },
      { timestamp: formatTimestamp(2, 0.5), action: "Data Extracted", actor: "System" },
      { timestamp: formatTimestamp(2), action: "Exception Flagged", actor: "System", details: "Amount threshold exceeded" },
    ],
  },
  {
    id: "inv-005",
    invoiceNumber: "INV-34521",
    supplier: "Green Energy Services",
    supplierEmail: "accounts@greenenergy.co.uk",
    amount: 2340.0,
    currency: "GBP",
    vatAmount: 117.0,
    netAmount: 2223.0,
    dueDate: "2025-02-18",
    receivedDate: formatTimestamp(0, 1),
    status: "received",
    description: "Electricity supply - January 2025",
    lineItems: [
      { description: "Electricity Usage (kWh)", quantity: 4500, unitPrice: 0.494, total: 2223.0, vatRate: 5 },
    ],
    auditTrail: [
      { timestamp: formatTimestamp(0, 1), action: "Invoice Received", actor: "System", details: "Email parsed from accounts@greenenergy.co.uk" },
    ],
  },
  {
    id: "inv-006",
    invoiceNumber: "INV-99876",
    supplier: "Premier Catering Co",
    supplierEmail: "invoices@premiercatering.co.uk",
    amount: 1890.0,
    currency: "GBP",
    vatAmount: 315.0,
    netAmount: 1575.0,
    dueDate: "2025-02-12",
    receivedDate: formatTimestamp(3),
    status: "approved",
    poNumber: "PO-2025-0445",
    description: "Corporate event catering - Q1 kickoff",
    lineItems: [
      { description: "Buffet Lunch (50 people)", quantity: 50, unitPrice: 25.0, total: 1250.0, vatRate: 20 },
      { description: "Refreshments Package", quantity: 1, unitPrice: 325.0, total: 325.0, vatRate: 20 },
    ],
    validationResults: [
      { check: "Supplier Verification", passed: true, message: "Supplier found in approved list" },
      { check: "PO Match", passed: true, message: "PO number matches open purchase order" },
      { check: "Amount Threshold", passed: true, message: "Below £5,000 auto-approval limit" },
      { check: "VAT Calculation", passed: true, message: "VAT correctly calculated at 20%" },
    ],
    auditTrail: [
      { timestamp: formatTimestamp(3), action: "Invoice Received", actor: "System" },
      { timestamp: formatTimestamp(3, -0.5), action: "Data Extracted", actor: "System" },
      { timestamp: formatTimestamp(3, -1), action: "Validation Passed", actor: "System" },
      { timestamp: formatTimestamp(2), action: "Approved", actor: "Mike Thompson" },
    ],
  },
  {
    id: "inv-007",
    invoiceNumber: "SI-11234",
    supplier: "CloudHost Systems",
    supplierEmail: "billing@cloudhost.io",
    amount: 599.0,
    currency: "GBP",
    vatAmount: 99.83,
    netAmount: 499.17,
    dueDate: "2025-02-28",
    receivedDate: formatTimestamp(1),
    status: "synced",
    description: "Cloud hosting - February 2025",
    lineItems: [
      { description: "Pro Hosting Plan", quantity: 1, unitPrice: 299.0, total: 299.0, vatRate: 20 },
      { description: "Additional Storage (500GB)", quantity: 1, unitPrice: 100.0, total: 100.0, vatRate: 20 },
      { description: "SSL Certificate", quantity: 1, unitPrice: 100.17, total: 100.17, vatRate: 20 },
    ],
    validationResults: [
      { check: "Supplier Verification", passed: true, message: "Supplier found in approved list" },
      { check: "Recurring Invoice", passed: true, message: "Matches expected recurring charge" },
      { check: "VAT Calculation", passed: true, message: "VAT correctly calculated at 20%" },
    ],
    auditTrail: [
      { timestamp: formatTimestamp(1), action: "Invoice Received", actor: "System" },
      { timestamp: formatTimestamp(1, -0.5), action: "Data Extracted", actor: "System" },
      { timestamp: formatTimestamp(1, -1), action: "Auto-Approved", actor: "System", details: "Recurring invoice within tolerance" },
      { timestamp: formatTimestamp(0, 2), action: "Synced to Xero", actor: "System" },
    ],
  },
  {
    id: "inv-008",
    invoiceNumber: "INV-55678",
    supplier: "SafeSecure Ltd",
    supplierEmail: "accounts@safesecure.co.uk",
    amount: 3600.0,
    currency: "GBP",
    vatAmount: 600.0,
    netAmount: 3000.0,
    dueDate: "2025-03-01",
    receivedDate: formatTimestamp(0, 6),
    status: "exception",
    description: "Annual security audit and penetration testing",
    exceptionType: "supplier_mismatch",
    exceptionMessage: "Supplier 'SafeSecure Ltd' not found in approved supplier list. Manual verification required.",
    lineItems: [
      { description: "Security Audit", quantity: 1, unitPrice: 2000.0, total: 2000.0, vatRate: 20 },
      { description: "Penetration Testing", quantity: 1, unitPrice: 1000.0, total: 1000.0, vatRate: 20 },
    ],
    validationResults: [
      { check: "Supplier Verification", passed: false, message: "Supplier not found in approved list" },
    ],
    auditTrail: [
      { timestamp: formatTimestamp(0, 6), action: "Invoice Received", actor: "System" },
      { timestamp: formatTimestamp(0, 5.5), action: "Data Extracted", actor: "System" },
      { timestamp: formatTimestamp(0, 5), action: "Exception Flagged", actor: "System", details: "Supplier not in approved list" },
    ],
  },
  {
    id: "inv-009",
    invoiceNumber: "PI-22345",
    supplier: "Print & Copy Centre",
    supplierEmail: "invoices@printcopy.co.uk",
    amount: 445.2,
    currency: "GBP",
    vatAmount: 74.2,
    netAmount: 371.0,
    dueDate: "2025-02-08",
    receivedDate: formatTimestamp(4),
    status: "synced",
    poNumber: "PO-2025-0467",
    description: "Marketing materials printing",
    lineItems: [
      { description: "Business Cards (500)", quantity: 2, unitPrice: 45.0, total: 90.0, vatRate: 20 },
      { description: "Brochures A4 (200)", quantity: 1, unitPrice: 156.0, total: 156.0, vatRate: 20 },
      { description: "Banner Roll-up", quantity: 1, unitPrice: 125.0, total: 125.0, vatRate: 20 },
    ],
    validationResults: [
      { check: "Supplier Verification", passed: true, message: "Supplier found in approved list" },
      { check: "PO Match", passed: true, message: "PO number matches open purchase order" },
      { check: "VAT Calculation", passed: true, message: "VAT correctly calculated at 20%" },
    ],
    auditTrail: [
      { timestamp: formatTimestamp(4), action: "Invoice Received", actor: "System" },
      { timestamp: formatTimestamp(4, -0.5), action: "Data Extracted", actor: "System" },
      { timestamp: formatTimestamp(4, -1), action: "Validation Passed", actor: "System" },
      { timestamp: formatTimestamp(3), action: "Approved", actor: "Sarah Chen" },
      { timestamp: formatTimestamp(2), action: "Synced to Xero", actor: "System" },
    ],
  },
  {
    id: "inv-010",
    invoiceNumber: "INV-88901",
    supplier: "Maintenance Pro UK",
    supplierEmail: "finance@maintenancepro.co.uk",
    amount: 1200.0,
    currency: "GBP",
    vatAmount: 200.0,
    netAmount: 1000.0,
    dueDate: "2025-02-14",
    receivedDate: formatTimestamp(1, 5),
    status: "awaiting_approval",
    description: "HVAC system maintenance - quarterly service",
    lineItems: [
      { description: "Quarterly HVAC Service", quantity: 1, unitPrice: 800.0, total: 800.0, vatRate: 20 },
      { description: "Filter Replacement", quantity: 4, unitPrice: 50.0, total: 200.0, vatRate: 20 },
    ],
    validationResults: [
      { check: "Supplier Verification", passed: true, message: "Supplier found in approved list" },
      { check: "Amount Verification", passed: true, message: "Amount is within normal range for this supplier" },
      { check: "VAT Calculation", passed: true, message: "VAT correctly calculated at 20%" },
    ],
    auditTrail: [
      { timestamp: formatTimestamp(1, 5), action: "Invoice Received", actor: "System" },
      { timestamp: formatTimestamp(1, 4.5), action: "Data Extracted", actor: "System" },
      { timestamp: formatTimestamp(1, 4), action: "Pending Approval", actor: "System", details: "Missing PO - requires manual review" },
    ],
  },
];

// Generate activities from invoices
export const mockActivities: Activity[] = mockInvoices
  .flatMap((invoice) =>
    invoice.auditTrail.map((event, index) => ({
      id: `${invoice.id}-${index}`,
      invoiceId: invoice.id,
      supplier: invoice.supplier,
      amount: invoice.amount,
      currency: invoice.currency,
      status: invoice.status,
      timestamp: event.timestamp,
      action: event.action,
    }))
  )
  .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
  .slice(0, 20);

// Extract exceptions
export const mockExceptions: Exception[] = mockInvoices
  .filter((inv) => inv.status === "exception" || inv.exceptionType)
  .map((inv) => ({
    id: `exc-${inv.id}`,
    invoiceId: inv.id,
    invoiceNumber: inv.invoiceNumber,
    supplier: inv.supplier,
    amount: inv.amount,
    currency: inv.currency,
    type: inv.exceptionType!,
    message: inv.exceptionMessage!,
    flaggedDate: inv.auditTrail[inv.auditTrail.length - 1].timestamp,
  }));

// Pipeline stages
export const mockPipelineStages: PipelineStage[] = [
  {
    id: "received",
    label: "Received",
    count: mockInvoices.filter((i) => i.status === "received").length,
    color: "#1A3D5C",
  },
  {
    id: "validating",
    label: "Validating",
    count: mockInvoices.filter((i) => i.status === "validating").length,
    color: "#3B82F6",
  },
  {
    id: "awaiting_approval",
    label: "Awaiting Approval",
    count: mockInvoices.filter((i) => i.status === "awaiting_approval").length,
    color: "#F59E0B",
  },
  {
    id: "approved",
    label: "Approved",
    count: mockInvoices.filter((i) => i.status === "approved").length,
    color: "#10B981",
  },
  {
    id: "synced",
    label: "Synced",
    count: mockInvoices.filter((i) => i.status === "synced").length,
    color: "#6B7280",
  },
];

// Dashboard stats
export const mockDashboardStats: DashboardStats = {
  invoicesProcessed: 247,
  timeSaved: 62,
  pendingApproval: mockInvoices.filter((i) => i.status === "awaiting_approval").length,
  exceptionRate: 4.2,
  totalValue: mockInvoices.reduce((sum, inv) => sum + inv.amount, 0),
};

// Helper functions
export function getInvoiceById(id: string): Invoice | undefined {
  return mockInvoices.find((inv) => inv.id === id);
}

export function getInvoicesByStatus(status: InvoiceStatus): Invoice[] {
  return mockInvoices.filter((inv) => inv.status === status);
}

export function formatCurrency(amount: number, currency: string = "GBP"): string {
  return new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency,
  }).format(amount);
}

export function formatDate(dateString: string): string {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(dateString));
}

export function formatDateTime(dateString: string): string {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(dateString));
}

export function getRelativeTime(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return "Just now";
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays === 1) return "Yesterday";
  return `${diffDays}d ago`;
}

export function getExceptionTypeLabel(type: ExceptionType): string {
  const labels: Record<ExceptionType, string> = {
    supplier_mismatch: "Supplier Mismatch",
    amount_threshold: "Amount Threshold",
    duplicate_invoice: "Duplicate Invoice",
    invalid_vat: "Invalid VAT",
  };
  return labels[type];
}

export function getStatusLabel(status: InvoiceStatus): string {
  const labels: Record<InvoiceStatus, string> = {
    received: "Received",
    validating: "Validating",
    awaiting_approval: "Awaiting Approval",
    approved: "Approved",
    synced: "Synced",
    exception: "Exception",
  };
  return labels[status];
}

// Extended Exceptions with status and priority
export const mockExceptionsExtended: ExceptionExtended[] = [
  ...mockExceptions.map((exc, index) => ({
    ...exc,
    status: (index === 0 ? "active" : index === 1 ? "in_review" : "active") as ExceptionStatus,
    priority: (exc.type === "amount_threshold" || exc.type === "supplier_mismatch" ? "high" : "low") as ExceptionPriority,
    assignedTo: index === 1 ? "Sarah Chen" : undefined,
    resolutionTime: index === 1 ? 2.5 : undefined,
    notes: index === 1 ? "Awaiting finance director approval" : undefined,
  })),
  {
    id: "exc-011",
    invoiceId: "inv-011",
    invoiceNumber: "INV-44556",
    supplier: "DataSync Solutions",
    amount: 890.0,
    currency: "GBP",
    type: "duplicate_invoice",
    message: "Possible duplicate of INV-44123 from 15 days ago. Same supplier and similar amount.",
    flaggedDate: formatTimestamp(0, 3),
    status: "active",
    priority: "high",
  },
  {
    id: "exc-012",
    invoiceId: "inv-012",
    invoiceNumber: "PI-77890",
    supplier: "Facilities Management Ltd",
    amount: 450.0,
    currency: "GBP",
    type: "invalid_vat",
    message: "VAT calculation mismatch. Expected £75.00 but invoice shows £90.00.",
    flaggedDate: formatTimestamp(1, 2),
    status: "in_review",
    priority: "medium",
    assignedTo: "Mike Thompson",
    resolutionTime: 1.5,
    notes: "Contacted supplier for clarification",
  },
  {
    id: "exc-013",
    invoiceId: "inv-013",
    invoiceNumber: "INV-99012",
    supplier: "Marketing Agency Pro",
    amount: 12500.0,
    currency: "GBP",
    type: "amount_threshold",
    message: "Invoice amount £12,500 significantly exceeds auto-approval threshold. Requires senior approval.",
    flaggedDate: formatTimestamp(0, 8),
    status: "active",
    priority: "high",
    assignedTo: "Sarah Chen",
  },
  {
    id: "exc-014",
    invoiceId: "inv-014",
    invoiceNumber: "SI-33421",
    supplier: "Unknown Vendor Ltd",
    amount: 680.0,
    currency: "GBP",
    type: "supplier_mismatch",
    message: "Supplier not found in approved list and no matching contract on file.",
    flaggedDate: formatTimestamp(2),
    status: "active",
    priority: "high",
  },
];

// Exception Stats
export const mockExceptionStats: ExceptionStats = {
  totalActive: mockExceptionsExtended.filter((e) => e.status === "active").length,
  avgResolutionTime: 2.4,
  highPriority: mockExceptionsExtended.filter((e) => e.priority === "high").length,
  exceptionRate: 4.2,
  trend: -0.8, // 0.8% improvement
};

// Mock Suppliers
export const mockSuppliers: Supplier[] = [
  {
    id: "sup-001",
    name: "Office Supplies Ltd",
    email: "accounts@officesupplies.co.uk",
    phone: "+44 20 7946 0958",
    address: "123 High Street, London, EC1A 1BB",
    vatNumber: "GB123456789",
    companyNumber: "12345678",
    status: "approved",
    paymentTerms: "Net 30",
    category: "Office Supplies",
    notes: "Preferred supplier for stationery",
    addedDate: "2024-01-15",
    lastInvoiceDate: formatTimestamp(0, 2),
    invoiceCount: 24,
    totalSpend: 15680.0,
    totalSpendYTD: 3240.0,
  },
  {
    id: "sup-002",
    name: "Tech Solutions UK",
    email: "invoices@techsolutions.co.uk",
    phone: "+44 161 789 4321",
    address: "45 Tech Park, Manchester, M1 1AE",
    vatNumber: "GB987654321",
    companyNumber: "87654321",
    status: "approved",
    paymentTerms: "Net 30",
    category: "IT Services",
    notes: "Primary IT equipment supplier",
    addedDate: "2024-02-01",
    lastInvoiceDate: formatTimestamp(1, 3),
    invoiceCount: 18,
    totalSpend: 48900.0,
    totalSpendYTD: 12300.0,
  },
  {
    id: "sup-003",
    name: "Rapid Logistics",
    email: "billing@rapidlogistics.com",
    phone: "+44 121 456 7890",
    address: "78 Distribution Way, Birmingham, B2 4QT",
    vatNumber: "GB456789123",
    companyNumber: "45678912",
    status: "approved",
    paymentTerms: "Net 14",
    category: "Logistics & Shipping",
    addedDate: "2024-01-20",
    lastInvoiceDate: formatTimestamp(0, 4),
    invoiceCount: 36,
    totalSpend: 22450.0,
    totalSpendYTD: 5680.0,
  },
  {
    id: "sup-004",
    name: "Creative Design Agency",
    email: "finance@creativedesign.co.uk",
    phone: "+44 117 234 5678",
    address: "12 Creative Quarter, Bristol, BS1 5TH",
    vatNumber: "GB789456123",
    companyNumber: "78945612",
    status: "approved",
    paymentTerms: "Net 45",
    category: "Marketing & Design",
    addedDate: "2023-11-10",
    lastInvoiceDate: formatTimestamp(2, 1),
    invoiceCount: 8,
    totalSpend: 34500.0,
    totalSpendYTD: 7500.0,
  },
  {
    id: "sup-005",
    name: "Green Energy Services",
    email: "accounts@greenenergy.co.uk",
    phone: "+44 131 567 8901",
    address: "56 Energy Park, Edinburgh, EH1 1AB",
    vatNumber: "GB321654987",
    companyNumber: "32165498",
    status: "approved",
    paymentTerms: "Net 30",
    category: "Utilities",
    addedDate: "2023-10-05",
    lastInvoiceDate: formatTimestamp(0, 1),
    invoiceCount: 12,
    totalSpend: 28080.0,
    totalSpendYTD: 2340.0,
  },
  {
    id: "sup-006",
    name: "Premier Catering Co",
    email: "invoices@premiercatering.co.uk",
    phone: "+44 20 8765 4321",
    address: "89 Catering Street, London, SW1A 1AA",
    vatNumber: "GB654987321",
    companyNumber: "65498732",
    status: "approved",
    paymentTerms: "Net 14",
    category: "Catering",
    addedDate: "2024-01-08",
    lastInvoiceDate: formatTimestamp(3),
    invoiceCount: 15,
    totalSpend: 18950.0,
    totalSpendYTD: 3780.0,
  },
  {
    id: "sup-007",
    name: "CloudHost Systems",
    email: "billing@cloudhost.io",
    phone: "+44 20 7123 4567",
    address: "Cloud Tower, 34 Server Lane, London, E1 6AN",
    vatNumber: "GB147258369",
    companyNumber: "14725836",
    status: "approved",
    paymentTerms: "Net 30",
    category: "SaaS & Cloud Services",
    addedDate: "2023-09-15",
    lastInvoiceDate: formatTimestamp(1),
    invoiceCount: 12,
    totalSpend: 7188.0,
    totalSpendYTD: 1797.0,
  },
  {
    id: "sup-008",
    name: "SafeSecure Ltd",
    email: "accounts@safesecure.co.uk",
    phone: "+44 113 876 5432",
    address: "23 Security Road, Leeds, LS1 4AP",
    vatNumber: "GB963852741",
    companyNumber: "96385274",
    status: "pending",
    paymentTerms: "Net 30",
    category: "Security Services",
    addedDate: formatTimestamp(1),
    lastInvoiceDate: formatTimestamp(0, 6),
    invoiceCount: 1,
    totalSpend: 3600.0,
    totalSpendYTD: 3600.0,
  },
  {
    id: "sup-009",
    name: "Print & Copy Centre",
    email: "invoices@printcopy.co.uk",
    phone: "+44 141 234 5678",
    address: "67 Print Lane, Glasgow, G1 1AA",
    vatNumber: "GB741852963",
    companyNumber: "74185296",
    status: "approved",
    paymentTerms: "Net 14",
    category: "Print Services",
    addedDate: "2024-02-12",
    lastInvoiceDate: formatTimestamp(4),
    invoiceCount: 6,
    totalSpend: 2671.2,
    totalSpendYTD: 1335.6,
  },
  {
    id: "sup-010",
    name: "Maintenance Pro UK",
    email: "finance@maintenancepro.co.uk",
    phone: "+44 29 2345 6789",
    address: "45 Repair Street, Cardiff, CF10 1AA",
    vatNumber: "GB258369147",
    companyNumber: "25836914",
    status: "approved",
    paymentTerms: "Net 30",
    category: "Facilities & Maintenance",
    addedDate: "2023-12-20",
    lastInvoiceDate: formatTimestamp(1, 5),
    invoiceCount: 4,
    totalSpend: 4800.0,
    totalSpendYTD: 2400.0,
  },
  {
    id: "sup-011",
    name: "Legal Partners LLP",
    email: "billing@legalpartners.co.uk",
    phone: "+44 20 7890 1234",
    address: "Law House, 12 Justice Street, London, WC2A 2LL",
    vatNumber: "GB369147258",
    companyNumber: "36914725",
    status: "approved",
    paymentTerms: "Net 60",
    category: "Professional Services",
    addedDate: "2023-08-10",
    lastInvoiceDate: formatTimestamp(5),
    invoiceCount: 6,
    totalSpend: 24000.0,
    totalSpendYTD: 6000.0,
  },
  {
    id: "sup-012",
    name: "HR Solutions Group",
    email: "accounts@hrsolutions.co.uk",
    phone: "+44 121 678 9012",
    address: "HR Plaza, 89 Talent Road, Birmingham, B1 1LT",
    vatNumber: "GB852963741",
    companyNumber: "85296374",
    status: "approved",
    paymentTerms: "Net 30",
    category: "HR Services",
    addedDate: "2024-01-25",
    lastInvoiceDate: formatTimestamp(6),
    invoiceCount: 3,
    totalSpend: 8400.0,
    totalSpendYTD: 2800.0,
  },
  {
    id: "sup-013",
    name: "DataSync Solutions",
    email: "billing@datasync.io",
    phone: "+44 161 345 6789",
    address: "Data Center, 56 Integration Way, Manchester, M3 3EE",
    vatNumber: "GB159753486",
    companyNumber: "15975348",
    status: "blocked",
    paymentTerms: "Net 30",
    category: "IT Services",
    notes: "Payment disputes - blocked pending resolution",
    addedDate: "2023-07-15",
    lastInvoiceDate: formatTimestamp(15),
    invoiceCount: 2,
    totalSpend: 1780.0,
    totalSpendYTD: 890.0,
  },
  {
    id: "sup-014",
    name: "Facilities Management Ltd",
    email: "invoices@facilitiesmanagement.co.uk",
    phone: "+44 117 890 1234",
    address: "FM Building, 34 Service Road, Bristol, BS2 8HH",
    vatNumber: "GB357159486",
    companyNumber: "35715948",
    status: "approved",
    paymentTerms: "Net 30",
    category: "Facilities & Maintenance",
    addedDate: "2023-11-20",
    lastInvoiceDate: formatTimestamp(1, 2),
    invoiceCount: 8,
    totalSpend: 3600.0,
    totalSpendYTD: 900.0,
  },
  {
    id: "sup-015",
    name: "Marketing Agency Pro",
    email: "finance@marketingpro.co.uk",
    phone: "+44 20 7234 5678",
    address: "Creative Hub, 78 Campaign Street, London, W1F 8TY",
    vatNumber: "GB486159357",
    companyNumber: "48615935",
    status: "approved",
    paymentTerms: "Net 45",
    category: "Marketing & Design",
    addedDate: "2023-09-05",
    lastInvoiceDate: formatTimestamp(0, 8),
    invoiceCount: 5,
    totalSpend: 37500.0,
    totalSpendYTD: 12500.0,
  },
];

// Supplier Stats
export const mockSupplierStats: SupplierStats = {
  totalSuppliers: mockSuppliers.length,
  approvedSuppliers: mockSuppliers.filter((s) => s.status === "approved").length,
  totalSpend: mockSuppliers.reduce((sum, s) => sum + s.totalSpendYTD, 0),
  newSuppliers: mockSuppliers.filter((s) => s.status === "pending").length,
};

// Team Members
export const mockTeamMembers: TeamMember[] = [
  {
    id: "user-001",
    name: "Sarah Chen",
    email: "sarah.chen@company.co.uk",
    role: "admin",
    lastActive: formatTimestamp(0, 0.5),
  },
  {
    id: "user-002",
    name: "Mike Thompson",
    email: "mike.thompson@company.co.uk",
    role: "manager",
    lastActive: formatTimestamp(0, 2),
  },
  {
    id: "user-003",
    name: "Emma Williams",
    email: "emma.williams@company.co.uk",
    role: "viewer",
    lastActive: formatTimestamp(1),
  },
  {
    id: "user-004",
    name: "James Brown",
    email: "james.brown@company.co.uk",
    role: "manager",
    lastActive: formatTimestamp(2),
  },
];

// Settings
export const mockSettings: Settings = {
  general: {
    companyName: "Acme Corp Ltd",
    vatNumber: "GB999888777",
    address: "123 Business Park, London, EC1A 1BB, United Kingdom",
    currency: "GBP",
    dateFormat: "DD/MM/YYYY",
    timeZone: "Europe/London",
    language: "en-GB",
  },
  automation: {
    autoApproval: {
      enabled: true,
      amountThreshold: 5000,
      requireApprovedSupplier: true,
    },
    supplierMatching: {
      sensitivity: "medium",
      autoCreate: false,
      requireApproval: true,
    },
    duplicateDetection: {
      enabled: true,
      windowDays: 30,
      matchCriteria: ["Invoice number", "Amount", "Supplier"],
    },
  },
  validation: {
    approvalThresholds: [
      { id: "threshold-1", minAmount: 0, maxAmount: 1000, approverRole: "Auto-approve", autoApprove: true },
      { id: "threshold-2", minAmount: 1000, maxAmount: 5000, approverRole: "Manager", autoApprove: false },
      { id: "threshold-3", minAmount: 5000, maxAmount: 999999, approverRole: "Finance Director", autoApprove: false },
    ],
    vatValidation: {
      strict: true,
      acceptedRates: [0, 5, 20],
      tolerancePercent: 2,
    },
  },
  notifications: {
    email: {
      enabled: true,
      onException: true,
      onApprovalRequired: true,
      dailySummary: true,
      weeklyReport: false,
      address: "finance@company.co.uk",
    },
    slack: {
      enabled: false,
      webhookUrl: "",
      channel: "#finance",
      notificationTypes: ["exception", "approval"],
    },
  },
  integrations: {
    accounting: {
      provider: "xero",
      connected: true,
      syncFrequency: "realtime",
      lastSync: formatTimestamp(0, 0.25),
    },
    email: {
      connectedEmail: "invoices@company.co.uk",
      forwardingAddress: "auto-invoice-xyz@symoura.io",
    },
    workflow: {
      status: "active",
      webhookUrl: "https://n8n.symoura.io/webhook/invoice-process",
      apiKey: "sk_live_xxxxxxxxxxxxxxxxxxxx",
    },
  },
  users: mockTeamMembers,
};

// Utility Functions

export function getSupplierByName(name: string): Supplier | undefined {
  return mockSuppliers.find((s) => s.name === name);
}

export function getInvoicesBySupplier(supplierName: string): Invoice[] {
  return mockInvoices.filter((inv) => inv.supplier === supplierName);
}

export function calculateProcessingTime(invoice: Invoice): number {
  // Calculate hours between received and final status
  const received = new Date(invoice.receivedDate);
  const lastEvent = invoice.auditTrail[invoice.auditTrail.length - 1];
  const completed = new Date(lastEvent.timestamp);
  const diffMs = completed.getTime() - received.getTime();
  return diffMs / (1000 * 60 * 60); // Convert to hours
}

export function generateTimeSeriesData(
  days: number = 30,
  field: "count" | "value" | "processingTime" = "count"
): TimeSeriesData[] {
  const data: TimeSeriesData[] = [];
  for (let i = days - 1; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    const dateStr = date.toISOString().split("T")[0];

    let value = 0;
    if (field === "count") {
      value = Math.floor(Math.random() * 15) + 5; // 5-20 invoices per day
    } else if (field === "value") {
      value = Math.floor(Math.random() * 50000) + 10000; // £10k-60k per day
    } else if (field === "processingTime") {
      value = Math.random() * 6 + 2; // 2-8 hours
    }

    data.push({ date: dateStr, value, label: formatDate(dateStr) });
  }
  return data;
}

export function aggregateByDate(invoices: Invoice[], field: "count" | "amount" = "count"): Record<string, number> {
  const aggregated: Record<string, number> = {};

  invoices.forEach((inv) => {
    const date = inv.receivedDate.split("T")[0];
    if (!aggregated[date]) {
      aggregated[date] = 0;
    }
    if (field === "count") {
      aggregated[date] += 1;
    } else {
      aggregated[date] += inv.amount;
    }
  });

  return aggregated;
}

export function calculateExceptionRate(invoices: Invoice[]): number {
  const exceptionCount = invoices.filter((inv) => inv.status === "exception").length;
  return (exceptionCount / invoices.length) * 100;
}

// Generate Report Data
export function generateReportData(dateRange?: { start: string; end: string }): {
  metrics: ReportMetrics;
  chartData: ChartData;
} {
  const end = dateRange?.end ? new Date(dateRange.end) : new Date();
  const start = dateRange?.start ? new Date(dateRange.start) : new Date(end.getTime() - 30 * 24 * 60 * 60 * 1000);

  // Filter invoices by date range
  const rangeInvoices = mockInvoices.filter((inv) => {
    const invDate = new Date(inv.receivedDate);
    return invDate >= start && invDate <= end;
  });

  const metrics: ReportMetrics = {
    dateRange: {
      start: start.toISOString(),
      end: end.toISOString(),
    },
    invoicesProcessed: rangeInvoices.length,
    totalValue: rangeInvoices.reduce((sum, inv) => sum + inv.amount, 0),
    avgProcessingTime: 4.2,
    exceptionRate: calculateExceptionRate(rangeInvoices),
    automationRate: 94.5,
    trends: {
      invoicesProcessed: 12,
      totalValue: 8,
      avgProcessingTime: -5,
      exceptionRate: -0.8,
    },
  };

  const chartData: ChartData = {
    processingTimeTrend: generateTimeSeriesData(30, "processingTime"),
    exceptionRateTrend: generateTimeSeriesData(30, "count").map((d) => ({
      ...d,
      value: Math.random() * 10 + 2, // 2-12% exception rate
    })),
    monthlyVolume: generateTimeSeriesData(30, "count"),
    statusBreakdown: mockPipelineStages.map((stage) => ({
      status: stage.label,
      count: stage.count,
      percentage: (stage.count / mockInvoices.length) * 100,
    })),
    exceptionTypeBreakdown: [
      { type: "Amount Threshold", count: 2 },
      { type: "Supplier Mismatch", count: 2 },
      { type: "Missing PO", count: 1 },
      { type: "Duplicate Invoice", count: 1 },
      { type: "Invalid VAT", count: 1 },
    ],
    topSuppliers: mockSuppliers
      .sort((a, b) => b.totalSpendYTD - a.totalSpendYTD)
      .slice(0, 10)
      .map((s) => ({
        supplier: s.name,
        spend: s.totalSpendYTD,
      })),
    processingTimeByStatus: [
      { status: "Received", avgTime: 0.5 },
      { status: "Validating", avgTime: 1.2 },
      { status: "Awaiting Approval", avgTime: 8.5 },
      { status: "Approved", avgTime: 2.0 },
      { status: "Synced", avgTime: 0.3 },
    ],
  };

  return { metrics, chartData };
}
