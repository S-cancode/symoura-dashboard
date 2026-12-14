"use client";

import { useState } from "react";
import Link from "next/link";
import { Button, Badge } from "@/components/ui";
import { ExceptionExtended } from "@/lib/types";
import { formatCurrency, formatDateTime, getExceptionTypeLabel } from "@/lib/mock-data";
import { PriorityIndicator } from "./PriorityIndicator";
import { EmptyState } from "@/components/shared";
import { ExceptionResolveModal } from "./ExceptionResolveModal";
import { ExceptionRejectModal } from "./ExceptionRejectModal";

interface ExceptionTableProps {
  exceptions: ExceptionExtended[];
  onExceptionResolved?: () => void;
}

export function ExceptionTable({ exceptions, onExceptionResolved }: ExceptionTableProps) {
  const [resolveModal, setResolveModal] = useState<{ id: string; invoiceNumber: string } | null>(null);
  const [rejectModal, setRejectModal] = useState<{ id: string; invoiceNumber: string } | null>(null);

  const handleSuccess = () => {
    // Refresh the exceptions list
    if (onExceptionResolved) {
      onExceptionResolved();
    }
  };

  if (exceptions.length === 0) {
    return (
      <EmptyState
        icon={
          <svg className="w-12 h-12 text-emerald-500 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        }
        title="No active exceptions - great work!"
        description="All invoices are processing smoothly"
      />
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-gray-100">
            <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-6 py-4">
              Priority
            </th>
            <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-6 py-4">
              Invoice
            </th>
            <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-6 py-4">
              Supplier
            </th>
            <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-6 py-4">
              Exception Type
            </th>
            <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-6 py-4">
              Amount
            </th>
            <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-6 py-4">
              Flagged
            </th>
            <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-6 py-4">
              Status
            </th>
            <th className="text-right text-xs font-medium text-gray-500 uppercase tracking-wider px-6 py-4">
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {exceptions.map((exception) => (
            <tr
              key={exception.id}
              className="hover:bg-gray-50 transition-colors"
            >
              <td className="px-6 py-4">
                <PriorityIndicator priority={exception.priority} />
              </td>
              <td className="px-6 py-4">
                <p className="text-sm font-medium text-gray-900">
                  {exception.invoiceNumber}
                </p>
                <p className="text-xs text-gray-500 mt-0.5">{exception.message}</p>
              </td>
              <td className="px-6 py-4">
                <p className="text-sm text-gray-900">{exception.supplier}</p>
                {exception.assignedTo && (
                  <p className="text-xs text-gray-500 mt-0.5">
                    Assigned: {exception.assignedTo}
                  </p>
                )}
              </td>
              <td className="px-6 py-4">
                <Badge variant="error" size="sm">
                  {getExceptionTypeLabel(exception.type)}
                </Badge>
              </td>
              <td className="px-6 py-4">
                <p className="text-sm font-medium text-gray-900">
                  {formatCurrency(exception.amount)}
                </p>
              </td>
              <td className="px-6 py-4">
                <p className="text-sm text-gray-900">
                  {formatDateTime(exception.flaggedDate)}
                </p>
              </td>
              <td className="px-6 py-4">
                <span
                  className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    exception.status === "active"
                      ? "bg-red-100 text-red-800"
                      : exception.status === "in_review"
                      ? "bg-amber-100 text-amber-800"
                      : "bg-emerald-100 text-emerald-800"
                  }`}
                >
                  {exception.status === "active"
                    ? "Active"
                    : exception.status === "in_review"
                    ? "In Review"
                    : "Resolved"}
                </span>
              </td>
              <td className="px-6 py-4">
                <div className="flex items-center justify-end gap-2">
                  <button
                    onClick={() => setResolveModal({ id: exception.id, invoiceNumber: exception.invoiceNumber })}
                    className="px-3 py-1.5 text-xs font-medium text-emerald-700 bg-emerald-50 hover:bg-emerald-100 rounded-lg transition-colors"
                  >
                    ✓ Resolve
                  </button>
                  <button
                    onClick={() => setRejectModal({ id: exception.id, invoiceNumber: exception.invoiceNumber })}
                    className="px-3 py-1.5 text-xs font-medium text-red-700 bg-red-50 hover:bg-red-100 rounded-lg transition-colors"
                  >
                    ✗ Reject
                  </button>
                  <Link href={`/invoices/${exception.invoiceId}`}>
                    <Button variant="ghost" size="sm">
                      View
                    </Button>
                  </Link>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Resolve Modal */}
      {resolveModal && (
        <ExceptionResolveModal
          exceptionId={resolveModal.id}
          invoiceNumber={resolveModal.invoiceNumber}
          onClose={() => setResolveModal(null)}
          onSuccess={handleSuccess}
        />
      )}

      {/* Reject Modal */}
      {rejectModal && (
        <ExceptionRejectModal
          exceptionId={rejectModal.id}
          invoiceNumber={rejectModal.invoiceNumber}
          onClose={() => setRejectModal(null)}
          onSuccess={handleSuccess}
        />
      )}
    </div>
  );
}
