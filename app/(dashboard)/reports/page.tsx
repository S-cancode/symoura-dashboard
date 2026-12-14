"use client";

import { useState, useEffect } from "react";
import { Header } from "@/components/layout";
import { Card } from "@/components/ui";
import {
  ReportKPICards,
  SimpleLineChart,
  SimpleBarChart,
  SimpleDonutChart,
} from "@/components/reports";
import { formatCurrency } from "@/lib/mock-data";

export default function ReportsPage() {
  const [dateRange, setDateRange] = useState<"7" | "30" | "90">("30");
  const [reportData, setReportData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // Fetch real report data from Google Sheets
  useEffect(() => {
    async function fetchReportData() {
      setLoading(true);
      try {
        const response = await fetch(`/api/reports?days=${dateRange}`);
        const data = await response.json();
        if (data.success) {
          setReportData(data);
        }
      } catch (error) {
        console.error('Failed to fetch report data:', error);
      } finally {
        setLoading(false);
      }
    }
    fetchReportData();
  }, [dateRange]);

  const metrics = {
    dateRange: reportData?.dateRange ? {
      start: reportData.dateRange.startDate,
      end: new Date().toISOString(),
    } : {
      start: new Date().toISOString(),
      end: new Date().toISOString(),
    },
    invoicesProcessed: reportData?.kpis?.invoicesProcessed || 0,
    totalValue: reportData?.kpis?.totalValue || 0,
    avgProcessingTime: reportData?.kpis?.avgProcessingTime || 0,
    exceptionRate: reportData?.kpis?.exceptionRate || 0,
    automationRate: reportData?.kpis?.automationRate || 0,
    trends: {
      invoicesProcessed: 0,
      totalValue: 0,
      avgProcessingTime: 0,
      exceptionRate: 0,
    },
  };

  // Transform status breakdown object to array for donut chart
  const statusBreakdownArray = reportData?.statusBreakdown
    ? Object.entries(reportData.statusBreakdown).map(([status, count]) => ({
        status: status.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
        count: count as number,
        percentage: 0, // Will be calculated by the chart component
      }))
    : [];

  const chartData = {
    statusBreakdown: statusBreakdownArray,
    exceptionTypes: reportData?.exceptionTypes || {},
    topSuppliers: reportData?.topSuppliers || [],
    monthlyData: reportData?.monthlyData || [],
    exceptionTrend: reportData?.exceptionTrend || [],
  };

  return (
    <div>
      <Header
        title="Reports & Analytics"
        subtitle="Insights on your invoice processing"
      />

      <div className="p-8">
        {/* Date Range Selector */}
        <div className="flex items-center gap-2 mb-6">
          <button
            onClick={() => setDateRange("7")}
            className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
              dateRange === "7"
                ? "bg-[#1A3D5C] text-white"
                : "bg-white text-gray-600 hover:bg-gray-50 border border-gray-200"
            }`}
          >
            Last 7 days
          </button>
          <button
            onClick={() => setDateRange("30")}
            className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
              dateRange === "30"
                ? "bg-[#1A3D5C] text-white"
                : "bg-white text-gray-600 hover:bg-gray-50 border border-gray-200"
            }`}
          >
            Last 30 days
          </button>
          <button
            onClick={() => setDateRange("90")}
            className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
              dateRange === "90"
                ? "bg-[#1A3D5C] text-white"
                : "bg-white text-gray-600 hover:bg-gray-50 border border-gray-200"
            }`}
          >
            Last 90 days
          </button>
        </div>

        {/* Loading State */}
        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-[#1A3D5C] border-r-transparent"></div>
            <p className="text-gray-500 mt-4">Generating report from Google Sheet...</p>
          </div>
        ) : (
          <>
            {/* KPI Cards */}
            <ReportKPICards metrics={metrics} />

            {/* Charts Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8">
              {/* Exception Rate Trend - Takes 2 columns */}
              <Card className="lg:col-span-2">
                <SimpleLineChart
                  data={(chartData.exceptionTrend || []).slice(-14).map((d: any) => ({
                    date: new Date(d.date).toLocaleDateString("en-GB", { day: "2-digit", month: "short" }),
                    value: Math.round(d.rate * 10) / 10,
                  }))}
                  title="Exception Rate Trend (Last 14 Days)"
                  color="#EF4444"
                />
              </Card>

              {/* Invoice Status Breakdown */}
              <Card>
                <SimpleDonutChart
                  data={chartData.statusBreakdown}
                  title="Invoice Status Breakdown"
                />
              </Card>
            </div>

            {/* Second Row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
              {/* Monthly Volume */}
              <Card>
                <SimpleBarChart
                  data={(chartData.monthlyData || []).map((d: any) => ({
                    label: d.month,
                    value: d.count,
                  }))}
                  title="Monthly Invoice Volume"
                  color="#1A3D5C"
                />
              </Card>

              {/* Exception Type Breakdown */}
              <Card>
                <SimpleBarChart
                  data={Object.entries(chartData.exceptionTypes || {}).map(([type, count]) => ({
                    label: type.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
                    value: count as number,
                  }))}
                  title="Exceptions by Type"
                  color="#F59E0B"
                  horizontal
                />
              </Card>
            </div>

            {/* Third Row - Full Width */}
            <div className="mt-6">
              <Card>
                <SimpleBarChart
                  data={(chartData.topSuppliers || []).map((d: any) => ({
                    label: d.name.length > 20 ? d.name.substring(0, 20) + "..." : d.name,
                    value: d.amount,
                  }))}
                  title={`Top Suppliers by Spend (${formatCurrency((chartData.topSuppliers || []).reduce((sum: number, s: any) => sum + s.amount, 0))} total)`}
                  color="#8B6F47"
                  horizontal
                />
              </Card>
            </div>
          </>
        )}

      </div>
    </div>
  );
}
