"use client";

import type { ReactNode } from "react";
import { Button, type ButtonProps } from "@/components/ui/Button";
import { track, type AnalyticsEvent } from "@/lib/analytics";

/**
 * A Surgery Care link that reports one analytics event on click. Payloads carry
 * only a placement and a package key — never anything about the visitor.
 */
export function SurgeryCta({
  href,
  event,
  location,
  packageKey,
  variant = "primary",
  size = "lg",
  className,
  children,
}: {
  href: string;
  event: Extract<
    AnalyticsEvent,
    "surgery_package_select" | "surgery_booking_start" | "surgery_contact_click"
  >;
  location: string;
  packageKey?: string;
  variant?: ButtonProps["variant"];
  size?: ButtonProps["size"];
  className?: string;
  children: ReactNode;
}) {
  return (
    <Button
      href={href}
      variant={variant}
      size={size}
      className={className}
      onClick={() => track(event, { location, ...(packageKey ? { package: packageKey } : {}) })}
    >
      {children}
    </Button>
  );
}
