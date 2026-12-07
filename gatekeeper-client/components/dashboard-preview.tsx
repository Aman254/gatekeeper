
"use client";

import { Activity } from "lucide-react";
import Container from "./container";

const services = [
  "API Gateway",
  "Authentication",
  "Rate Limiter",
  "Routing Engine",
];

const requests = [
  ["GET", "/api/v1/users", "200 OK", "24ms"],
  ["POST", "/api/v1/auth/login", "200 OK", "56ms"],
  ["GET", "/api/v1/products", "200 OK", "31ms"],
];

const stats = [
  { label: "Requests", value: "2.4M", change: "+12.8%" },
  { label: "Success rate", value: "99.98%", change: "+0.04%" },
  { label: "Avg. latency", value: "42ms", change: "-8.2%" },
  { label: "Active routes", value: "128", change: "+6" },
];

const traffic = [
  28, 35, 31, 45, 38, 54, 46, 62, 51, 69, 58, 77,
  64, 83, 72, 91, 70, 85, 66, 79, 61, 88, 74, 96,
];

export default function DashboardPreview() {
  return (
    <section id="dashboard" className="border-t">
  
      <Container className="border-x pb-10 pt-10">
        <div className="flex justify-center">
          <div className="w-full max-w-6xl overflow-hidden rounded-lg border border-border bg-card">

            {/* Dashboard Header */}
            <div className="flex h-12 items-center justify-between border-b border-border px-4">
              <div className="flex items-center gap-2">
                <Activity size={15} className="text-muted-foreground" />
                <span className="text-[13px] font-medium">
                  Gateway overview
                </span>
              </div>

              <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
                <span className="size-1.5 rounded-full bg-green-500" />
                All systems operational
              </div>
            </div>

            {/* Metrics */}
            <div className="grid grid-cols-2 divide-x divide-y divide-border sm:grid-cols-4 sm:divide-y-0">
              {stats.map((stat) => (
                <div key={stat.label} className="p-4">
                  <p className="text-[11px] text-muted-foreground">
                    {stat.label}
                  </p>

                  <div className="mt-2 flex items-baseline gap-2">
                    <span className="text-2xl font-semibold tracking-tight">
                      {stat.value}
                    </span>
                    <span className="text-[10px] text-green-600">
                      {stat.change}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="grid border-t border-border lg:grid-cols-[1fr_280px]">

              {/* Graph */}
              <div className="border-b border-border p-4 lg:border-b-0 lg:border-r">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-[13px] font-medium">
                      Request volume
                    </h3>
                    <p className="mt-1 text-[11px] text-muted-foreground">
                      Traffic across all API routes
                    </p>
                  </div>

                  <span className="rounded border border-border px-2 py-1 text-[10px] text-muted-foreground">
                    Last 24 hours
                  </span>
                </div>

                <div className="mt-5 flex h-36 items-end gap-1">
                  {traffic.map((height, index) => (
                    <div
                      key={index}
                      className="flex-1 rounded-t-xs bg-chart-1/80 transition-colors hover:bg-chart-1"
                      style={{ height: `${height}%` }}
                    />
                  ))}
                </div>

                <div className="mt-3 flex justify-between text-[10px] text-muted-foreground">
                  <span>12 AM</span>
                  <span>6 AM</span>
                  <span>12 PM</span>
                  <span>6 PM</span>
                  <span>Now</span>
                </div>
              </div>

              {/* Services */}
              <div className="p-4">
                <h3 className="text-[13px] font-medium">Services</h3>
                <p className="mt-1 text-[11px] text-muted-foreground">
                  Gateway components
                </p>

                <div className="mt-5 space-y-4">
                  {services.map((service) => (
                    <div
                      key={service}
                      className="flex items-center justify-between"
                    >
                      <span className="text-[12px] text-muted-foreground">
                        {service}
                      </span>

                      <span className="flex items-center gap-1.5 text-[10px] text-green-600">
                        <span className="size-1.5 rounded-full bg-green-500" />
                        Healthy
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Recent Requests */}
            <div className="border-t border-border">
              <div className="flex items-center justify-between px-4 py-3">
                <span className="text-[12px] font-medium">
                  Recent requests
                </span>

                <a
                  href="#"
                  className="text-[11px] text-primary transition-colors hover:opacity-80"
                >
                  View all →
                </a>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-[11px]">
                  <thead className="border-y border-border bg-muted text-muted-foreground">
                    <tr>
                      <th className="px-4 py-2 font-medium">Method</th>
                      <th className="px-4 py-2 font-medium">Endpoint</th>
                      <th className="px-4 py-2 font-medium">Status</th>
                      <th className="px-4 py-2 font-medium">Latency</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-border">
                    {requests.map((row) => (
                      <tr key={row[1]} className="text-muted-foreground">
                        <td className="px-4 py-3 font-mono text-primary">
                          {row[0]}
                        </td>
                        <td className="px-4 py-3 font-mono">{row[1]}</td>
                        <td className="px-4 py-3 text-green-600">{row[2]}</td>
                        <td className="px-4 py-3">{row[3]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
        

        <p className="mt-3 text-center text-[11px] text-muted-foreground">
          Illustrative dashboard preview · Sample metrics
        </p>
    
      </Container>

    </section>
  );
}
