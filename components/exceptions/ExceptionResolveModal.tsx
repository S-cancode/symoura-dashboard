"use client";

import { useState } from "react";
import { Button } from "@/components/ui";

interface ExceptionResolveModalProps {
  exceptionId: string;
  invoiceNumber: string;
  onClose: () => void;
  onSuccess: () => void;
}

export function ExceptionResolveModal({
  exceptionId,
  invoiceNumber,
  onClose,
  onSuccess,
}: ExceptionResolveModalProps) {
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleResolve = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(`/api/exceptions/${exceptionId}/resolve`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          notes: notes || "Exception resolved",
          resolvedBy: "Finance Manager", // TODO: Get from auth context
        }),
      });

      const data = await response.json();

      if (!data.success) {
        throw new Error(data.error || "Failed to resolve exception");
      }

      // Wait a moment for Google Sheets to update
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Call success callback to refresh data
      onSuccess();

      // Close modal
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to resolve exception");
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-lg max-w-md w-full p-6">
        <h3 className="text-lg font-semibold text-[#1A3D5C] mb-2">
          Resolve Exception
        </h3>
        <p className="text-sm text-gray-600 mb-4">
          Approve invoice <strong>{invoiceNumber}</strong> and mark exception as resolved.
        </p>

        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-100 rounded-lg">
            <p className="text-sm text-red-700">{error}</p>
          </div>
        )}

        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Resolution Notes (Optional)
          </label>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="e.g., Verified with supplier - emergency repair approved by director"
            className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1A3D5C] focus:border-transparent resize-none"
            rows={3}
          />
          <p className="text-xs text-gray-500 mt-1">
            Add context for audit trail and compliance
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Button
            onClick={handleResolve}
            disabled={loading}
            fullWidth
          >
            {loading ? "Resolving..." : "✓ Resolve & Approve"}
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
