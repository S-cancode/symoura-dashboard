"use client";

import Link from "next/link";
import { Button } from "@/components/ui";
import { Supplier } from "@/lib/types";
import { formatCurrency, formatDate } from "@/lib/mock-data";
import { StatusIndicator } from "./StatusIndicator";
import { EmptyState } from "@/components/shared";

interface SupplierTableProps {
  suppliers: Supplier[];
}

export function SupplierTable({ suppliers }: SupplierTableProps) {
  if (suppliers.length === 0) {
    return (
      <EmptyState
        title="No suppliers found"
        description="Try adjusting your search or filters"
      />
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-gray-100">
            <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-6 py-4">
              Status
            </th>
            <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-6 py-4">
              Supplier
            </th>
            <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-6 py-4">
              Contact
            </th>
            <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-6 py-4">
              Category
            </th>
            <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-6 py-4">
              Invoices
            </th>
            <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-6 py-4">
              Total Spend (YTD)
            </th>
            <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-6 py-4">
              Payment Terms
            </th>
            <th className="text-right text-xs font-medium text-gray-500 uppercase tracking-wider px-6 py-4">
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {suppliers.map((supplier) => (
            <tr
              key={supplier.id}
              className="hover:bg-gray-50 transition-colors"
            >
              <td className="px-6 py-4">
                <StatusIndicator status={supplier.status} />
              </td>
              <td className="px-6 py-4">
                <div>
                  <p className="text-sm font-medium text-gray-900">
                    {supplier.name}
                  </p>
                  {supplier.vatNumber && (
                    <p className="text-xs text-gray-500 mt-0.5">
                      VAT: {supplier.vatNumber}
                    </p>
                  )}
                </div>
              </td>
              <td className="px-6 py-4">
                <div>
                  <p className="text-sm text-gray-900">{supplier.email}</p>
                  {supplier.phone && (
                    <p className="text-xs text-gray-500 mt-0.5">{supplier.phone}</p>
                  )}
                </div>
              </td>
              <td className="px-6 py-4">
                <p className="text-sm text-gray-900">{supplier.category || "—"}</p>
              </td>
              <td className="px-6 py-4">
                <p className="text-sm font-medium text-gray-900">
                  {supplier.invoiceCount}
                </p>
                {supplier.lastInvoiceDate && (
                  <p className="text-xs text-gray-500 mt-0.5">
                    Last: {formatDate(supplier.lastInvoiceDate)}
                  </p>
                )}
              </td>
              <td className="px-6 py-4">
                <p className="text-sm font-medium text-gray-900">
                  {formatCurrency(supplier.totalSpendYTD)}
                </p>
              </td>
              <td className="px-6 py-4">
                <p className="text-sm text-gray-900">{supplier.paymentTerms}</p>
              </td>
              <td className="px-6 py-4 text-right">
                <Link href={`/invoices?supplier=${encodeURIComponent(supplier.name)}`}>
                  <Button variant="ghost" size="sm">
                    View Invoices
                  </Button>
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
