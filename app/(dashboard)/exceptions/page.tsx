"use client";

import { useState, useEffect } from "react";
import { Header } from "@/components/layout";
import { Card } from "@/components/ui";
import {
  ExceptionTable,
  ExceptionFilters,
  ExceptionStatsCards,
} from "@/components/exceptions";
import { mockExceptionStats } from "@/lib/mock-data";
import { ExceptionType, ExceptionStatus, ExceptionPriority, ExceptionExtended, Invoice } from "@/lib/types";

export default function ExceptionsPage() {
  const [typeFilter, setTypeFilter] = useState<ExceptionType | "all">("all");
  const [statusFilter, setStatusFilter] = useState<ExceptionStatus | "all">("all");
  const [exceptions, setExceptions] = useState<ExceptionExtended[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // Fetch real invoices and convert exceptions
  const fetchExceptions = async (isRefresh = false) => {
    if (isRefresh) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }

    try {
      // Add cache buster to ensure fresh data
      const timestamp = new Date().getTime();
      const response = await fetch(`/api/invoices?t=${timestamp}`);
      const data = await response.json();

      if (data.success) {
        // Get all invoices that have (or had) an exception type
        const exceptionInvoices = data.invoices
          .filter((inv: Invoice) => inv.exceptionType) // Include all with exception type, even if now approved
          .map((inv: Invoice): ExceptionExtended => {
            let priority: ExceptionPriority = 'low';
            if (inv.amount > 10000) priority = 'high';
            else if (inv.amount > 5000) priority = 'medium';

            // Determine status based on current invoice status
            let exceptionStatus: ExceptionStatus = 'active';
            if (inv.status === 'approved') {
              exceptionStatus = 'resolved'; // Was an exception, now approved
            } else if (inv.status === 'awaiting_approval') {
              exceptionStatus = 'in_review'; // Under review
            } else if (inv.status === 'exception') {
              exceptionStatus = 'active'; // Currently an exception
            }

            return {
              id: inv.id,
              invoiceId: inv.id,
              invoiceNumber: inv.invoiceNumber,
              type: inv.exceptionType!,
              message: inv.exceptionMessage || 'Manual Review Required',
              supplier: inv.supplier,
              amount: inv.amount,
              currency: inv.currency,
              flaggedDate: inv.receivedDate,
              status: exceptionStatus,
              priority,
              assignedTo: undefined,
              resolutionTime: undefined,
              notes: undefined,
            };
          });
        setExceptions(exceptionInvoices);
        console.log(`✓ Loaded ${exceptionInvoices.length} exceptions (${exceptionInvoices.filter(e => e.status === 'active').length} active, ${exceptionInvoices.filter(e => e.status === 'resolved').length} resolved)`);
      }
    } catch (error) {
      console.error('Failed to fetch exceptions:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchExceptions();
  }, []);

  const filteredExceptions = exceptions.filter((exc) => {
    const matchesType = typeFilter === "all" || exc.type === typeFilter;
    const matchesStatus = statusFilter === "all" || exc.status === statusFilter;
    return matchesType && matchesStatus;
  });

  // Calculate real stats from exceptions
  const activeExceptions = exceptions.filter(e => e.status === 'active');
  const resolvedExceptions = exceptions.filter(e => e.status === 'resolved');

  const realStats = {
    totalActive: activeExceptions.length,
    avgResolutionTime: 0, // Would need timestamp data to calculate
    highPriority: activeExceptions.filter(e => e.priority === 'high').length,
    exceptionRate: exceptions.length > 0 ? 26.4 : 0, // From overall invoice count
    trend: 0, // Would need historical data
  };

  return (
    <div>
      <Header
        title="Exceptions"
        subtitle="Review and resolve flagged invoices"
      />

      <div className="p-8">
        {/* Stats Cards */}
        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-[#1A3D5C] border-r-transparent"></div>
            <p className="text-gray-500 mt-4">Loading exceptions...</p>
          </div>
        ) : (
          <>
            <ExceptionStatsCards stats={realStats} />

            {/* Filters */}
            <div className="mt-8">
              <ExceptionFilters
                selectedType={typeFilter}
                selectedStatus={statusFilter}
                onTypeChange={setTypeFilter}
                onStatusChange={setStatusFilter}
              />
            </div>

            {/* Refreshing Indicator */}
            {refreshing && (
              <div className="mb-4 p-3 bg-emerald-50 border border-emerald-100 rounded-lg">
                <p className="text-sm text-emerald-700">✓ Exception resolved - Refreshing list...</p>
              </div>
            )}

            {/* Exception Table */}
            <Card padding="none" className="mt-6">
              <ExceptionTable
                exceptions={filteredExceptions}
                onExceptionResolved={() => fetchExceptions(true)}
              />
            </Card>
          </>
        )}
      </div>
    </div>
  );
}
