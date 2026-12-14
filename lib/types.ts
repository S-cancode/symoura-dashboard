export type InvoiceStatus =
  | "received"
  | "validating"
  | "awaiting_approval"
  | "approved"
  | "synced"
  | "exception";

export type ExceptionType =
  | "supplier_mismatch"
  | "amount_threshold"
  | "duplicate_invoice"
  | "invalid_vat";

export interface Invoice {
  id: string;
  invoiceNumber: string;
  supplier: string;
  supplierEmail: string;
  amount: number;
  currency: string;
  vatAmount: number;
  netAmount: number;
  dueDate: string;
  receivedDate: string;
  status: InvoiceStatus;
  poNumber?: string;
  description: string;
  lineItems: LineItem[];
  validationResults?: ValidationResult[];
  auditTrail: AuditEvent[];
  exceptionType?: ExceptionType;
  exceptionMessage?: string;
}

export interface LineItem {
  description: string;
  quantity: number;
  unitPrice: number;
  total: number;
  vatRate: number;
}

export interface ValidationResult {
  check: string;
  passed: boolean;
  message: string;
}

export interface AuditEvent {
  timestamp: string;
  action: string;
  actor: string;
  details?: string;
}

export interface Activity {
  id: string;
  invoiceId: string;
  supplier: string;
  amount: number;
  currency: string;
  status: InvoiceStatus;
  timestamp: string;
  action: string;
}

export interface Exception {
  id: string;
  invoiceId: string;
  invoiceNumber: string;
  supplier: string;
  amount: number;
  currency: string;
  type: ExceptionType;
  message: string;
  flaggedDate: string;
}

export interface PipelineStage {
  id: InvoiceStatus;
  label: string;
  count: number;
  color: string;
}

export interface DashboardStats {
  invoicesProcessed: number;
  timeSaved: number;
  pendingApproval: number;
  exceptionRate: number;
  totalValue: number;
}

// Exceptions Page Types
export type ExceptionStatus = "active" | "in_review" | "resolved";
export type ExceptionPriority = "high" | "medium" | "low";

export interface ExceptionExtended extends Exception {
  status: ExceptionStatus;
  priority: ExceptionPriority;
  assignedTo?: string;
  resolutionTime?: number; // in hours
  notes?: string;
}

export interface ExceptionStats {
  totalActive: number;
  avgResolutionTime: number;
  highPriority: number;
  exceptionRate: number;
  trend: number;
}

// Suppliers Page Types
export type SupplierStatus = "approved" | "pending" | "blocked";

export interface Supplier {
  id: string;
  name: string;
  email: string;
  phone?: string;
  address?: string;
  vatNumber?: string;
  companyNumber?: string;
  status: SupplierStatus;
  paymentTerms: string; // e.g., "Net 30"
  category?: string; // e.g., "Office Supplies", "IT Services"
  notes?: string;
  addedDate: string;
  lastInvoiceDate?: string;
  invoiceCount: number;
  totalSpend: number;
  totalSpendYTD: number;
}

export interface SupplierStats {
  totalSuppliers: number;
  approvedSuppliers: number;
  totalSpend: number;
  newSuppliers: number;
}

// Reports Page Types
export interface ReportMetrics {
  dateRange: {
    start: string;
    end: string;
  };
  invoicesProcessed: number;
  totalValue: number;
  avgProcessingTime: number; // in hours
  exceptionRate: number;
  automationRate: number;
  trends: {
    invoicesProcessed: number;
    totalValue: number;
    avgProcessingTime: number;
    exceptionRate: number;
  };
}

export interface TimeSeriesData {
  date: string;
  value: number;
  label?: string;
}

export interface ChartData {
  processingTimeTrend: TimeSeriesData[];
  exceptionRateTrend: TimeSeriesData[];
  monthlyVolume: TimeSeriesData[];
  statusBreakdown: { status: string; count: number; percentage: number }[];
  exceptionTypeBreakdown: { type: string; count: number }[];
  topSuppliers: { supplier: string; spend: number }[];
  processingTimeByStatus: { status: string; avgTime: number }[];
}

// Settings Page Types
export interface ApprovalThreshold {
  id: string;
  minAmount: number;
  maxAmount: number;
  approverRole: string;
  autoApprove: boolean;
}

export interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: "admin" | "manager" | "viewer";
  lastActive: string;
}

export interface Settings {
  general: {
    companyName: string;
    vatNumber: string;
    address: string;
    currency: string;
    dateFormat: string;
    timeZone: string;
    language: string;
  };
  automation: {
    autoApproval: {
      enabled: boolean;
      amountThreshold: number;
      requireApprovedSupplier: boolean;
    };
    supplierMatching: {
      sensitivity: "low" | "medium" | "high";
      autoCreate: boolean;
      requireApproval: boolean;
    };
    duplicateDetection: {
      enabled: boolean;
      windowDays: number;
      matchCriteria: string[];
    };
  };
  validation: {
    approvalThresholds: ApprovalThreshold[];
    vatValidation: {
      strict: boolean;
      acceptedRates: number[];
      tolerancePercent: number;
    };
  };
  notifications: {
    email: {
      enabled: boolean;
      onException: boolean;
      onApprovalRequired: boolean;
      dailySummary: boolean;
      weeklyReport: boolean;
      address: string;
    };
    slack: {
      enabled: boolean;
      webhookUrl?: string;
      channel?: string;
      notificationTypes: string[];
    };
  };
  integrations: {
    accounting: {
      provider: "xero" | "quickbooks" | "sage";
      connected: boolean;
      syncFrequency: "realtime" | "hourly" | "daily";
      lastSync?: string;
    };
    email: {
      connectedEmail: string;
      forwardingAddress: string;
    };
    workflow: {
      status: "active" | "inactive";
      webhookUrl: string;
      apiKey: string;
    };
  };
  users: TeamMember[];
}
