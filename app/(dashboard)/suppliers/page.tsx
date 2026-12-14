"use client";

import { useState, useEffect } from "react";
import { Header } from "@/components/layout";
import { Card } from "@/components/ui";
import { SearchInput } from "@/components/shared";
import {
  SupplierTable,
  SupplierStatsCards,
} from "@/components/suppliers";
import { SupplierStatus, Supplier } from "@/lib/types";

const statusFilters: { label: string; value: SupplierStatus | "all" }[] = [
  { label: "All", value: "all" },
  { label: "Approved", value: "approved" },
  { label: "Pending", value: "pending" },
  { label: "Blocked", value: "blocked" },
];

export default function SuppliersPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<SupplierStatus | "all">("all");
  const [suppliers, setSuppliers] = useState<Supplier[]>([]);
  const [loading, setLoading] = useState(true);

  // Fetch real suppliers from Google Sheets
  useEffect(() => {
    async function fetchSuppliers() {
      try {
        const response = await fetch('/api/suppliers');
        const data = await response.json();
        if (data.success) {
          setSuppliers(data.suppliers);
        }
      } catch (error) {
        console.error('Failed to fetch suppliers:', error);
      } finally {
        setLoading(false);
      }
    }
    fetchSuppliers();
  }, []);

  const filteredSuppliers = suppliers.filter((supplier) => {
    const matchesSearch =
      searchQuery === "" ||
      supplier.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      supplier.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "all" || supplier.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  // Calculate real stats
  const realStats = {
    total: suppliers.length,
    approved: suppliers.filter(s => s.status === 'approved').length,
    totalSpend: suppliers.reduce((sum, s) => sum + s.totalSpend, 0),
    newThisMonth: suppliers.filter(s => {
      const addedDate = new Date(s.addedDate);
      const monthAgo = new Date();
      monthAgo.setMonth(monthAgo.getMonth() - 1);
      return addedDate > monthAgo;
    }).length,
  };

  return (
    <div>
      <Header
        title="Suppliers"
        subtitle="Manage your supplier database"
      />

      <div className="p-8">
        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-[#1A3D5C] border-r-transparent"></div>
            <p className="text-gray-500 mt-4">Loading suppliers from Google Sheet...</p>
          </div>
        ) : (
          <>
            {/* Stats Cards */}
            <SupplierStatsCards stats={realStats} />

        {/* Search and Filters */}
        <div className="mt-8 flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <SearchInput
              value={searchQuery}
              onChange={setSearchQuery}
              placeholder="Search suppliers by name or email..."
            />
          </div>
          <div className="flex items-center gap-2">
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
              </button>
            ))}
          </div>
        </div>

            {/* Supplier Table */}
            <Card padding="none" className="mt-6">
              <SupplierTable suppliers={filteredSuppliers} />
            </Card>
          </>
        )}
      </div>
    </div>
  );
}
