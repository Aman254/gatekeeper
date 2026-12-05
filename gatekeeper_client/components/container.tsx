
"use client";

import { ReactNode } from "react";

interface ContainerProps {
  children: ReactNode;
  className?: string;
  maxWidth?: string;
}

export default function Container({
  children,
  className = "",
  maxWidth = "6xl",
}: ContainerProps) {
  return (
    <div
      className={`mx-auto w-full max-w-${maxWidth} px-4 sm:px-6 lg:px-8 ${className}`}
    >
      {children}
    </div>
  );
}
