import { Card } from "@/components/ui";
import { Badge } from "@/components/ui";

interface StatusCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  icon: React.ReactNode;
  iconBgColor?: string;
  badge?: {
    text: string;
    variant: "default" | "success" | "warning" | "error" | "info";
  };
}

export function StatusCard({
  title,
  value,
  subtitle,
  trend,
  icon,
  iconBgColor = "bg-[#1A3D5C]/10",
  badge,
}: StatusCardProps) {
  return (
    <Card>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <p className="text-sm font-medium text-gray-500">{title}</p>
            {badge && (
              <Badge variant={badge.variant} size="sm">
                {badge.text}
              </Badge>
            )}
          </div>
          <p className="text-3xl font-semibold text-[#1A3D5C] mt-2">{value}</p>
          {subtitle && (
            <p className="text-sm text-gray-500 mt-1">{subtitle}</p>
          )}
          {trend && (
            <div className="flex items-center gap-1 mt-2">
              {trend.isPositive ? (
                <svg className="w-4 h-4 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                </svg>
              ) : (
                <svg className="w-4 h-4 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
              )}
              <span className={`text-sm font-medium ${trend.isPositive ? "text-emerald-600" : "text-red-600"}`}>
                {trend.value}%
              </span>
              <span className="text-sm text-gray-500">vs last month</span>
            </div>
          )}
        </div>
        <div className={`p-3 rounded-xl ${iconBgColor}`}>
          {icon}
        </div>
      </div>
    </Card>
  );
}
