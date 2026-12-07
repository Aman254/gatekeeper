"use client";

import {
  Activity,
  ArrowDownRight,
  ArrowUpRight,
  Clock3,
  Globe,
  MoreHorizontal,
  ShieldCheck,
  Zap,
} from "lucide-react";

import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const traffic = [
  { time: "00:00", requests: 2400 },
  { time: "04:00", requests: 3200 },
  { time: "08:00", requests: 2800 },
  { time: "10:00", requests: 5100 },
  { time: "12:00", requests: 4300 },
  { time: "14:00", requests: 6800 },
  { time: "16:00", requests: 5900 },
  { time: "18:00", requests: 8200 },
  { time: "20:00", requests: 7100 },
  { time: "23:00", requests: 9500 },
];

const stats = [
  {
    label: "Total requests",
    value: "2.4M",
    change: "+12.8%",
    icon: Activity,
  },
  {
    label: "Success rate",
    value: "99.98%",
    change: "+0.04%",
    icon: ShieldCheck,
  },
  {
    label: "Avg. latency",
    value: "42ms",
    change: "-8.2%",
    icon: Clock3,
  },
  {
    label: "Active routes",
    value: "128",
    change: "+6",
    icon: Globe,
  },
];

export default function DashboardPreview() {
  return (
    <section id="dashboard" className="px-4 pb-24 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="rounded-2xl border border-zinc-200 bg-white p-3 shadow-2xl shadow-zinc-200/70 sm:p-5">
          {/* Dashboard header */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-100 pb-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white">
                <ShieldCheck size={22} />
              </div>

              <div>
                <h3 className="text-sm font-semibold text-zinc-900">
                  Gatekeeper Console
                </h3>
                <p className="text-xs text-zinc-400">
                  API infrastructure overview
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 rounded-full bg-green-50 px-3 py-1.5 text-xs font-medium text-green-700">
              <span className="h-2 w-2 rounded-full bg-green-500" />
              All systems operational
            </div>
          </div>

          {/* Dashboard stats */}
          <div className="grid grid-cols-2 gap-3 py-5 lg:grid-cols-4">
            {stats.map((stat) => {
              const Icon = stat.icon;

              return (
                <div
                  key={stat.label}
                  className="rounded-xl border border-zinc-100 p-4 transition hover:border-blue-200"
                >
                  <div className="flex items-center justify-between">
                    <p className="text-xs text-zinc-500">
                      {stat.label}
                    </p>
                    <Icon size={16} className="text-blue-600" />
                  </div>

                  <h3 className="mt-3 text-2xl font-semibold tracking-tight text-zinc-950">
                    {stat.value}
                  </h3>

                  <p className="mt-2 flex items-center gap-1 text-xs font-medium text-green-600">
                    <ArrowUpRight size={13} />
                    {stat.change}
                    <span className="font-normal text-zinc-400">
                      vs last period
                    </span>
                  </p>
                </div>
              );
            })}
          </div>

          {/* Chart */}
          <div className="grid gap-4 lg:grid-cols-[1fr_260px]">
            <div className="rounded-xl border border-zinc-100 p-4">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-semibold text-zinc-900">
                    API Traffic
                  </h3>
                  <p className="mt-1 text-xs text-zinc-400">
                    Request volume over time
                  </p>
                </div>

                <button className="rounded-lg border border-zinc-200 px-3 py-1.5 text-xs text-zinc-600">
                  Last 24 hours
                </button>
              </div>

              <div className="h-[230px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={traffic}>
                    <defs>
                      <linearGradient
                        id="trafficGradient"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="0%"
                          stopColor="#2563eb"
                          stopOpacity={0.2}
                        />
                        <stop
                          offset="100%"
                          stopColor="#2563eb"
                          stopOpacity={0}
                        />
                      </linearGradient>
                    </defs>

                    <CartesianGrid
                      strokeDasharray="3 3"
                      vertical={false}
                      stroke="#f1f1f1"
                    />

                    <XAxis
                      dataKey="time"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fontSize: 11, fill: "#a1a1aa" }}
                    />

                    <YAxis
                      axisLine={false}
                      tickLine={false}
                      tick={{ fontSize: 11, fill: "#a1a1aa" }}
                      tickFormatter={(v) => `${v / 1000}k`}
                    />

                    <Tooltip />

                    <Area
                      type="monotone"
                      dataKey="requests"
                      stroke="#2563eb"
                      strokeWidth={2.5}
                      fill="url(#trafficGradient)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Right panel */}
            <div className="rounded-xl border border-zinc-100 p-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold">Gateway health</h3>
                <MoreHorizontal size={18} className="text-zinc-400" />
              </div>

              <div className="mt-6 flex flex-col gap-6">
                {[
                  { name: "API Gateway", status: "Operational" },
                  { name: "Auth Service", status: "Operational" },
                  { name: "Rate Limiter", status: "Operational" },
                  { name: "Routing Engine", status: "Operational" },
                ].map((item) => (
                  <div
                    key={item.name}
                    className="flex items-center justify-between gap-2"
                  >
                    <div className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-green-500" />
                      <span className="text-xs text-zinc-600">
                        {item.name}
                      </span>
                    </div>

                    <span className="text-[10px] text-green-600">
                      {item.status}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-8 rounded-xl bg-blue-50 p-4">
                <div className="flex items-center gap-2 text-blue-700">
                  <Zap size={17} />
                  <span className="text-xs font-semibold">
                    Performance
                  </span>
                </div>

                <p className="mt-3 text-2xl font-semibold text-zinc-900">
                  42ms
                </p>

                <p className="mt-1 text-xs text-zinc-500">
                  Average response time
                </p>
              </div>
            </div>
          </div>

          {/* Requests table */}
          <div className="mt-5 overflow-hidden rounded-xl border border-zinc-100">
            <div className="flex items-center justify-between border-b border-zinc-100 p-4">
              <h3 className="text-sm font-semibold">Recent API requests</h3>
              <span className="text-xs text-blue-600">View all →</span>
            </div>

            <div className="divide-y divide-zinc-100">
              {[
                ["GET", "/api/v1/users", "200", "24ms"],
                ["POST", "/api/v1/auth/login", "200", "56ms"],
                ["GET", "/api/v1/products", "200", "31ms"],
              ].map((request, i) => (
                <div
                  key={i}
                  className="grid grid-cols-[60px_1fr_50px_55px] items-center gap-2 px-4 py-3 text-xs sm:grid-cols-[70px_1fr_70px_70px]"
                >
                  <span className="font-semibold text-blue-600">
                    {request[0]}
                  </span>

                  <span className="truncate font-mono text-zinc-600">
                    {request[1]}
                  </span>

                  <span className="text-green-600">{request[2]}</span>

                  <span className="text-zinc-400">{request[3]}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <p className="mt-5 text-center text-xs text-zinc-400">
          A unified view of your API infrastructure.
        </p>
      </div>
    </section>
  );
}