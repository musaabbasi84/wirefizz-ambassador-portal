import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
export function cn(...inputs: ClassValue[]) { return twMerge(clsx(inputs)); }
export function money(value: unknown) { return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(Number(value ?? 0)); }
export function formatDate(value: Date | string) { return new Intl.DateTimeFormat("en", { dateStyle: "medium" }).format(new Date(value)); }
export function normalizeDomain(url?: string | null) { if (!url) return null; try { const u = new URL(url.startsWith('http') ? url : `https://${url}`); return u.hostname.replace(/^www\./,'').toLowerCase(); } catch { return url.replace(/^https?:\/\//,'').split('/')[0].replace(/^www\./,'').toLowerCase(); } }
