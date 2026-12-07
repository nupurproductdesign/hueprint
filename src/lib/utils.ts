import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

// Joins class names and lets later Tailwind classes win over earlier ones
// (so <Button className="px-6"> overrides the button's default padding).
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
