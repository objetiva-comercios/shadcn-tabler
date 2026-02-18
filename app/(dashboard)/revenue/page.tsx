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
import { DollarSign, TrendingUp, BarChart3 } from "lucide-react";

import { monthlyRevenue } from "@/lib/mock-data/revenue";
import { BreadcrumbNav } from "@/components/dashboard/breadcrumb-nav";
import { StatCard } from "@/components/dashboard/stat-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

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
      <div className="grid grid-cols-3 gap-4">
        <StatCard
          title="Total Revenue"
          value={formatCurrency(totalRevenue)}
          trend={`${totalUsers.toLocaleString()} users`}
          trendUp={true}
          icon={DollarSign}
        />
        <StatCard
          title="Average MRR"
          value={formatCurrency(averageMRR)}
          trend={`${totalSubs.toLocaleString()} subscriptions`}
          trendUp={true}
          icon={BarChart3}
        />
        <StatCard
          title="Growth Rate"
          value={`+${growthRate.toFixed(1)}%`}
          trend="Jan → Dec 2025"
          trendUp={true}
          icon={TrendingUp}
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
      <div className="grid grid-cols-2 gap-4">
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

      {/* Revenue breakdown table */}
      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-medium">Revenue Breakdown</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Month</TableHead>
                <TableHead className="text-right">Revenue</TableHead>
                <TableHead className="text-right">Users</TableHead>
                <TableHead className="text-right">Subscriptions</TableHead>
                <TableHead className="text-right">MRR / User</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {monthlyRevenue.map((row) => (
                <TableRow key={row.month}>
                  <TableCell className="font-medium">{row.month}</TableCell>
                  <TableCell className="text-right">
                    {formatCurrency(row.revenue)}
                  </TableCell>
                  <TableCell className="text-right">
                    {row.users.toLocaleString()}
                  </TableCell>
                  <TableCell className="text-right">
                    {row.subscriptions.toLocaleString()}
                  </TableCell>
                  <TableCell className="text-right">
                    {formatCurrency(row.revenue / row.users)}
                  </TableCell>
                </TableRow>
              ))}
              {/* Totals row */}
              <TableRow className="border-t-2 font-semibold bg-muted/30">
                <TableCell>Totals / Averages</TableCell>
                <TableCell className="text-right">
                  {formatCurrency(totalRevenue)}
                </TableCell>
                <TableCell className="text-right">
                  {Math.round(
                    monthlyRevenue.reduce((s, d) => s + d.users, 0) /
                      monthlyRevenue.length
                  ).toLocaleString()}{" "}
                  avg
                </TableCell>
                <TableCell className="text-right">
                  {monthlyRevenue
                    .reduce((s, d) => s + d.subscriptions, 0)
                    .toLocaleString()}
                </TableCell>
                <TableCell className="text-right">
                  {formatCurrency(averageMRR / (totalUsers / monthlyRevenue.length))}
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
