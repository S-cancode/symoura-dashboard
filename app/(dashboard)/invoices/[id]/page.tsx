"use client";

import { use } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Header } from "@/components/layout";
import { Card, CardHeader, Button, StatusPill, Badge } from "@/components/ui";
import {
  getInvoiceById,
  formatCurrency,
  formatDate,
  formatDateTime,
  getExceptionTypeLabel,
} from "@/lib/mock-data";

export default function InvoiceDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const invoice = getInvoiceById(id);

  if (!invoice) {
    notFound();
  }

  const canApprove =
    invoice.status === "awaiting_approval" || invoice.status === "exception";

  return (
    <div>
      <Header
        title={invoice.invoiceNumber}
        subtitle={`From ${invoice.supplier}`}
      />

      <div className="p-8">
        {/* Back link */}
        <Link
          href="/invoices"
          className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-gray-700 mb-6"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to invoices
        </Link>

        {/* Exception Alert */}
        {invoice.exceptionType && (
          <div className="mb-6 p-4 bg-red-50 border border-red-100 rounded-xl">
            <div className="flex items-start gap-3">
              <div className="p-2 bg-red-100 rounded-lg">
                <svg className="w-5 h-5 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <h3 className="font-medium text-red-800">Exception Flagged</h3>
                  <Badge variant="error" size="sm">
                    {getExceptionTypeLabel(invoice.exceptionType)}
                  </Badge>
                </div>
                <p className="text-sm text-red-700 mt-1">{invoice.exceptionMessage}</p>
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Invoice Info */}
            <Card>
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h2 className="text-lg font-semibold text-[#1A3D5C]">
                    Invoice Details
                  </h2>
                  <p className="text-sm text-gray-500 mt-1">
                    Received {formatDateTime(invoice.receivedDate)}
                  </p>
                </div>
                <StatusPill status={invoice.status} size="md" />
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-wider">
                    Invoice Number
                  </p>
                  <p className="text-sm font-medium text-gray-900 mt-1">
                    {invoice.invoiceNumber}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-wider">
                    Due Date
                  </p>
                  <p className="text-sm font-medium text-gray-900 mt-1">
                    {formatDate(invoice.dueDate)}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-wider">
                    Total Amount
                  </p>
                  <p className="text-sm font-semibold text-[#1A3D5C] mt-1">
                    {formatCurrency(invoice.amount)}
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-gray-100">
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wider">
                      Supplier
                    </p>
                    <p className="text-sm font-medium text-gray-900 mt-1">
                      {invoice.supplier}
                    </p>
                    <p className="text-sm text-gray-500">{invoice.supplierEmail}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wider">
                      Description
                    </p>
                    <p className="text-sm text-gray-900 mt-1">
                      {invoice.description}
                    </p>
                  </div>
                </div>
              </div>
            </Card>

            {/* Line Items */}
            <Card>
              <CardHeader title="Line Items" />
              <div className="overflow-x-auto -mx-6">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-100">
                      <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-6 py-3">
                        Description
                      </th>
                      <th className="text-right text-xs font-medium text-gray-500 uppercase tracking-wider px-6 py-3">
                        Qty
                      </th>
                      <th className="text-right text-xs font-medium text-gray-500 uppercase tracking-wider px-6 py-3">
                        Unit Price
                      </th>
                      <th className="text-right text-xs font-medium text-gray-500 uppercase tracking-wider px-6 py-3">
                        VAT
                      </th>
                      <th className="text-right text-xs font-medium text-gray-500 uppercase tracking-wider px-6 py-3">
                        Total
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {invoice.lineItems.map((item, index) => (
                      <tr key={index}>
                        <td className="px-6 py-3 text-sm text-gray-900">
                          {item.description}
                        </td>
                        <td className="px-6 py-3 text-sm text-gray-600 text-right">
                          {item.quantity}
                        </td>
                        <td className="px-6 py-3 text-sm text-gray-600 text-right">
                          {formatCurrency(item.unitPrice)}
                        </td>
                        <td className="px-6 py-3 text-sm text-gray-600 text-right">
                          {item.vatRate}%
                        </td>
                        <td className="px-6 py-3 text-sm font-medium text-gray-900 text-right">
                          {formatCurrency(item.total)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot className="bg-gray-50">
                    <tr>
                      <td colSpan={4} className="px-6 py-3 text-sm font-medium text-gray-700 text-right">
                        Net Amount
                      </td>
                      <td className="px-6 py-3 text-sm font-medium text-gray-900 text-right">
                        {formatCurrency(invoice.netAmount)}
                      </td>
                    </tr>
                    <tr>
                      <td colSpan={4} className="px-6 py-3 text-sm font-medium text-gray-700 text-right">
                        VAT
                      </td>
                      <td className="px-6 py-3 text-sm font-medium text-gray-900 text-right">
                        {formatCurrency(invoice.vatAmount)}
                      </td>
                    </tr>
                    <tr>
                      <td colSpan={4} className="px-6 py-3 text-sm font-semibold text-[#1A3D5C] text-right">
                        Total
                      </td>
                      <td className="px-6 py-3 text-sm font-semibold text-[#1A3D5C] text-right">
                        {formatCurrency(invoice.amount)}
                      </td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </Card>

            {/* Validation Results */}
            {invoice.validationResults && invoice.validationResults.length > 0 && (
              <Card>
                <CardHeader
                  title="Validation Results"
                  subtitle="Automated checks performed on this invoice"
                />
                <div className="space-y-3">
                  {invoice.validationResults.map((result, index) => (
                    <div
                      key={index}
                      className={`flex items-start gap-3 p-3 rounded-lg ${
                        result.passed ? "bg-emerald-50" : "bg-red-50"
                      }`}
                    >
                      {result.passed ? (
                        <svg className="w-5 h-5 text-emerald-600 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      ) : (
                        <svg className="w-5 h-5 text-red-600 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      )}
                      <div>
                        <p className={`text-sm font-medium ${result.passed ? "text-emerald-800" : "text-red-800"}`}>
                          {result.check}
                        </p>
                        <p className={`text-sm ${result.passed ? "text-emerald-700" : "text-red-700"}`}>
                          {result.message}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Actions */}
            {canApprove && (
              <Card>
                <CardHeader title="Actions" />
                <div className="space-y-3">
                  <Button fullWidth>Approve Invoice</Button>
                  <Button variant="danger" fullWidth>
                    Reject Invoice
                  </Button>
                </div>
              </Card>
            )}

            {/* Audit Trail */}
            <Card>
              <CardHeader title="Audit Trail" />
              <div className="space-y-4">
                {invoice.auditTrail.map((event, index) => (
                  <div key={index} className="relative pl-6">
                    {index < invoice.auditTrail.length - 1 && (
                      <div className="absolute left-[7px] top-6 bottom-0 w-0.5 bg-gray-200" />
                    )}
                    <div className="absolute left-0 top-1.5 w-3.5 h-3.5 rounded-full bg-white border-2 border-[#1A3D5C]" />
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        {event.action}
                      </p>
                      <p className="text-xs text-gray-500 mt-0.5">
                        {event.actor} · {formatDateTime(event.timestamp)}
                      </p>
                      {event.details && (
                        <p className="text-xs text-gray-600 mt-1">{event.details}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
