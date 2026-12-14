import { Card } from "@/components/ui";
import { SupplierStats } from "@/lib/types";
import { formatCurrency } from "@/lib/mock-data";

interface SupplierStatsCardsProps {
  stats: SupplierStats;
}

export function SupplierStatsCards({ stats }: SupplierStatsCardsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {/* Total Suppliers */}
      <Card>
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm text-gray-500">Total Suppliers</p>
            <p className="text-3xl font-semibold text-[#1A3D5C] mt-2">
              {stats.totalSuppliers}
            </p>
          </div>
          <div className="p-2 bg-[#1A3D5C]/10 rounded-lg">
            <svg className="w-6 h-6 text-[#1A3D5C]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
          </div>
        </div>
      </Card>

      {/* Approved Suppliers */}
      <Card>
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm text-gray-500">Approved Suppliers</p>
            <p className="text-3xl font-semibold text-[#1A3D5C] mt-2">
              {stats.approvedSuppliers}
            </p>
          </div>
          <div className="p-2 bg-emerald-50 rounded-lg">
            <svg className="w-6 h-6 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
        </div>
      </Card>

      {/* Total Spend */}
      <Card>
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm text-gray-500">Total Spend (YTD)</p>
            <p className="text-3xl font-semibold text-[#1A3D5C] mt-2">
              {formatCurrency(stats.totalSpend)}
            </p>
          </div>
          <div className="p-2 bg-[#8B6F47]/10 rounded-lg">
            <svg className="w-6 h-6 text-[#8B6F47]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
        </div>
      </Card>

      {/* New Suppliers */}
      <Card>
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm text-gray-500">Pending Approval</p>
            <p className="text-3xl font-semibold text-[#1A3D5C] mt-2">
              {stats.newSuppliers}
            </p>
          </div>
          <div className="p-2 bg-amber-50 rounded-lg">
            <svg className="w-6 h-6 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
        </div>
      </Card>
    </div>
  );
}
