interface SimpleBarChartProps {
  data: { label: string; value: number }[];
  title: string;
  color?: string;
  horizontal?: boolean;
}

export function SimpleBarChart({
  data,
  title,
  color = "#1A3D5C",
  horizontal = false,
}: SimpleBarChartProps) {
  const maxValue = Math.max(...data.map((d) => d.value));

  if (horizontal) {
    return (
      <div>
        <h3 className="text-sm font-medium text-gray-900 mb-4">{title}</h3>
        <div className="space-y-3">
          {data.map((item, index) => (
            <div key={index}>
              <div className="flex items-center justify-between text-xs text-gray-600 mb-1">
                <span>{item.label}</span>
                <span className="font-medium">{item.value.toLocaleString()}</span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-2">
                <div
                  className="h-2 rounded-full transition-all"
                  style={{
                    width: `${(item.value / maxValue) * 100}%`,
                    backgroundColor: color,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div>
      <h3 className="text-sm font-medium text-gray-900 mb-4">{title}</h3>
      <div className="flex items-end justify-between gap-2 h-48">
        {data.map((item, index) => (
          <div key={index} className="flex-1 flex flex-col items-center">
            <div className="w-full flex items-end justify-center h-40">
              <div
                className="w-full rounded-t transition-all hover:opacity-80"
                style={{
                  height: `${(item.value / maxValue) * 100}%`,
                  backgroundColor: color,
                  minHeight: "4px",
                }}
                title={`${item.label}: ${item.value}`}
              />
            </div>
            <p className="text-xs text-gray-600 mt-2 text-center truncate w-full">
              {item.label}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
