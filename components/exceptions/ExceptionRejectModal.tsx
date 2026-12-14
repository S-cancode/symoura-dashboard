"use client";

import { useState } from "react";
import { Button } from "@/components/ui";

interface ExceptionRejectModalProps {
  exceptionId: string;
  invoiceNumber: string;
  onClose: () => void;
  onSuccess: () => void;
}

export function ExceptionRejectModal({
  exceptionId,
  invoiceNumber,
  onClose,
  onSuccess,
}: ExceptionRejectModalProps) {
  const [reason, setReason] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleReject = async () => {
    if (!reason.trim()) {
      setError("Rejection reason is required");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await fetch(`/api/exceptions/${exceptionId}/reject`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          reason: reason.trim(),
          rejectedBy: "Finance Manager", // TODO: Get from auth context
        }),
      });

      const data = await response.json();

      if (!data.success) {
        throw new Error(data.error || "Failed to reject exception");
      }

      onSuccess();
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to reject exception");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-lg max-w-md w-full p-6">
        <h3 className="text-lg font-semibold text-red-600 mb-2">
          Reject Invoice
        </h3>
        <p className="text-sm text-gray-600 mb-4">
          Reject invoice <strong>{invoiceNumber}</strong> and provide a reason.
        </p>

        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-100 rounded-lg">
            <p className="text-sm text-red-700">{error}</p>
          </div>
        )}

        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Rejection Reason <span className="text-red-500">*</span>
          </label>
          <textarea
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            placeholder="e.g., Duplicate invoice - already paid in January"
            className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent resize-none"
            rows={3}
            required
          />
          <p className="text-xs text-gray-500 mt-1">
            This will be recorded in the audit trail
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Button
            onClick={handleReject}
            disabled={loading || !reason.trim()}
            variant="danger"
            fullWidth
          >
            {loading ? "Rejecting..." : "✗ Reject Invoice"}
          </Button>
          <Button
            onClick={onClose}
            variant="ghost"
            disabled={loading}
            fullWidth
          >
            Cancel
          </Button>
        </div>
      </div>
    </div>
  );
}
