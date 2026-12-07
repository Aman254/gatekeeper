
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  Route,
  Gauge,
  ChartNoAxesCombined,
  LockKeyhole,
} from "lucide-react";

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

const features = [
  {
    icon: Route,
    title: "Request routing",
    desc: "Route incoming requests to the right backend services.",
  },
  {
    icon: ShieldCheck,
    title: "Authentication",
    desc: "Centralized API authentication and access control.",
  },
  {
    icon: Gauge,
    title: "Rate limiting",
    desc: "Control traffic and protect your backend services.",
  },
  {
    icon: Activity,
    title: "Observability",
    desc: "Monitor latency, traffic and errors in real time.",
  },
];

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

const architecture = [
  {
    title: "API Client",
    sub: "Incoming requests",
    icon: LockKeyhole,
  },
  {
    title: "Gatekeeper",
    sub: "Routing · Security · Limits",
    icon: ShieldCheck,
  },
  {
    title: "Backend services",
    sub: "Your infrastructure",
    icon: ChartNoAxesCombined,
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">

      {/* Navbar */}
      <header className="h-14 border-b border-border">
        <nav className="mx-auto flex h-full max-w-6xl items-center justify-between px-5">
          <a href="#" className="flex items-center gap-2">
            <div className="flex size-7 items-center justify-center rounded-md bg-primary text-primary-foreground">
              <ShieldCheck size={16} />
            </div>

            <span className="text-[15px] font-semibold tracking-tight">
              gatekeeper
            </span>
          </a>

          <div className="hidden items-center gap-6 text-[13px] text-muted-foreground sm:flex">
            <a href="#features" className="transition-colors hover:text-foreground">
              Features
            </a>
            <a href="#dashboard" className="transition-colors hover:text-foreground">
              Dashboard
            </a>
            <a href="#architecture" className="transition-colors hover:text-foreground">
              Architecture
            </a>
            <a href="#docs" className="transition-colors hover:text-foreground">
              Docs
            </a>
          </div>

          <a
            href="#dashboard"
            className="rounded-md bg-primary px-3 py-2 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Get started <span className="ml-1">↗</span>
          </a>
        </nav>
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-6xl px-5 pb-12 pt-20 sm:pt-28">
        <div className="max-w-2xl">
          <div className="mb-5 flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.12em] text-primary">
            <span className="size-1.5 rounded-full bg-primary" />
            API infrastructure
          </div>

          <h1 className="text-[38px] font-semibold leading-[1.13] tracking-[-0.045em] sm:text-[52px]">
            One gateway.
            <br />
            <span className="text-muted-foreground">
              Every API, under control.
            </span>
          </h1>

          <p className="mt-5 max-w-lg text-[14px] leading-7 text-muted-foreground">
            A simple, powerful API gateway to route requests,
            secure endpoints and monitor traffic from one place.
          </p>

          <div className="mt-7 flex items-center gap-3">
            <a
              href="#dashboard"
              className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2.5 text-[13px] font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Get started <ArrowRight size={14} />
            </a>

            <a
              href="#features"
              className="text-[13px] font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              Explore features
            </a>
          </div>
        </div>
      </section>

      {/* Dashboard */}
      <section
        id="dashboard"
        className="mx-auto max-w-6xl px-5 pb-20"
      >
        <div className="overflow-hidden rounded-lg border border-border bg-card">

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
                    className="flex-1 rounded-t-[2px] bg-chart-1/80 transition-colors hover:bg-chart-1"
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
              <h3 className="text-[13px] font-medium">
                Services
              </h3>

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

                      <td className="px-4 py-3 font-mono">
                        {row[1]}
                      </td>

                      <td className="px-4 py-3 text-green-600">
                        {row[2]}
                      </td>

                      <td className="px-4 py-3">
                        {row[3]}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <p className="mt-3 text-center text-[11px] text-muted-foreground">
          Illustrative dashboard preview · Sample metrics
        </p>
      </section>

      {/* Features */}
      <section
        id="features"
        className="border-t border-border"
      >
        <div className="mx-auto max-w-6xl px-5 py-16">
          <div className="max-w-xl">
            <p className="text-[11px] font-medium uppercase tracking-widest text-primary">
              Capabilities
            </p>

            <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
              Everything your APIs need.
            </h2>

            <p className="mt-3 text-[13px] leading-6 text-muted-foreground">
              The essential building blocks for managing and
              securing modern API infrastructure.
            </p>
          </div>

          <div className="mt-10 grid border-l border-t border-border sm:grid-cols-2">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <div
                  key={feature.title}
                  className="border-b border-r border-border p-5 transition-colors hover:bg-accent/40"
                >
                  <Icon size={18} className="text-primary" />

                  <h3 className="mt-4 text-[14px] font-medium">
                    {feature.title}
                  </h3>

                  <p className="mt-2 max-w-sm text-[12px] leading-6 text-muted-foreground">
                    {feature.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Architecture */}
      <section
        id="architecture"
        className="border-t border-border"
      >
        <div className="mx-auto max-w-6xl px-5 py-16">
          <p className="text-[11px] font-medium uppercase tracking-widest text-primary">
            Architecture
          </p>

          <h2 className="mt-3 text-2xl font-semibold tracking-tight">
            A single entry point for your services.
          </h2>

          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-between">
            {architecture.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="flex w-full items-center gap-3"
                >
                  <div
                    className={`flex flex-1 items-center gap-3 rounded-md border p-4 transition-colors ${
                      index === 1
                        ? "border-primary/40 bg-accent/40"
                        : "border-border bg-card"
                    }`}
                  >
                    <Icon
                      size={19}
                      className={
                        index === 1
                          ? "text-primary"
                          : "text-muted-foreground"
                      }
                    />

                    <div>
                      <p className="text-[13px] font-medium">
                        {item.title}
                      </p>

                      <p className="mt-1 text-[10px] text-muted-foreground">
                        {item.sub}
                      </p>
                    </div>
                  </div>

                  {index !== 2 && (
                    <ArrowRight
                      size={15}
                      className="hidden shrink-0 text-muted-foreground sm:block"
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-5 px-5 py-12 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-xl font-semibold tracking-tight">
              Ready to simplify your API infrastructure?
            </h2>

            <p className="mt-2 text-[13px] text-muted-foreground">
              Get started with Gatekeeper.
            </p>
          </div>

          <a
            href="#dashboard"
            className="inline-flex w-fit items-center gap-2 rounded-md bg-primary px-4 py-2.5 text-[12px] font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Get started <ArrowUpRight size={14} />
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer
        id="docs"
        className="border-t border-border"
      >
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-4 px-5 py-6 sm:flex-row sm:items-center">
          <span className="text-[12px] font-semibold">
            gatekeeper.
          </span>

          <p className="text-[11px] text-muted-foreground">
            ©  Gatekeeper. Built for developers.
          </p>

          <div className="flex gap-5 text-[11px] text-muted-foreground">
            <a
              href="#docs"
              className="transition-colors hover:text-foreground"
            >
              Documentation
            </a>

            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-foreground"
            >
              GitHub
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
