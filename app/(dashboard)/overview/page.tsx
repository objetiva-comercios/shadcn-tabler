"use client";

import { useState } from "react";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  BarChart3,
  CreditCard,
  DollarSign,
  MessageSquare,
  TrendingDown,
  Users,
  X,
} from "lucide-react";
import { formatDistanceToNow } from "date-fns";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BreadcrumbNav } from "@/components/dashboard/breadcrumb-nav";
import { StatCard } from "@/components/dashboard/stat-card";
import { activityFeed } from "@/lib/mock-data/activity";
import { monthlyRevenue } from "@/lib/mock-data/revenue";

const breadcrumbs = [{ label: "Dashboard", href: "/overview" }, { label: "Overview" }];

export default function OverviewPage() {
  const [alertVisible, setAlertVisible] = useState(true);

  const recentActivity = activityFeed.slice(0, 8);

  return (
    <div className="space-y-6">
      <BreadcrumbNav items={breadcrumbs} />

      {alertVisible && (
        <div className="relative">
          <Alert>
            <AlertTitle>Your trial expires in 5 days</AlertTitle>
            <AlertDescription>
              Upgrade to Pro to keep access to all features and analytics.
            </AlertDescription>
            <Button
              variant="ghost"
              size="icon"
              className="absolute right-2 top-2 h-6 w-6"
              onClick={() => setAlertVisible(false)}
              aria-label="Dismiss alert"
            >
              <X className="h-4 w-4" />
            </Button>
          </Alert>
        </div>
      )}

      {/* Stat cards — mixed-size grid */}
      <div className="grid grid-cols-12 gap-4">
        {/* Row 1: 2 large cards */}
        <div className="col-span-6">
          <StatCard
            title="Monthly Revenue"
            value="$48,291"
            trend="+12.5% from last month"
            trendUp={true}
            icon={DollarSign}
          />
        </div>
        <div className="col-span-6">
          <StatCard
            title="Active Users"
            value="3,842"
            trend="+8.1% from last month"
            trendUp={true}
            icon={Users}
          />
        </div>

        {/* Row 2: 4 compact cards */}
        <div className="col-span-3">
          <StatCard
            title="Subscriptions"
            value="1,294"
            trend="+2.3%"
            trendUp={true}
            icon={CreditCard}
            compact
          />
        </div>
        <div className="col-span-3">
          <StatCard
            title="Churn Rate"
            value="2.4%"
            trend="-0.3%"
            trendUp={true}
            icon={TrendingDown}
            compact
          />
        </div>
        <div className="col-span-3">
          <StatCard
            title="Avg. Revenue/User"
            value="$37.35"
            trend="+4.1%"
            trendUp={true}
            icon={BarChart3}
            compact
          />
        </div>
        <div className="col-span-3">
          <StatCard
            title="Support Tickets"
            value="23"
            trend="-5 this week"
            trendUp={true}
            icon={MessageSquare}
            compact
          />
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-2 gap-4">
        {/* Revenue Area Chart */}
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium">Revenue Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={monthlyRevenue} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.15} />
                    <stop offset="95%" stopColor="var(--primary)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis
                  dataKey="month"
                  tick={{ fontSize: 11, fill: "var(--muted-foreground)" }}
                  tickLine={false}
                  axisLine={false}
                  interval={1}
                />
                <YAxis
                  tickFormatter={(v: number) => `$${(v / 1000).toFixed(0)}k`}
                  tick={{ fontSize: 11, fill: "var(--muted-foreground)" }}
                  tickLine={false}
                  axisLine={false}
                />
                <Tooltip
                  formatter={(value: number) => [`$${value.toLocaleString()}`, "Revenue"]}
                  contentStyle={{
                    background: "var(--card)",
                    border: "1px solid var(--border)",
                    borderRadius: "4px",
                    fontSize: "12px",
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="var(--primary)"
                  strokeWidth={2}
                  fill="url(#revenueGradient)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* User Growth Bar Chart */}
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium">User Growth</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={monthlyRevenue} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis
                  dataKey="month"
                  tick={{ fontSize: 11, fill: "var(--muted-foreground)" }}
                  tickLine={false}
                  axisLine={false}
                  interval={1}
                />
                <YAxis
                  tick={{ fontSize: 11, fill: "var(--muted-foreground)" }}
                  tickLine={false}
                  axisLine={false}
                />
                <Tooltip
                  formatter={(value: number) => [value.toLocaleString(), "Users"]}
                  contentStyle={{
                    background: "var(--card)",
                    border: "1px solid var(--border)",
                    borderRadius: "4px",
                    fontSize: "12px",
                  }}
                />
                <Bar
                  dataKey="users"
                  fill="var(--primary)"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Activity Feed */}
      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-medium">Recent Activity</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentActivity.map((item) => {
              const initials = item.user
                .split(" ")
                .map((n) => n[0])
                .join("")
                .toUpperCase()
                .slice(0, 2);
              return (
                <div key={item.id} className="flex items-start gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-semibold text-muted-foreground">
                    {initials}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm">
                      <span className="font-medium">{item.user}</span>{" "}
                      <span className="text-muted-foreground">{item.action}</span>{" "}
                      <span className="font-medium">{item.target}</span>
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {formatDistanceToNow(new Date(item.timestamp), { addSuffix: true })}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="mt-4 pt-4 border-t border-border">
            <a
              href="#"
              className="text-sm text-primary hover:underline"
            >
              View all activity
            </a>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
