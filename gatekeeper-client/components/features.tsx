import {
  ShieldCheck,
  Route,
  Gauge,
  Activity,
  KeyRound,
  BarChart3,
} from "lucide-react";

const features = [
  {
    icon: Route,
    title: "Smart API Routing",
    description:
      "Route incoming requests to the right services with flexible routing rules and centralized management.",
  },
  {
    icon: ShieldCheck,
    title: "Built-in Security",
    description:
      "Protect your APIs with authentication, authorization and request validation.",
  },
  {
    icon: Gauge,
    title: "Rate Limiting",
    description:
      "Control request traffic, prevent abuse and keep your backend services healthy.",
  },
  {
    icon: Activity,
    title: "Real-time Monitoring",
    description:
      "Track request volume, response times, errors and gateway performance.",
  },
  {
    icon: KeyRound,
    title: "Authentication",
    description:
      "Centralize API access management and secure your endpoints.",
  },
  {
    icon: BarChart3,
    title: "Analytics & Insights",
    description:
      "Understand how your APIs are performing through clear and actionable metrics.",
  },
];

export default function Features() {
  return (
    <section id="features" className="border-t border-zinc-100 bg-zinc-50/70 px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-xl">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-600">
            Features
          </span>

          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-zinc-950 sm:text-5xl">
            Everything your APIs need.
            <span className="text-zinc-400"> Nothing they don&apos;t.</span>
          </h2>

          <p className="mt-5 text-sm leading-7 text-zinc-500">
            All the essential tools to manage, protect and
            observe your APIs, without unnecessary complexity.
          </p>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="group rounded-2xl border border-zinc-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-100/50"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white">
                  <Icon size={21} />
                </div>

                <h3 className="mt-6 text-lg font-semibold text-zinc-900">
                  {feature.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-zinc-500">
                  {feature.description}
                </p>

                <div className="mt-6 text-xs font-medium text-blue-600">
                  Learn more →
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}