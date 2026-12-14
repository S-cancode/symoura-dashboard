import { Card } from "@/components/ui";
import { ReportMetrics } from "@/lib/types";
import { formatCurrency } from "@/lib/mock-data";

interface ReportKPICardsProps {
  metrics: ReportMetrics;
}

export function ReportKPICards({ metrics }: ReportKPICardsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
      {/* Invoices Processed */}
      <Card>
        <div>
          <p className="text-sm text-gray-500">Invoices Processed</p>
          <p className="text-3xl font-semibold text-[#1A3D5C] mt-2">
            {metrics.invoicesProcessed}
          </p>
          {metrics.trends.invoicesProcessed !== 0 && (
            <div className="flex items-center gap-1 mt-2">
              <svg
                className={`w-4 h-4 ${
                  metrics.trends.invoicesProcessed > 0
                    ? "text-emerald-600"
                    : "text-red-600 rotate-180"
                }`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 10l7-7m0 0l7 7m-7-7v18"
                />
              </svg>
              <span
                className={`text-sm ${
                  metrics.trends.invoicesProcessed > 0
                    ? "text-emerald-600"
                    : "text-red-600"
                }`}
              >
                {Math.abs(metrics.trends.invoicesProcessed)}%
              </span>
            </div>
          )}
        </div>
      </Card>

      {/* Total Value */}
      <Card>
        <div>
          <p className="text-sm text-gray-500">Total Value</p>
          <p className="text-2xl font-semibold text-[#1A3D5C] mt-2">
            {formatCurrency(metrics.totalValue)}
          </p>
          {metrics.trends.totalValue !== 0 && (
            <div className="flex items-center gap-1 mt-2">
              <svg
                className={`w-4 h-4 ${
                  metrics.trends.totalValue > 0
                    ? "text-emerald-600"
                    : "text-red-600 rotate-180"
                }`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 10l7-7m0 0l7 7m-7-7v18"
                />
              </svg>
              <span
                className={`text-sm ${
                  metrics.trends.totalValue > 0
                    ? "text-emerald-600"
                    : "text-red-600"
                }`}
              >
                {Math.abs(metrics.trends.totalValue)}%
              </span>
            </div>
          )}
        </div>
      </Card>

      {/* Avg Processing Time */}
      <Card>
        <div>
          <p className="text-sm text-gray-500">Avg Processing Time</p>
          <p className="text-3xl font-semibold text-[#1A3D5C] mt-2">
            {metrics.avgProcessingTime.toFixed(1)}h
          </p>
          {metrics.trends.avgProcessingTime !== 0 && (
            <div className="flex items-center gap-1 mt-2">
              <svg
                className={`w-4 h-4 ${
                  metrics.trends.avgProcessingTime < 0
                    ? "text-emerald-600 rotate-180"
                    : "text-red-600"
                }`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 10l7-7m0 0l7 7m-7-7v18"
                />
              </svg>
              <span
                className={`text-sm ${
                  metrics.trends.avgProcessingTime < 0
                    ? "text-emerald-600"
                    : "text-red-600"
                }`}
              >
                {Math.abs(metrics.trends.avgProcessingTime)}%
              </span>
            </div>
          )}
        </div>
      </Card>

      {/* Exception Rate */}
      <Card>
        <div>
          <p className="text-sm text-gray-500">Exception Rate</p>
          <p className="text-3xl font-semibold text-[#1A3D5C] mt-2">
            {metrics.exceptionRate.toFixed(1)}%
          </p>
          {metrics.trends.exceptionRate !== 0 && (
            <div className="flex items-center gap-1 mt-2">
              <svg
                className={`w-4 h-4 ${
                  metrics.trends.exceptionRate < 0
                    ? "text-emerald-600 rotate-180"
                    : "text-red-600"
                }`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 10l7-7m0 0l7 7m-7-7v18"
                />
              </svg>
              <span
                className={`text-sm ${
                  metrics.trends.exceptionRate < 0
                    ? "text-emerald-600"
                    : "text-red-600"
                }`}
              >
                {Math.abs(metrics.trends.exceptionRate)}%
              </span>
            </div>
          )}
        </div>
      </Card>

      {/* Automation Rate */}
      <Card>
        <div>
          <p className="text-sm text-gray-500">Automation Rate</p>
          <p className="text-3xl font-semibold text-[#1A3D5C] mt-2">
            {metrics.automationRate.toFixed(1)}%
          </p>
          <p className="text-xs text-emerald-600 mt-2">Excellent</p>
        </div>
      </Card>
    </div>
  );
}
