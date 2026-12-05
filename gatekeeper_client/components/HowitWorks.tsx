
"use client";

import React, { useState } from "react";
import Container from "@/components/container";

const steps = [
  {
    number: "01",
    title: "Create your organization",
    description:
      "Register your organization and create a centralized workspace for your APIs.",
    status: "Organization created",
  },
  {
    number: "02",
    title: "Register your services",
    description:
      "Connect your existing backend services and configure their upstream URLs.",
    status: "Services registered",
  },
  {
    number: "03",
    title: "Configure routes and go live",
    description:
      "Define API routes, attach policies, and expose them through your gateway.",
    status: "Gateway is live",
  },
];

const HowitWorks = () => {
  const [activeStep, setActiveStep] = useState(0);

  const currentStep = steps[activeStep];

  return (
    <section className="bg-white py-24">
      <Container
        maxWidth="6xl"
        className="border-x border-neutral-200 px-6"
      >
        {/* Section Heading */}
        <div className="mb-14 max-w-2xl">
          <span className="mb-3 inline-flex items-center gap-2 text-sm font-medium text-blue-600">
            <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
            HOW IT WORKS
          </span>

          <h2 className="text-3xl font-semibold tracking-tight text-[#26262B] sm:text-4xl">
            From setup to live traffic.
            <span className="text-neutral-400">
              {" "}Three simple steps.
            </span>
          </h2>

          <p className="mt-4 max-w-xl text-base leading-7 text-neutral-500">
            Get your API gateway up and running without
            unnecessary complexity. Everything starts
            with three simple steps.
          </p>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-[1.2fr_0.8fr]">

          {/* LEFT - Dashboard Preview */}
          <div className="min-w-0">
            <div className="overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-[0_8px_40px_rgba(0,0,0,0.04)]">

              {/* Dashboard Header */}
              <div className="flex items-center justify-between border-b border-neutral-200 px-5 py-4">
                <div className="flex items-center gap-2">
                  <div className="flex h-7 w-7 items-center justify-center rounded-md bg-blue-600 text-xs font-bold text-white">
                    G
                  </div>
                  <span className="text-sm font-semibold text-[#26262B]">
                    GateKeeper
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  <span className="text-xs text-neutral-500">
                    Workspace
                  </span>
                </div>
              </div>

              {/* Dashboard Body */}
              <div className="bg-neutral-50/70 p-5 sm:p-7">

                {/* Breadcrumb */}
                <div className="mb-6 flex items-center gap-2 text-xs text-neutral-400">
                  <span>Dashboard</span>
                  <span>/</span>
                  <span className="text-neutral-700">
                    {activeStep === 0
                      ? "Organization"
                      : activeStep === 1
                      ? "Services"
                      : "Routes"}
                  </span>
                </div>

                {/* Dynamic Dashboard Content */}
                <div className="rounded-lg border border-neutral-200 bg-white p-5 shadow-sm sm:p-6">

                  <div className="mb-6 flex items-start justify-between">
                    <div>
                      <p className="text-xs font-medium text-neutral-400">
                        STEP {currentStep.number}
                      </p>

                      <h3 className="mt-1 text-lg font-semibold text-[#26262B]">
                        {activeStep === 0
                          ? "Create workspace"
                          : activeStep === 1
                          ? "Register services"
                          : "Configure routes"}
                      </h3>

                      <p className="mt-1 text-xs text-neutral-500">
                        {currentStep.status}
                      </p>
                    </div>

                    <span className="rounded-md bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-600">
                      {currentStep.number} / 03
                    </span>
                  </div>

                  {/* Step 01 Preview */}
                  {activeStep === 0 && (
                    <div className="space-y-4">
                      <div>
                        <label className="mb-1.5 block text-xs font-medium text-neutral-600">
                          Organization name
                        </label>
                        <div className="rounded-md border border-neutral-200 px-3 py-2.5 text-sm text-[#26262B]">
                          Acme Technologies
                        </div>
                      </div>

                      <div>
                        <label className="mb-1.5 block text-xs font-medium text-neutral-600">
                          Workspace URL
                        </label>
                        <div className="rounded-md border border-neutral-200 px-3 py-2.5 text-sm text-neutral-500">
                          acme.gatekeeper.dev
                        </div>
                      </div>

                      <div className="flex items-center justify-between rounded-md bg-blue-50/70 p-3">
                        <div>
                          <p className="text-xs font-medium text-blue-900">
                            Organization workspace
                          </p>
                          <p className="mt-0.5 text-[11px] text-blue-600">
                            Ready to configure
                          </p>
                        </div>
                        <span className="text-lg text-blue-600">✓</span>
                      </div>
                    </div>
                  )}

                  {/* Step 02 Preview */}
                  {activeStep === 1 && (
                    <div className="space-y-3">
                      {[
                        ["User Service", "https://users.api.dev"],
                        ["Payment Service", "https://payments.api.dev"],
                        ["Auth Service", "https://auth.api.dev"],
                      ].map(([name, url]) => (
                        <div
                          key={name}
                          className="flex items-center justify-between gap-3 rounded-md border border-neutral-200 p-3"
                        >
                          <div className="min-w-0">
                            <p className="text-xs font-medium text-[#26262B]">
                              {name}
                            </p>
                            <p className="mt-1 truncate text-[11px] text-neutral-400">
                              {url}
                            </p>
                          </div>
                          <span className="shrink-0 rounded-full bg-emerald-50 px-2 py-1 text-[10px] font-medium text-emerald-600">
                            Connected
                          </span>
                        </div>
                      ))}

                      <div className="flex items-center justify-center rounded-md border border-dashed border-neutral-300 py-3 text-xs font-medium text-blue-600">
                        + Register another service
                      </div>
                    </div>
                  )}

                  {/* Step 03 Preview */}
                  {activeStep === 2 && (
                    <div className="space-y-3">
                      {[
                        ["GET", "/api/users"],
                        ["POST", "/api/payments"],
                        ["GET", "/api/auth"],
                      ].map(([method, route]) => (
                        <div
                          key={route}
                          className="flex items-center gap-3 rounded-md border border-neutral-200 p-3"
                        >
                          <span className="w-10 rounded bg-blue-50 px-1.5 py-1 text-center text-[10px] font-semibold text-blue-600">
                            {method}
                          </span>
                          <span className="flex-1 text-xs font-medium text-[#26262B]">
                            {route}
                          </span>
                          <span className="h-2 w-2 rounded-full bg-emerald-500" />
                        </div>
                      ))}

                      <div className="flex items-center gap-2 rounded-md bg-emerald-50 p-3">
                        <span className="text-emerald-600">✓</span>
                        <span className="text-xs font-medium text-emerald-700">
                          Gateway successfully deployed
                        </span>
                      </div>
                    </div>
                  )}

                  {/* Dashboard Footer */}
                  <div className="mt-6 flex items-center justify-between border-t border-neutral-100 pt-4">
                    <span className="text-[11px] text-neutral-400">
                      GateKeeper Dashboard
                    </span>
                    <span className="text-[11px] font-medium text-blue-600">
                      Live Preview
                    </span>
                  </div>
                </div>

                {/* Bottom Stats */}
                <div className="mt-4 grid grid-cols-3 gap-3">
                  {[
                    ["01", "Workspace"],
                    ["03", "Services"],
                    ["03", "Routes"],
                  ].map(([value, label]) => (
                    <div
                      key={label}
                      className="rounded-lg border border-neutral-200 bg-white p-3"
                    >
                      <p className="text-lg font-semibold text-[#26262B]">
                        {value}
                      </p>
                      <p className="mt-0.5 text-[10px] text-neutral-400">
                        {label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT - Three Steps */}
          <div className="flex flex-col">

            {steps.map((step, index) => {
              const isActive = activeStep === index;

              return (
                <button
                  key={step.number}
                  onClick={() => setActiveStep(index)}
                  className={`group relative flex w-full cursor-pointer gap-5 rounded-xl p-5 text-left transition-all duration-200 ${
                    isActive
                      ? "border border-blue-100 bg-blue-50/60"
                      : "border border-transparent hover:bg-neutral-50"
                  }`}
                >
                  {/* Number */}
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-sm font-semibold transition-colors ${
                      isActive
                        ? "bg-blue-600 text-white shadow-sm"
                        : "border border-neutral-200 bg-white text-neutral-500 group-hover:border-blue-200 group-hover:text-blue-600"
                    }`}
                  >
                    {step.number}
                  </div>

                  {/* Text */}
                  <div className="flex-1">
                    <h3
                      className={`text-base font-semibold ${
                        isActive
                          ? "text-blue-700"
                          : "text-[#26262B]"
                      }`}
                    >
                      {step.title}
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-neutral-500">
                      {step.description}
                    </p>

                    {isActive && (
                      <div className="mt-3 flex items-center gap-1.5 text-xs font-medium text-blue-600">
                        <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
                        Currently selected
                      </div>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
};

export default HowitWorks;
