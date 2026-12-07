
import {
  ShieldCheck,
  Route,
  Gauge,
  Activity,
} from "lucide-react";

import Container from "./container";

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

export default function Features() {
  return (
    <section id="features" className="border-t border-border">
      <Container className="border-x">
        <div className="py-16">
          {/* Section Heading */}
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

          {/* Features Grid */}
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
      </Container>
    </section>
  );
}
