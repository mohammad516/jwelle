import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const PRICE_DIVISOR = 10;

export function toDisplayAmount(value?: number | null) {
  if (value === undefined || value === null || Number.isNaN(value)) {
    return 0;
  }
  return value / PRICE_DIVISOR;
}

export function formatPrice(
  value?: number | null,
  options?: Intl.NumberFormatOptions
) {
  const amount = toDisplayAmount(value);

  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
    ...options,
  }).format(amount);
}
