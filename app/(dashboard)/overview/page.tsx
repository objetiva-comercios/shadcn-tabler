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

// Sparkline data derived from mock data
const revenueSparkline = monthlyRevenue.map((d) => d.revenue);
const usersSparkline = monthlyRevenue.map((d) => d.users);
const subsSparkline = monthlyRevenue.map((d) => d.subscriptions);
const ticketSparkline = [45, 38, 42, 35, 30, 28, 32, 26, 24, 23, 20, 23];

const breadcrumbs = [{ label: "Dashboard", href: "/overview" }, { label: "Overview" }];

export default function OverviewPage() {
  const [alertVisible, setAlertVisible] = useState(true);

  const recentActivity = activityFeed.slice(0, 8);

  return (
    <div className="space-y-6">
      <BreadcrumbNav items={breadcrumbs} />

      {alertVisible && (
        <div className="relative">
          <Alert variant="info">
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

      {/* Stat cards — mixed-size grid matching Tabler dashboard */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12">
        {/* Row 1: 2 large cards with sparklines */}
        <div className="lg:col-span-6">
          <StatCard
            title="Monthly Revenue"
            value="$48,291"
            trendValue="+12.5%"
            trendUp={true}
            icon={DollarSign}
            description="3,842 users contributing to revenue"
            sparklineData={revenueSparkline}
            sparklineType="area"
          />
        </div>
        <div className="lg:col-span-6">
          <StatCard
            title="Active Users"
            value="3,842"
            trendValue="+8.1%"
            trendUp={true}
            icon={Users}
            description="24,635 users increased from last month"
            sparklineData={usersSparkline}
            sparklineType="area"
          />
        </div>

        {/* Row 2: 4 compact cards with mini visualizations */}
        <div className="lg:col-span-3">
          <StatCard
            title="Subscriptions"
            value="1,294"
            trendValue="+2.3%"
            trendUp={true}
            icon={CreditCard}
            compact
            progressValue={72}
          />
        </div>
        <div className="lg:col-span-3">
          <StatCard
            title="Churn Rate"
            value="2.4%"
            trendValue="-0.3%"
            trendUp={true}
            icon={TrendingDown}
            compact
            sparklineData={[3.2, 3.0, 2.8, 2.9, 2.7, 2.6, 2.5, 2.4]}
            sparklineType="area"
          />
        </div>
        <div className="lg:col-span-3">
          <StatCard
            title="Avg. Revenue/User"
            value="$37.35"
            trendValue="+4.1%"
            trendUp={true}
            icon={BarChart3}
            compact
            sparklineData={subsSparkline}
            sparklineType="bar"
          />
        </div>
        <div className="lg:col-span-3">
          <StatCard
            title="Support Tickets"
            value="23"
            trendValue="-5"
            trendUp={true}
            icon={MessageSquare}
            compact
            sparklineData={ticketSparkline}
            sparklineType="bar"
          />
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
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
