import type { ComponentPropsWithoutRef } from "react";
export function Label({
  className = "",
  ...props
}: ComponentPropsWithoutRef<"label">) {
  return <label className={`field-label ${className}`} {...props} />;
}
