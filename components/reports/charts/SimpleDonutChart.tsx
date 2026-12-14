interface SimpleDonutChartProps {
  data: { status: string; count: number; percentage: number }[];
  title: string;
}

const statusColors: Record<string, string> = {
  Received: "#1A3D5C",
  Validating: "#3B82F6",
  "Awaiting Approval": "#F59E0B",
  Approved: "#10B981",
  Synced: "#6B7280",
  Exception: "#EF4444",
};

export function SimpleDonutChart({ data, title }: SimpleDonutChartProps) {
  const total = data.reduce((sum, item) => sum + item.count, 0);

  return (
    <div>
      <h3 className="text-sm font-medium text-gray-900 mb-4">{title}</h3>
      <div className="flex items-center gap-6">
        {/* Donut visualization */}
        <div className="relative w-32 h-32">
          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
            {data.reduce((acc, item, index) => {
              const percentage = (item.count / total) * 100;
              const circumference = 2 * Math.PI * 35;
              const strokeDasharray = `${(percentage / 100) * circumference} ${circumference}`;
              const strokeDashoffset = -acc.offset;

              acc.offset += (percentage / 100) * circumference;

              acc.elements.push(
                <circle
                  key={index}
                  cx="50"
                  cy="50"
                  r="35"
                  fill="none"
                  stroke={statusColors[item.status] || "#9CA3AF"}
                  strokeWidth="20"
                  strokeDasharray={strokeDasharray}
                  strokeDashoffset={strokeDashoffset}
                />
              );

              return acc;
            }, { offset: 0, elements: [] as React.ReactNode[] }).elements}
            <circle cx="50" cy="50" r="25" fill="white" />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <p className="text-2xl font-semibold text-[#1A3D5C]">{total}</p>
              <p className="text-xs text-gray-500">Total</p>
            </div>
          </div>
        </div>

        {/* Legend */}
        <div className="flex-1 space-y-2">
          {data.map((item, index) => (
            <div key={index} className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div
                  className="w-3 h-3 rounded-sm"
                  style={{ backgroundColor: statusColors[item.status] || "#9CA3AF" }}
                />
                <span className="text-sm text-gray-700">{item.status}</span>
              </div>
              <div className="text-right">
                <span className="text-sm font-medium text-gray-900">{item.count}</span>
                <span className="text-xs text-gray-500 ml-1">
                  ({item.percentage.toFixed(0)}%)
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
