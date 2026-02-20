"use client";

import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { ColumnDef } from "@tanstack/react-table";
import { DollarSign, TrendingUp, BarChart3 } from "lucide-react";

import { monthlyRevenue, RevenueDataPoint } from "@/lib/mock-data/revenue";
import { BreadcrumbNav } from "@/components/dashboard/breadcrumb-nav";
import { StatCard } from "@/components/dashboard/stat-card";
import { DataTable } from "@/components/dashboard/data-table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

// --- Derived stats ---
const totalRevenue = monthlyRevenue.reduce((sum, d) => sum + d.revenue, 0);
const averageMRR = totalRevenue / monthlyRevenue.length;
const firstRevenue = monthlyRevenue[0].revenue;
const lastRevenue = monthlyRevenue[monthlyRevenue.length - 1].revenue;
const growthRate = ((lastRevenue - firstRevenue) / firstRevenue) * 100;
const totalUsers = monthlyRevenue[monthlyRevenue.length - 1].users;
const totalSubs = monthlyRevenue[monthlyRevenue.length - 1].subscriptions;

function formatCurrency(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

const tooltipStyle = {
  background: "var(--card)",
  border: "1px solid var(--border)",
  borderRadius: "4px",
  fontSize: "12px",
};

// --- Revenue table columns (Tabler card+table pattern) ---
const revenueColumns: ColumnDef<RevenueDataPoint>[] = [
  {
    accessorKey: "month",
    header: "Month",
    enableSorting: true,
    cell: ({ row }) => (
      <span className="font-medium">{row.getValue("month")}</span>
    ),
  },
  {
    accessorKey: "revenue",
    header: "Revenue",
    enableSorting: true,
    cell: ({ row }) => (
      <div className="text-right">
        {formatCurrency(row.getValue<number>("revenue"))}
      </div>
    ),
  },
  {
    accessorKey: "users",
    header: "Users",
    enableSorting: true,
    cell: ({ row }) => (
      <div className="text-right">
        {row.getValue<number>("users").toLocaleString()}
      </div>
    ),
  },
  {
    accessorKey: "subscriptions",
    header: "Subscriptions",
    enableSorting: true,
    cell: ({ row }) => (
      <div className="text-right">
        {row.getValue<number>("subscriptions").toLocaleString()}
      </div>
    ),
  },
  {
    id: "mrrPerUser",
    header: "MRR / User",
    enableSorting: false,
    cell: ({ row }) => {
      const revenue = row.getValue<number>("revenue");
      const users = row.getValue<number>("users");
      return (
        <div className="text-right">{formatCurrency(revenue / users)}</div>
      );
    },
  },
];

export default function RevenuePage() {
  return (
    <div className="flex flex-col gap-6 p-6">
      <BreadcrumbNav
        items={[
          { label: "Dashboard", href: "/overview" },
          { label: "Revenue" },
        ]}
      />

      <div>
        <h1 className="text-2xl font-bold tracking-tight">Revenue Analytics</h1>
        <p className="text-muted-foreground">
          Track your revenue metrics and trends
        </p>
      </div>

      {/* Top stat cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard
          title="Total Revenue"
          value={formatCurrency(totalRevenue)}
          trendValue="+47.2%"
          trendUp={true}
          icon={DollarSign}
          description={`${totalUsers.toLocaleString()} users contributing`}
        />
        <StatCard
          title="Average MRR"
          value={formatCurrency(averageMRR)}
          trendValue="+8.3%"
          trendUp={true}
          icon={BarChart3}
          description={`${totalSubs.toLocaleString()} subscriptions`}
        />
        <StatCard
          title="Growth Rate"
          value={`+${growthRate.toFixed(1)}%`}
          trendValue="Jan → Dec"
          trendUp={true}
          icon={TrendingUp}
          description="Year over year growth"
        />
      </div>

      {/* Full-width LineChart: Revenue + Subscriptions over time */}
      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-medium">Revenue Over Time</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={350}>
            <LineChart
              data={monthlyRevenue}
              margin={{ top: 4, right: 16, left: 0, bottom: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis
                dataKey="month"
                tick={{ fontSize: 11, fill: "var(--muted-foreground)" }}
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                yAxisId="revenue"
                orientation="left"
                tickFormatter={(v: number) => `$${(v / 1000).toFixed(0)}k`}
                tick={{ fontSize: 11, fill: "var(--muted-foreground)" }}
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                yAxisId="subscriptions"
                orientation="right"
                tick={{ fontSize: 11, fill: "var(--muted-foreground)" }}
                tickLine={false}
                axisLine={false}
              />
              <Tooltip
                contentStyle={tooltipStyle}
                formatter={(value: number, name: string) =>
                  name === "Revenue"
                    ? [`$${value.toLocaleString()}`, name]
                    : [value.toLocaleString(), name]
                }
              />
              <Legend
                wrapperStyle={{ fontSize: "12px", paddingTop: "12px" }}
              />
              <Line
                yAxisId="revenue"
                type="monotone"
                dataKey="revenue"
                name="Revenue"
                stroke="var(--primary)"
                strokeWidth={2}
                dot={false}
              />
              <Line
                yAxisId="subscriptions"
                type="monotone"
                dataKey="subscriptions"
                name="Subscriptions"
                stroke="var(--muted-foreground)"
                strokeWidth={2}
                strokeDasharray="4 4"
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* 2-column chart grid */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {/* AreaChart: MRR */}
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium">
              Monthly Recurring Revenue
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={280}>
              <AreaChart
                data={monthlyRevenue}
                margin={{ top: 4, right: 4, left: 0, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="mrrGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop
                      offset="5%"
                      stopColor="var(--primary)"
                      stopOpacity={0.15}
                    />
                    <stop
                      offset="95%"
                      stopColor="var(--primary)"
                      stopOpacity={0}
                    />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis
                  dataKey="month"
                  tick={{ fontSize: 10, fill: "var(--muted-foreground)" }}
                  tickLine={false}
                  axisLine={false}
                  interval={1}
                />
                <YAxis
                  tickFormatter={(v: number) => `$${(v / 1000).toFixed(0)}k`}
                  tick={{ fontSize: 10, fill: "var(--muted-foreground)" }}
                  tickLine={false}
                  axisLine={false}
                />
                <Tooltip
                  contentStyle={tooltipStyle}
                  formatter={(value: number) => [
                    `$${value.toLocaleString()}`,
                    "MRR",
                  ]}
                />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="var(--primary)"
                  strokeWidth={2}
                  fill="url(#mrrGradient)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* BarChart: New Subscriptions */}
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium">
              New Subscriptions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart
                data={monthlyRevenue}
                margin={{ top: 4, right: 4, left: 0, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis
                  dataKey="month"
                  tick={{ fontSize: 10, fill: "var(--muted-foreground)" }}
                  tickLine={false}
                  axisLine={false}
                  interval={1}
                />
                <YAxis
                  tick={{ fontSize: 10, fill: "var(--muted-foreground)" }}
                  tickLine={false}
                  axisLine={false}
                />
                <Tooltip
                  contentStyle={tooltipStyle}
                  formatter={(value: number) => [
                    value.toLocaleString(),
                    "Subscriptions",
                  ]}
                />
                <Bar
                  dataKey="subscriptions"
                  fill="var(--primary)"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Revenue breakdown — Tabler "Invoices" card pattern: title + toolbar + table + pagination */}
      <DataTable
        columns={revenueColumns}
        data={monthlyRevenue}
        searchKey="month"
        searchPlaceholder="Search months..."
        title="Revenue Breakdown"
      />
    </div>
  );
}
