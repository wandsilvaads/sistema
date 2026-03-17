import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  RadialBarChart,
  RadialBar,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { revenueData, channelData, weeklyData } from "@/lib/data";
import { formatCurrency, formatNumber } from "@/lib/utils";

const retentionData = [
  { month: "Jan", d1: 85, d7: 62, d30: 41 },
  { month: "Feb", d1: 88, d7: 65, d30: 44 },
  { month: "Mar", d1: 82, d7: 58, d30: 38 },
  { month: "Apr", d1: 91, d7: 70, d30: 48 },
  { month: "May", d1: 87, d7: 68, d30: 46 },
  { month: "Jun", d1: 93, d7: 72, d30: 51 },
];

const deviceData = [
  { name: "Desktop", value: 52, fill: "hsl(263 70% 62%)" },
  { name: "Mobile", value: 34, fill: "hsl(221 83% 65%)" },
  { name: "Tablet", value: 14, fill: "hsl(160 84% 45%)" },
];

const radialData = [
  { name: "Conversion", value: 68, fill: "hsl(263 70% 62%)" },
  { name: "Retention", value: 45, fill: "hsl(221 83% 65%)" },
  { name: "Satisfaction", value: 82, fill: "hsl(160 84% 45%)" },
  { name: "NPS", value: 74, fill: "hsl(38 92% 56%)" },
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
            <span className="h-2 w-2 rounded-full" style={{ backgroundColor: p.color }} />
            <span className="text-muted-foreground">{p.name}:</span>
            <span className="font-semibold">{p.value}%</span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

const PieTooltip = ({ active, payload }: {
  active?: boolean;
  payload?: Array<{ name: string; value: number; payload: { fill: string } }>;
}) => {
  if (active && payload && payload.length) {
    return (
      <div className="rounded-xl border border-border bg-popover p-3 shadow-xl">
        <div className="flex items-center gap-2 text-sm">
          <span className="h-2 w-2 rounded-full" style={{ backgroundColor: payload[0].payload.fill }} />
          <span className="font-medium">{payload[0].name}:</span>
          <span className="font-semibold">{payload[0].value}%</span>
        </div>
      </div>
    );
  }
  return null;
};

export default function Analytics() {
  const kpiCards = [
    { label: "Avg. Session Duration", value: "4m 32s", change: "+8.2%", positive: true },
    { label: "Bounce Rate", value: "32.4%", change: "-5.1%", positive: true },
    { label: "Pages per Session", value: "6.8", change: "+12.3%", positive: true },
    { label: "New vs Returning", value: "61 / 39", change: "+2.5%", positive: true },
  ];

  return (
    <div className="space-y-6 p-6">
      {/* KPI row */}
      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        {kpiCards.map((card, i) => (
          <Card key={i} className="stat-card-hover">
            <CardContent className="p-5">
              <p className="text-xs font-medium text-muted-foreground">{card.label}</p>
              <p className="mt-2 text-2xl font-bold tracking-tight">{card.value}</p>
              <Badge
                variant={card.positive ? "success" : "destructive"}
                className="mt-2 text-[10px]"
              >
                {card.change} vs last period
              </Badge>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Revenue trend */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <Card>
          <CardHeader className="pb-4">
            <CardTitle className="text-base font-semibold">Revenue Trend</CardTitle>
            <CardDescription>12-month financial overview</CardDescription>
          </CardHeader>
          <CardContent className="pb-4">
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={revenueData} margin={{ top: 0, right: 0, bottom: 0, left: -20 }}>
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
                <Tooltip
                  contentStyle={{
                    background: "hsl(var(--popover))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "12px",
                    fontSize: "12px",
                  }}
                  formatter={(value: number) => [formatCurrency(value)]}
                />
                <Legend
                  iconType="circle"
                  iconSize={8}
                  wrapperStyle={{ fontSize: "12px", paddingTop: "16px" }}
                />
                <Line
                  type="monotone"
                  dataKey="revenue"
                  stroke="hsl(263 70% 62%)"
                  strokeWidth={2.5}
                  dot={false}
                  activeDot={{ r: 5 }}
                  name="Revenue"
                />
                <Line
                  type="monotone"
                  dataKey="expenses"
                  stroke="hsl(350 89% 65%)"
                  strokeWidth={2}
                  dot={false}
                  strokeDasharray="5 5"
                  name="Expenses"
                />
                <Line
                  type="monotone"
                  dataKey="profit"
                  stroke="hsl(160 84% 45%)"
                  strokeWidth={2}
                  dot={false}
                  activeDot={{ r: 5 }}
                  name="Profit"
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Retention */}
        <Card>
          <CardHeader className="pb-4">
            <CardTitle className="text-base font-semibold">User Retention</CardTitle>
            <CardDescription>Day 1, Day 7, Day 30 retention rates</CardDescription>
          </CardHeader>
          <CardContent className="pb-4">
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={retentionData} margin={{ top: 0, right: 0, bottom: 0, left: -20 }}>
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
                  tickFormatter={(v) => `${v}%`}
                  domain={[0, 100]}
                />
                <Tooltip content={<CustomTooltip />} />
                <Legend
                  iconType="circle"
                  iconSize={8}
                  wrapperStyle={{ fontSize: "12px", paddingTop: "16px" }}
                />
                <Line type="monotone" dataKey="d1" stroke="hsl(263 70% 62%)" strokeWidth={2.5} dot={false} activeDot={{ r: 5 }} name="Day 1" />
                <Line type="monotone" dataKey="d7" stroke="hsl(221 83% 65%)" strokeWidth={2} dot={false} activeDot={{ r: 5 }} name="Day 7" />
                <Line type="monotone" dataKey="d30" stroke="hsl(160 84% 45%)" strokeWidth={2} dot={false} activeDot={{ r: 5 }} name="Day 30" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Bottom row */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        {/* Channel breakdown */}
        <Card>
          <CardHeader className="pb-4">
            <CardTitle className="text-base font-semibold">Traffic Channels</CardTitle>
            <CardDescription>Source distribution</CardDescription>
          </CardHeader>
          <CardContent className="pb-4">
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={channelData}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={80}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {channelData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} stroke="transparent" />
                  ))}
                </Pie>
                <Tooltip content={<PieTooltip />} />
              </PieChart>
            </ResponsiveContainer>
            <div className="mt-2 space-y-2">
              {channelData.map((channel) => (
                <div key={channel.name} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: channel.color }}
                    />
                    <span className="text-muted-foreground">{channel.name}</span>
                  </div>
                  <span className="font-semibold">{channel.value}%</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Device split */}
        <Card>
          <CardHeader className="pb-4">
            <CardTitle className="text-base font-semibold">Device Breakdown</CardTitle>
            <CardDescription>Sessions by device type</CardDescription>
          </CardHeader>
          <CardContent className="pb-4">
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={deviceData} layout="vertical" margin={{ top: 0, right: 10, bottom: 0, left: 10 }}>
                <XAxis
                  type="number"
                  tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v) => `${v}%`}
                />
                <YAxis
                  dataKey="name"
                  type="category"
                  tick={{ fontSize: 12, fill: "hsl(var(--foreground))" }}
                  axisLine={false}
                  tickLine={false}
                  width={60}
                />
                <Tooltip
                  contentStyle={{
                    background: "hsl(var(--popover))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "12px",
                    fontSize: "12px",
                  }}
                  formatter={(v: number) => [`${v}%`]}
                />
                <Bar dataKey="value" radius={[0, 6, 6, 0]} name="Share">
                  {deviceData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Radial KPIs */}
        <Card>
          <CardHeader className="pb-4">
            <CardTitle className="text-base font-semibold">Performance KPIs</CardTitle>
            <CardDescription>Core metrics at a glance</CardDescription>
          </CardHeader>
          <CardContent className="pb-4">
            <ResponsiveContainer width="100%" height={200}>
              <RadialBarChart
                cx="50%"
                cy="50%"
                innerRadius={20}
                outerRadius={85}
                data={radialData}
                startAngle={180}
                endAngle={0}
              >
                <RadialBar dataKey="value" cornerRadius={4} background={{ fill: "hsl(var(--muted))" }} />
                <Tooltip
                  contentStyle={{
                    background: "hsl(var(--popover))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "12px",
                    fontSize: "12px",
                  }}
                  formatter={(v: number) => [`${v}%`]}
                />
              </RadialBarChart>
            </ResponsiveContainer>
            <div className="mt-2 grid grid-cols-2 gap-2">
              {radialData.map((item) => (
                <div key={item.name} className="flex items-center gap-1.5 text-xs">
                  <span className="h-2 w-2 rounded-full" style={{ backgroundColor: item.fill }} />
                  <span className="text-muted-foreground">{item.name}</span>
                  <span className="ml-auto font-semibold">{item.value}%</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Weekly sessions bar chart */}
      <Card>
        <CardHeader className="pb-4">
          <CardTitle className="text-base font-semibold">Weekly Performance</CardTitle>
          <CardDescription>Sessions and conversions by day of week</CardDescription>
        </CardHeader>
        <CardContent className="pb-4">
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={weeklyData} margin={{ top: 0, right: 0, bottom: 0, left: -20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
              <XAxis
                dataKey="day"
                tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                contentStyle={{
                  background: "hsl(var(--popover))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "12px",
                  fontSize: "12px",
                }}
                formatter={(v: number) => [formatNumber(v)]}
              />
              <Legend
                iconType="circle"
                iconSize={8}
                wrapperStyle={{ fontSize: "12px", paddingTop: "16px" }}
              />
              <Bar dataKey="sessions" fill="hsl(263 70% 62%)" radius={[4, 4, 0, 0]} name="Sessions" />
              <Bar dataKey="conversions" fill="hsl(160 84% 45%)" radius={[4, 4, 0, 0]} name="Conversions" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}
