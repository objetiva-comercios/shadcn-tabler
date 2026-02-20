"use client";

import { type LucideIcon, TrendingUp, TrendingDown, Minus } from "lucide-react";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  ResponsiveContainer,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface StatCardProps {
  title: string;
  value: string;
  trendValue: string;
  trendUp: boolean | null; // null = neutral
  icon: LucideIcon;
  compact?: boolean;
  description?: string;
  sparklineData?: number[];
  sparklineType?: "area" | "bar";
  progressValue?: number; // 0-100 for progress bar
}

export function StatCard({
  title,
  value,
  trendValue,
  trendUp,
  icon: Icon,
  compact = false,
  description,
  sparklineData,
  sparklineType = "area",
  progressValue,
}: StatCardProps) {
  const trendColor =
    trendUp === null
      ? "text-muted-foreground"
      : trendUp
      ? "text-emerald-600"
      : "text-red-600";

  const TrendIcon =
    trendUp === null ? Minus : trendUp ? TrendingUp : TrendingDown;

  // Transform sparkline array into recharts data
  const chartData = sparklineData?.map((v, i) => ({ v, i }));

  return (
    <Card className={cn("h-full gap-1", compact ? "p-3" : "p-4")}>
      <CardHeader
        className={cn(
          "flex flex-row items-center justify-between space-y-0 px-0 pt-0 pb-0"
        )}
      >
        <CardTitle className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          {title}
        </CardTitle>
        <Icon
          className={cn(
            "text-muted-foreground",
            compact ? "h-3.5 w-3.5" : "h-4 w-4"
          )}
        />
      </CardHeader>
      <CardContent className="flex flex-1 flex-col gap-1.5 px-0 pb-0 pt-0">
        {/* Value + trend inline — Tabler pattern */}
        <div className="flex items-baseline gap-2">
          <span className={cn("font-bold", compact ? "text-xl" : "text-2xl")}>
            {value}
          </span>
          <span className={cn("flex items-center gap-1 text-xs font-medium", trendColor)}>
            {trendValue}
            <TrendIcon className="h-3 w-3" />
          </span>
        </div>

        {/* Optional description */}
        {description && (
          <p className="text-xs text-muted-foreground">{description}</p>
        )}

        {/* Optional progress bar */}
        {progressValue != null && (
          <div className="mt-auto">
            <div className="h-1 w-full rounded-full bg-muted">
              <div
                className="h-1 rounded-full bg-primary"
                style={{ width: `${Math.min(progressValue, 100)}%` }}
              />
            </div>
          </div>
        )}

        {/* Optional sparkline */}
        {chartData && chartData.length > 0 && (
          <div className="mt-auto h-10">
            <ResponsiveContainer width="100%" height="100%">
              {sparklineType === "bar" ? (
                <BarChart data={chartData} margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
                  <Bar dataKey="v" fill="var(--primary)" radius={[1, 1, 0, 0]} />
                </BarChart>
              ) : (
                <AreaChart data={chartData} margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id={`spark-${title.replace(/\s/g, "")}`} x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.2} />
                      <stop offset="95%" stopColor="var(--primary)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <Area
                    type="monotone"
                    dataKey="v"
                    stroke="var(--primary)"
                    strokeWidth={1.5}
                    fill={`url(#spark-${title.replace(/\s/g, "")})`}
                  />
                </AreaChart>
              )}
            </ResponsiveContainer>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
