import { Header } from "@/components/layout";
import {
  StatusCard,
  ActivityFeed,
  ProcessingPipeline,
  ExceptionList,
} from "@/components/dashboard";
import {
  mockActivities,
  mockPipelineStages,
  mockExceptions,
  mockDashboardStats,
  formatCurrency,
} from "@/lib/mock-data";
import { fetchInvoicesFromSheet, mapSheetRowToInvoice } from "@/lib/googleSheets";

export default async function DashboardPage() {
  // Fetch real data from Google Sheets
  const sheetData = await fetchInvoicesFromSheet();
  const invoices = sheetData.map((row, index) => mapSheetRowToInvoice(row, index));

  // Calculate real stats from actual invoices
  const realStats = {
    invoicesProcessed: invoices.length,
    timeSaved: Math.floor(invoices.length * 0.25), // Estimate: 15 mins per invoice
    pendingApproval: invoices.filter(i => i.status === 'awaiting_approval').length,
    exceptionRate: ((invoices.filter(i => i.status === 'exception').length / invoices.length) * 100).toFixed(1),
    totalValue: invoices.reduce((sum, inv) => sum + inv.amount, 0),
  };

  // Get real exceptions from invoices
  const realExceptions = invoices
    .filter(inv => inv.exceptionType)
    .map(inv => ({
      id: inv.id,
      invoiceId: inv.id,
      invoiceNumber: inv.invoiceNumber,
      type: inv.exceptionType!,
      message: inv.exceptionMessage || 'Manual Review Required',
      supplier: inv.supplier,
      amount: inv.amount,
      raisedAt: inv.receivedDate,
    }))
    .slice(0, 5); // Show top 5 exceptions

  // Generate real activities from invoices (recent invoice actions)
  const realActivities = invoices
    .slice(0, 8)
    .map(inv => ({
      id: inv.id,
      invoiceId: inv.id,
      supplier: inv.supplier,
      amount: inv.amount,
      currency: inv.currency,
      status: inv.status,
      timestamp: inv.receivedDate,
      action: inv.status === 'exception'
        ? `Exception raised: ${inv.exceptionMessage}`
        : inv.status === 'approved'
        ? `Invoice approved for ${inv.supplier}`
        : `Invoice received from ${inv.supplier}`,
    }));
  return (
    <div>
      <Header
        title="Dashboard"
        subtitle="Overview of your invoice processing"
      />

      <div className="p-8">
        {/* Status Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatusCard
            title="Invoices Processed"
            value={realStats.invoicesProcessed}
            subtitle="From your Google Sheet"
            trend={{ value: 12, isPositive: true }}
            icon={
              <svg className="w-6 h-6 text-[#1A3D5C]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            }
          />

          <StatusCard
            title="Time Saved"
            value={`${realStats.timeSaved}h`}
            subtitle="Estimated from automation"
            trend={{ value: 8, isPositive: true }}
            icon={
              <svg className="w-6 h-6 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            }
            iconBgColor="bg-emerald-50"
          />

          <StatusCard
            title="Pending Approval"
            value={realStats.pendingApproval}
            badge={
              mockDashboardStats.pendingApproval > 0
                ? { text: "Action needed", variant: "warning" }
                : undefined
            }
            icon={
              <svg className="w-6 h-6 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            }
            iconBgColor="bg-amber-50"
          />

          <StatusCard
            title="Exception Rate"
            value={`${realStats.exceptionRate}%`}
            subtitle="Below 5% target"
            trend={{ value: 2, isPositive: false }}
            icon={
              <svg className="w-6 h-6 text-[#8B6F47]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            }
            iconBgColor="bg-[#8B6F47]/10"
          />
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Activity Feed - Takes 2 columns */}
          <div className="lg:col-span-2">
            <ActivityFeed activities={realActivities} maxItems={8} />
          </div>

          {/* Pipeline */}
          <div>
            <ProcessingPipeline stages={mockPipelineStages} />
          </div>
        </div>

        {/* Exceptions Section */}
        <div className="mt-6">
          <ExceptionList exceptions={realExceptions} />
        </div>
      </div>
    </div>
  );
}
