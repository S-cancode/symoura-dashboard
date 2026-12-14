"use client";

import Link from "next/link";
import { Card, CardHeader, StatusPill } from "@/components/ui";
import { Activity } from "@/lib/types";
import { formatCurrency, getRelativeTime } from "@/lib/mock-data";

interface ActivityFeedProps {
  activities: Activity[];
  maxItems?: number;
}

export function ActivityFeed({ activities, maxItems = 10 }: ActivityFeedProps) {
  const displayActivities = activities.slice(0, maxItems);

  return (
    <Card padding="none" className="h-full flex flex-col">
      <div className="p-6 pb-4">
        <CardHeader
          title="Recent Activity"
          subtitle="Latest invoice processing events"
          action={
            <Link
              href="/invoices"
              className="text-sm text-[#8B6F47] hover:text-[#7A5F3A] font-medium"
            >
              View all
            </Link>
          }
        />
      </div>
      <div className="flex-1 overflow-y-auto custom-scrollbar px-6 pb-6">
        <div className="space-y-1">
          {displayActivities.map((activity, index) => (
            <Link
              key={activity.id}
              href={`/invoices/${activity.invoiceId}`}
              className="block group"
            >
              <div className="flex items-start gap-3 p-3 -mx-3 rounded-lg hover:bg-gray-50 transition-colors">
                <div className="flex-shrink-0 mt-0.5">
                  <ActivityIcon action={activity.action} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-gray-900 truncate">
                      {activity.supplier}
                    </span>
                    <StatusPill status={activity.status} size="sm" />
                  </div>
                  <p className="text-sm text-gray-600 mt-0.5">
                    {activity.action}
                  </p>
                  <p className="text-xs text-gray-400 mt-1">
                    {formatCurrency(activity.amount)} · {getRelativeTime(activity.timestamp)}
                  </p>
                </div>
                <svg
                  className="w-4 h-4 text-gray-300 group-hover:text-gray-400 flex-shrink-0 mt-1"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
              {index < displayActivities.length - 1 && (
                <div className="border-b border-gray-100" />
              )}
            </Link>
          ))}
        </div>
      </div>
    </Card>
  );
}

function ActivityIcon({ action }: { action: string }) {
  const iconClass = "w-4 h-4";

  if (action.includes("Received")) {
    return (
      <div className="p-1.5 bg-[#1A3D5C]/10 rounded-full">
        <svg className={`${iconClass} text-[#1A3D5C]`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      </div>
    );
  }

  if (action.includes("Extracted") || action.includes("Validat")) {
    return (
      <div className="p-1.5 bg-blue-50 rounded-full">
        <svg className={`${iconClass} text-blue-600`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
        </svg>
      </div>
    );
  }

  if (action.includes("Approved") || action.includes("Auto-Approved")) {
    return (
      <div className="p-1.5 bg-emerald-50 rounded-full">
        <svg className={`${iconClass} text-emerald-600`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
        </svg>
      </div>
    );
  }

  if (action.includes("Synced")) {
    return (
      <div className="p-1.5 bg-gray-100 rounded-full">
        <svg className={`${iconClass} text-gray-600`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
        </svg>
      </div>
    );
  }

  if (action.includes("Exception") || action.includes("Pending")) {
    return (
      <div className="p-1.5 bg-amber-50 rounded-full">
        <svg className={`${iconClass} text-amber-600`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      </div>
    );
  }

  return (
    <div className="p-1.5 bg-gray-100 rounded-full">
      <svg className={`${iconClass} text-gray-500`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    </div>
  );
}
