import { useState } from "react";
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  Users,
  ShoppingCart,
  Activity,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { cn, formatCurrency, formatNumber, formatPercentage } from "@/lib/utils";
import { revenueData, weeklyData, recentTransactions, activityFeed } from "@/lib/data";

const stats = [
  {
    label: "Total Revenue",
    value: 1_038_000,
    change: 18.2,
    icon: DollarSign,
    format: "currency",
    color: "text-primary",
    bg: "bg-primary/10",
  },
  {
    label: "Active Users",
    value: 24_819,
    change: 12.5,
    icon: Users,
    format: "number",
    color: "text-blue-500",
    bg: "bg-blue-500/10",
  },
  {
    label: "Total Orders",
    value: 8_342,
    change: -3.1,
    icon: ShoppingCart,
    format: "number",
    color: "text-emerald-500",
    bg: "bg-emerald-500/10",
  },
  {
    label: "Conversion Rate",
    value: 4.28,
    change: 0.8,
    icon: Activity,
    format: "percent",
    color: "text-amber-500",
    bg: "bg-amber-500/10",
  },
];

const CustomTooltip = ({ active, payload, label }: {
  active?: boolean;
  payload?: Array<{ name: string; value: number; color: string }>;
  label?: string;
}) => {
  if (active && payload && payload.length) {
    return (
      <div className="rounded-xl border border-border bg-popover p-3 shadow-xl">
        <p className="mb-2 text-xs font-semibold text-muted-foreground">{label}</p>
        {payload.map((p) => (
          <div key={p.name} className="flex items-center gap-2 text-sm">
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: p.color }}
            />
            <span className="text-muted-foreground capitalize">{p.name}:</span>
            <span className="font-semibold">{formatCurrency(p.value)}</span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

const BarCustomTooltip = ({ active, payload, label }: {
  active?: boolean;
  payload?: Array<{ name: string; value: number; color: string }>;
  label?: string;
}) => {
  if (active && payload && payload.length) {
    return (
      <div className="rounded-xl border border-border bg-popover p-3 shadow-xl">
        <p className="mb-2 text-xs font-semibold text-muted-foreground">{label}</p>
        {payload.map((p) => (
          <div key={p.name} className="flex items-center gap-2 text-sm">
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: p.color }}
            />
            <span className="text-muted-foreground capitalize">{p.name}:</span>
            <span className="font-semibold">{formatNumber(p.value)}</span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

const statusConfig = {
  completed: { label: "Completed", variant: "success" as const },
  pending: { label: "Pending", variant: "warning" as const },
  failed: { label: "Failed", variant: "destructive" as const },
};

const activityTypeConfig = {
  success: "bg-emerald-500/15 text-emerald-500",
  info: "bg-blue-500/15 text-blue-500",
  warning: "bg-amber-500/15 text-amber-500",
};

export default function Dashboard() {
  const [period, setPeriod] = useState("year");

  const chartData = period === "week" ? weeklyData.map((d) => ({
    month: d.day,
    revenue: d.sessions * 150,
    expenses: d.sessions * 80,
    profit: d.sessions * 70,
  })) : revenueData;

  return (
    <div className="space-y-6 p-6">
      {/* Stats row */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat, i) => {
          const isPositive = stat.change >= 0;
          const formattedValue =
            stat.format === "currency"
              ? formatCurrency(stat.value)
              : stat.format === "percent"
              ? `${stat.value.toFixed(2)}%`
              : formatNumber(stat.value);

          return (
            <Card
              key={i}
              className="stat-card-hover relative overflow-hidden"
              style={{ animationDelay: `${i * 60}ms` }}
            >
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">
                      {stat.label}
                    </p>
                    <p className="mt-2 text-2xl font-bold tracking-tight">
                      {formattedValue}
                    </p>
                    <div className="mt-2 flex items-center gap-1">
                      {isPositive ? (
                        <TrendingUp className="h-3.5 w-3.5 text-emerald-500" />
                      ) : (
                        <TrendingDown className="h-3.5 w-3.5 text-rose-500" />
                      )}
                      <span
                        className={cn(
                          "text-xs font-semibold",
                          isPositive ? "text-emerald-500" : "text-rose-500"
                        )}
                      >
                        {formatPercentage(stat.change)}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        vs last month
                      </span>
                    </div>
                  </div>
                  <div className={cn("rounded-xl p-3", stat.bg)}>
                    <stat.icon className={cn("h-5 w-5", stat.color)} />
                  </div>
                </div>
              </CardContent>
              {/* Subtle gradient accent */}
              <div
                className="absolute bottom-0 left-0 right-0 h-0.5 opacity-50"
                style={{
                  background: `linear-gradient(to right, transparent, currentColor, transparent)`,
                }}
              />
            </Card>
          );
        })}
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        {/* Revenue chart */}
        <Card className="xl:col-span-2">
          <CardHeader className="flex flex-row items-start justify-between pb-4">
            <div>
              <CardTitle className="text-base font-semibold">
                Revenue Overview
              </CardTitle>
              <CardDescription className="mt-0.5">
                Monthly revenue, expenses & profit
              </CardDescription>
            </div>
            <Tabs
              value={period}
              onValueChange={setPeriod}
              className="h-auto"
            >
              <TabsList className="h-8 text-xs">
                <TabsTrigger value="week" className="h-6 px-2.5 text-xs">
                  Week
                </TabsTrigger>
                <TabsTrigger value="year" className="h-6 px-2.5 text-xs">
                  Year
                </TabsTrigger>
              </TabsList>
            </Tabs>
          </CardHeader>
          <CardContent className="pb-4">
            <ResponsiveContainer width="100%" height={260}>
              <AreaChart data={chartData} margin={{ top: 0, right: 0, bottom: 0, left: -20 }}>
                <defs>
                  <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(263 70% 62%)" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="hsl(263 70% 62%)" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="profGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(160 84% 45%)" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="hsl(160 84% 45%)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                <XAxis
                  dataKey="month"
                  tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`}
                />
                <Tooltip content={<CustomTooltip />} />
                <Legend
                  iconType="circle"
                  iconSize={8}
                  wrapperStyle={{ fontSize: "12px", paddingTop: "16px" }}
                />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="hsl(263 70% 62%)"
                  strokeWidth={2}
                  fill="url(#revGrad)"
                  name="Revenue"
                />
                <Area
                  type="monotone"
                  dataKey="profit"
                  stroke="hsl(160 84% 45%)"
                  strokeWidth={2}
                  fill="url(#profGrad)"
                  name="Profit"
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Activity feed */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-semibold">
              Recent Activity
            </CardTitle>
            <CardDescription>Latest events across your workspace</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 pb-4">
            {activityFeed.map((item) => (
              <div key={item.id} className="flex gap-3">
                <Avatar className="h-8 w-8 shrink-0">
                  <AvatarFallback
                    className={cn(
                      "text-xs font-semibold",
                      activityTypeConfig[item.type as keyof typeof activityTypeConfig]
                    )}
                  >
                    {item.initials}
                  </AvatarFallback>
                </Avatar>
                <div className="min-w-0 flex-1">
                  <p className="text-xs leading-relaxed">
                    <span className="font-semibold">{item.user}</span>{" "}
                    <span className="text-muted-foreground">{item.action}</span>{" "}
                    <span className="font-medium text-primary">
                      {item.target}
                    </span>
                  </p>
                  <p className="mt-0.5 text-[11px] text-muted-foreground">
                    {item.time}
                  </p>
                </div>
              </div>
            ))}
            <Button
              variant="ghost"
              size="sm"
              className="w-full text-xs text-muted-foreground"
            >
              View all activity
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Weekly sessions + Transactions */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        {/* Bar chart */}
        <Card>
          <CardHeader className="pb-4">
            <CardTitle className="text-base font-semibold">
              Weekly Sessions
            </CardTitle>
            <CardDescription>Sessions and conversions this week</CardDescription>
          </CardHeader>
          <CardContent className="pb-4">
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={weeklyData} margin={{ top: 0, right: 0, bottom: 0, left: -20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                <XAxis
                  dataKey="day"
                  tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip content={<BarCustomTooltip />} />
                <Bar dataKey="sessions" fill="hsl(263 70% 62%)" radius={[4, 4, 0, 0]} name="Sessions" />
                <Bar dataKey="conversions" fill="hsl(160 84% 45%)" radius={[4, 4, 0, 0]} name="Conversions" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Transactions */}
        <Card className="xl:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between pb-3">
            <div>
              <CardTitle className="text-base font-semibold">
                Recent Transactions
              </CardTitle>
              <CardDescription>Latest financial activity</CardDescription>
            </div>
            <Button variant="ghost" size="sm" className="text-xs gap-1">
              View all <ArrowUpRight className="h-3 w-3" />
            </Button>
          </CardHeader>
          <CardContent className="pb-4">
            <div className="space-y-3">
              {recentTransactions.slice(0, 5).map((tx) => {
                const status = statusConfig[tx.status as keyof typeof statusConfig];
                const isPositive = tx.amount > 0;
                return (
                  <div
                    key={tx.id}
                    className="flex items-center gap-3 rounded-lg p-2 transition-colors hover:bg-muted/40"
                  >
                    <Avatar className="h-9 w-9 shrink-0">
                      <AvatarFallback className="bg-primary/10 text-primary text-xs font-semibold">
                        {tx.avatar}
                      </AvatarFallback>
                    </Avatar>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium">{tx.name}</p>
                      <p className="truncate text-xs text-muted-foreground">
                        {tx.email}
                      </p>
                    </div>
                    <div className="text-right">
                      <p
                        className={cn(
                          "text-sm font-semibold",
                          isPositive ? "text-emerald-500" : "text-rose-500"
                        )}
                      >
                        {isPositive ? "+" : ""}
                        {formatCurrency(tx.amount)}
                      </p>
                      <Badge variant={status.variant} className="mt-0.5 text-[10px]">
                        {status.label}
                      </Badge>
                    </div>
                    <div className="hidden sm:flex items-center justify-center">
                      {isPositive ? (
                        <ArrowUpRight className="h-4 w-4 text-emerald-500" />
                      ) : (
                        <ArrowDownRight className="h-4 w-4 text-rose-500" />
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
