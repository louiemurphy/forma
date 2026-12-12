import type { ComponentPropsWithoutRef } from "react";
export function Input({
  className = "",
  ...props
}: ComponentPropsWithoutRef<"input">) {
  return <input className={`input ${className}`} {...props} />;
}
