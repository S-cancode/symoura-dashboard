import { InvoiceStatus } from "@/lib/types";
import { getStatusLabel } from "@/lib/mock-data";

interface StatusPillProps {
  status: InvoiceStatus;
  size?: "sm" | "md";
}

const statusColors: Record<InvoiceStatus, { bg: string; text: string; dot: string }> = {
  received: {
    bg: "bg-[#1A3D5C]/10",
    text: "text-[#1A3D5C]",
    dot: "bg-[#1A3D5C]",
  },
  validating: {
    bg: "bg-blue-50",
    text: "text-blue-700",
    dot: "bg-blue-500",
  },
  awaiting_approval: {
    bg: "bg-amber-50",
    text: "text-amber-700",
    dot: "bg-amber-500",
  },
  approved: {
    bg: "bg-emerald-50",
    text: "text-emerald-700",
    dot: "bg-emerald-500",
  },
  synced: {
    bg: "bg-gray-100",
    text: "text-gray-600",
    dot: "bg-gray-400",
  },
  exception: {
    bg: "bg-red-50",
    text: "text-red-700",
    dot: "bg-red-500",
  },
};

const sizeClasses = {
  sm: "px-2 py-0.5 text-xs",
  md: "px-2.5 py-1 text-sm",
};

export function StatusPill({ status, size = "sm" }: StatusPillProps) {
  const colors = statusColors[status];

  return (
    <span
      className={`
        inline-flex items-center gap-1.5 font-medium rounded-full
        ${colors.bg} ${colors.text} ${sizeClasses[size]}
      `}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${colors.dot}`} />
      {getStatusLabel(status)}
    </span>
  );
}
