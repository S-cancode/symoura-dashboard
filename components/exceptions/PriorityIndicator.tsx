import { ExceptionPriority } from "@/lib/types";

interface PriorityIndicatorProps {
  priority: ExceptionPriority;
}

export function PriorityIndicator({ priority }: PriorityIndicatorProps) {
  const colors = {
    high: "bg-red-500",
    medium: "bg-amber-500",
    low: "bg-gray-400",
  };

  const labels = {
    high: "High",
    medium: "Medium",
    low: "Low",
  };

  return (
    <div className="flex items-center gap-2">
      <div className={`w-2 h-2 rounded-full ${colors[priority]}`} />
      <span className="text-sm text-gray-600">{labels[priority]}</span>
    </div>
  );
}
