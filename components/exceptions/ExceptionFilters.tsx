"use client";

import { ExceptionType, ExceptionStatus } from "@/lib/types";

interface ExceptionFiltersProps {
  selectedType: ExceptionType | "all";
  selectedStatus: ExceptionStatus | "all";
  onTypeChange: (type: ExceptionType | "all") => void;
  onStatusChange: (status: ExceptionStatus | "all") => void;
}

const exceptionTypes: { label: string; value: ExceptionType | "all" }[] = [
  { label: "All Types", value: "all" },
  { label: "Supplier Mismatch", value: "supplier_mismatch" },
  { label: "Amount Threshold", value: "amount_threshold" },
  { label: "Duplicate Invoice", value: "duplicate_invoice" },
  { label: "Invalid VAT", value: "invalid_vat" },
];

const statusOptions: { label: string; value: ExceptionStatus | "all" }[] = [
  { label: "All Status", value: "all" },
  { label: "Active", value: "active" },
  { label: "In Review", value: "in_review" },
  { label: "Resolved", value: "resolved" },
];

export function ExceptionFilters({
  selectedType,
  selectedStatus,
  onTypeChange,
  onStatusChange,
}: ExceptionFiltersProps) {
  return (
    <div className="flex flex-col gap-4">
      {/* Type Filters */}
      <div>
        <p className="text-xs text-gray-500 uppercase tracking-wider mb-2">
          Exception Type
        </p>
        <div className="flex items-center gap-2 flex-wrap">
          {exceptionTypes.map((type) => (
            <button
              key={type.value}
              onClick={() => onTypeChange(type.value)}
              className={`
                px-4 py-2 text-sm font-medium rounded-lg transition-colors
                ${
                  selectedType === type.value
                    ? "bg-[#1A3D5C] text-white"
                    : "bg-white text-gray-600 hover:bg-gray-50 border border-gray-200"
                }
              `}
            >
              {type.label}
            </button>
          ))}
        </div>
      </div>

      {/* Status Filters */}
      <div>
        <p className="text-xs text-gray-500 uppercase tracking-wider mb-2">Status</p>
        <div className="flex items-center gap-2 flex-wrap">
          {statusOptions.map((status) => (
            <button
              key={status.value}
              onClick={() => onStatusChange(status.value)}
              className={`
                px-4 py-2 text-sm font-medium rounded-lg transition-colors
                ${
                  selectedStatus === status.value
                    ? "bg-[#1A3D5C] text-white"
                    : "bg-white text-gray-600 hover:bg-gray-50 border border-gray-200"
                }
              `}
            >
              {status.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
