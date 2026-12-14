import { SupplierStatus } from "@/lib/types";

interface StatusIndicatorProps {
  status: SupplierStatus;
}

export function StatusIndicator({ status }: StatusIndicatorProps) {
  const colors = {
    approved: "bg-emerald-500",
    pending: "bg-amber-500",
    blocked: "bg-red-500",
  };

  const labels = {
    approved: "Approved",
    pending: "Pending",
    blocked: "Blocked",
  };

  return (
    <div className="flex items-center gap-2">
      <div className={`w-2 h-2 rounded-full ${colors[status]}`} />
      <span className="text-sm text-gray-600">{labels[status]}</span>
    </div>
  );
}
