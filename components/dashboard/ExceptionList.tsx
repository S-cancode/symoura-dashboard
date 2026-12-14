"use client";

import Link from "next/link";
import { Card, CardHeader, Button, Badge } from "@/components/ui";
import { Exception } from "@/lib/types";
import { formatCurrency, getExceptionTypeLabel, getRelativeTime } from "@/lib/mock-data";

interface ExceptionListProps {
  exceptions: Exception[];
}

const exceptionTypeVariants: Record<string, "error" | "warning" | "info"> = {
  supplier_mismatch: "error",
  amount_threshold: "warning",
  missing_po: "warning",
  duplicate_invoice: "error",
  invalid_vat: "error",
};

export function ExceptionList({ exceptions }: ExceptionListProps) {
  if (exceptions.length === 0) {
    return (
      <Card>
        <CardHeader title="Exceptions" subtitle="Items requiring attention" />
        <div className="text-center py-8">
          <div className="w-12 h-12 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-3">
            <svg className="w-6 h-6 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <p className="text-sm text-gray-500">No exceptions to review</p>
        </div>
      </Card>
    );
  }

  return (
    <Card padding="none">
      <div className="p-6 pb-4">
        <CardHeader
          title="Exceptions"
          subtitle={`${exceptions.length} items requiring attention`}
          action={
            <Badge variant="error" size="md">
              {exceptions.length} pending
            </Badge>
          }
        />
      </div>
      <div className="px-6 pb-6">
        <div className="space-y-3">
          {exceptions.map((exception) => (
            <div
              key={exception.id}
              className="p-4 bg-gray-50 rounded-lg border border-gray-100 hover:border-gray-200 transition-colors"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-sm font-medium text-gray-900">
                      {exception.invoiceNumber}
                    </span>
                    <Badge variant={exceptionTypeVariants[exception.type]} size="sm">
                      {getExceptionTypeLabel(exception.type)}
                    </Badge>
                  </div>
                  <p className="text-sm text-gray-600 mt-1 truncate">
                    {exception.supplier}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    {formatCurrency(exception.amount)} · Flagged {getRelativeTime(exception.flaggedDate)}
                  </p>
                </div>
                <Link href={`/invoices/${exception.invoiceId}`}>
                  <Button variant="ghost" size="sm">
                    Review
                  </Button>
                </Link>
              </div>
              <p className="text-xs text-gray-500 mt-2 leading-relaxed">
                {exception.message}
              </p>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
}
