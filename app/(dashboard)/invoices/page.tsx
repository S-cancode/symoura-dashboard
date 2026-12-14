"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Header } from "@/components/layout";
import { Card, Button, StatusPill, Badge } from "@/components/ui";
import { formatCurrency, formatDate } from "@/lib/mock-data";
import { InvoiceStatus, Invoice } from "@/lib/types";

const statusFilters: { label: string; value: InvoiceStatus | "all" }[] = [
  { label: "All", value: "all" },
  { label: "Received", value: "received" },
  { label: "Validating", value: "validating" },
  { label: "Awaiting Approval", value: "awaiting_approval" },
  { label: "Approved", value: "approved" },
  { label: "Synced", value: "synced" },
  { label: "Exception", value: "exception" },
];

export default function InvoicesPage() {
  const [statusFilter, setStatusFilter] = useState<InvoiceStatus | "all">("all");
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [loading, setLoading] = useState(true);

  // Fetch real invoices from Google Sheets
  useEffect(() => {
    async function fetchInvoices() {
      try {
        const response = await fetch('/api/invoices');
        const data = await response.json();
        if (data.success) {
          setInvoices(data.invoices);
        }
      } catch (error) {
        console.error('Failed to fetch invoices:', error);
      } finally {
        setLoading(false);
      }
    }
    fetchInvoices();
  }, []);

  const filteredInvoices =
    statusFilter === "all"
      ? invoices
      : invoices.filter((inv) => inv.status === statusFilter);

  return (
    <div>
      <Header title="Invoices" subtitle="Manage and review all invoices" />

      <div className="p-8">
        {/* Filters */}
        <div className="flex items-center gap-2 mb-6 flex-wrap">
          {statusFilters.map((filter) => (
            <button
              key={filter.value}
              onClick={() => setStatusFilter(filter.value)}
              className={`
                px-4 py-2 text-sm font-medium rounded-lg transition-colors
                ${
                  statusFilter === filter.value
                    ? "bg-[#1A3D5C] text-white"
                    : "bg-white text-gray-600 hover:bg-gray-50 border border-gray-200"
                }
              `}
            >
              {filter.label}
              {filter.value !== "all" && (
                <span className="ml-1.5 text-xs opacity-70">
                  ({invoices.filter((i) => i.status === filter.value).length})
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Invoice List */}
        <Card padding="none">
          {loading ? (
            <div className="text-center py-12">
              <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-[#1A3D5C] border-r-transparent"></div>
              <p className="text-gray-500 mt-4">Loading invoices from Google Sheet...</p>
            </div>
          ) : filteredInvoices.length === 0 ? (
            <div className="text-center py-12">
              <svg
                className="w-12 h-12 text-gray-300 mx-auto mb-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
              <p className="text-gray-500">No invoices found with this filter</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-6 py-4">
                    Invoice
                  </th>
                  <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-6 py-4">
                    Supplier
                  </th>
                  <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-6 py-4">
                    Amount
                  </th>
                  <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-6 py-4">
                    Due Date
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
                {filteredInvoices.map((invoice) => (
                  <tr
                    key={invoice.id}
                    className="hover:bg-gray-50 transition-colors"
                  >
                    <td className="px-6 py-4">
                      <div>
                        <p className="text-sm font-medium text-gray-900">
                          {invoice.invoiceNumber}
                        </p>
                        {invoice.poNumber && (
                          <p className="text-xs text-gray-500 mt-0.5">
                            PO: {invoice.poNumber}
                          </p>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div>
                        <p className="text-sm text-gray-900">{invoice.supplier}</p>
                        <p className="text-xs text-gray-500 mt-0.5">
                          {invoice.description}
                        </p>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div>
                        <p className="text-sm font-medium text-gray-900">
                          {formatCurrency(invoice.amount)}
                        </p>
                        <p className="text-xs text-gray-500 mt-0.5">
                          VAT: {formatCurrency(invoice.vatAmount)}
                        </p>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-sm text-gray-900">
                        {formatDate(invoice.dueDate)}
                      </p>
                    </td>
                    <td className="px-6 py-4">
                      <StatusPill status={invoice.status} />
                    </td>
                    <td className="px-6 py-4 text-right">
                      <Link href={`/invoices/${invoice.id}`}>
                        <Button variant="ghost" size="sm">
                          View
                        </Button>
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          )}
        </Card>
      </div>
    </div>
  );
}
