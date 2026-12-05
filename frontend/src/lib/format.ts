import i18n from "../i18n";

function currentLocale(): string {
  return i18n.language || "en";
}

export function formatMoney(cents: number, currency = "EUR"): string {
  const value = cents / 100;
  try {
    return new Intl.NumberFormat(currentLocale(), {
      style: "currency",
      currency,
      maximumFractionDigits: 2,
    }).format(value);
  } catch {
    return `${value.toFixed(2)} ${currency}`;
  }
}

export function formatDate(value: string | Date): string {
  if (typeof value === "string") {
    const dateKey = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
    if (dateKey) return `${dateKey[3]}/${dateKey[2]}/${dateKey[1]}`;
  }
  const date = typeof value === "string" ? new Date(value) : value;
  if (Number.isNaN(date.getTime())) return String(value);
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const year = String(date.getFullYear()).padStart(4, "0");
  return `${day}/${month}/${year}`;
}

export function parseDisplayDate(value: string): string | null {
  const parts = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(value);
  if (!parts || parts[3] === "0000") return null;
  const [, day, month, year] = parts;
  const dateKey = `${year}-${month}-${day}`;
  const date = new Date(dateKey);
  if (Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== dateKey) return null;
  return dateKey;
}

export function formatDateRange(start: string | null, end: string | null): string | null {
  if (start && end && start !== end) return `${formatDate(start)} – ${formatDate(end)}`;
  const day = start ?? end;
  return day ? formatDate(day) : null;
}

export function formatDateTime(
  iso: string,
  allDay = false,
  precision: "minute" | "second" = "minute",
): string {
  try {
    const date = new Date(/^\d{4}-\d{2}-\d{2}$/.test(iso) ? `${iso}T00:00:00` : iso);
    const weekday = new Intl.DateTimeFormat(currentLocale(), { weekday: "short" }).format(date);
    const day = `${weekday}, ${formatDate(date)}`;
    return allDay ? day : `${day}, ${formatTime(iso, precision)}`;
  } catch {
    return iso;
  }
}

export function formatTime(iso: string, precision: "minute" | "second" = "minute"): string {
  try {
    return new Intl.DateTimeFormat(currentLocale(), {
      hour: "2-digit",
      minute: "2-digit",
      ...(precision === "second" ? { second: "2-digit" } : {}),
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

/** Converts a local date and time (without a timezone) to ISO UTC. */
export function datetimeLocalToIso(local: string): string | null {
  if (!local) return null;
  const d = new Date(local);
  if (Number.isNaN(d.getTime())) return null;
  return d.toISOString();
}

/** Inverse of `datetimeLocalToIso`. */
export function isoToDatetimeLocal(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  const pad = (n: number) => n.toString().padStart(2, "0");
  const y = d.getFullYear();
  const m = pad(d.getMonth() + 1);
  const day = pad(d.getDate());
  const hh = pad(d.getHours());
  const mm = pad(d.getMinutes());
  return `${y}-${m}-${day}T${hh}:${mm}`;
}

// Accepts both "1,23" (EU-style) and "1.23" (US-style) inputs.
export function parseAmountToCents(input: string): number | null {
  const normalized = input.replace(/\s/g, "").replace(",", ".");
  if (!/^-?\d+(\.\d{1,2})?$/.test(normalized)) return null;
  const n = Math.round(parseFloat(normalized) * 100);
  if (!Number.isFinite(n)) return null;
  return n;
}
