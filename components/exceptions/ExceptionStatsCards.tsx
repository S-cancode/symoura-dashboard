import { Card } from "@/components/ui";
import { ExceptionStats } from "@/lib/types";

interface ExceptionStatsCardsProps {
  stats: ExceptionStats;
}

export function ExceptionStatsCards({ stats }: ExceptionStatsCardsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {/* Total Active */}
      <Card>
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm text-gray-500">Total Active Exceptions</p>
            <p className="text-3xl font-semibold text-[#1A3D5C] mt-2">
              {stats.totalActive}
            </p>
          </div>
          <div className="p-2 bg-red-50 rounded-lg">
            <svg className="w-6 h-6 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
        </div>
      </Card>

      {/* Avg Resolution Time */}
      <Card>
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm text-gray-500">Avg Resolution Time</p>
            <p className="text-3xl font-semibold text-[#1A3D5C] mt-2">
              {stats.avgResolutionTime}h
            </p>
          </div>
          <div className="p-2 bg-blue-50 rounded-lg">
            <svg className="w-6 h-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
        </div>
      </Card>

      {/* High Priority */}
      <Card>
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm text-gray-500">High Priority</p>
            <p className="text-3xl font-semibold text-[#1A3D5C] mt-2">
              {stats.highPriority}
            </p>
          </div>
          <div className="p-2 bg-amber-50 rounded-lg">
            <svg className="w-6 h-6 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
        </div>
      </Card>

      {/* Exception Rate */}
      <Card>
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm text-gray-500">Exception Rate</p>
            <p className="text-3xl font-semibold text-[#1A3D5C] mt-2">
              {stats.exceptionRate}%
            </p>
            {stats.trend !== 0 && (
              <div className="flex items-center gap-1 mt-2">
                <svg
                  className={`w-4 h-4 ${stats.trend < 0 ? "text-emerald-600 rotate-180" : "text-red-600"}`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                </svg>
                <span className={`text-sm ${stats.trend < 0 ? "text-emerald-600" : "text-red-600"}`}>
                  {Math.abs(stats.trend)}%
                </span>
              </div>
            )}
          </div>
          <div className="p-2 bg-[#8B6F47]/10 rounded-lg">
            <svg className="w-6 h-6 text-[#8B6F47]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
          </div>
        </div>
      </Card>
    </div>
  );
}
