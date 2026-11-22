/**
 * Date and Currency Utilities
 * Rules:
 * - All money stored and manipulated in paise (integers)
 * - Dates stored in UTC, presented and interpreted in Indian Standard Time (IST: UTC+5:30)
 */

const IST_OFFSET_MS = 5.5 * 60 * 60 * 1000;

/**
 * Formats paise into Indian Rupee string (e.g. 18000000 -> "₹1,80,000")
 */
export function formatMoneyPaise(
  paise: number,
  options?: { showZeroPaisa?: boolean }
): string {
  if (isNaN(paise) || paise === null || paise === undefined) return "₹0";
  const rupees = paise / 100;

  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: options?.showZeroPaisa ? 2 : 0,
    maximumFractionDigits: 2,
  }).format(rupees);
}

/**
 * Converts Rupees to Paise safely (integers)
 */
export function rupeesToPaise(rupees: number): number {
  return Math.round(rupees * 100);
}

/**
 * Converts Paise to Rupees
 */
export function paiseToRupees(paise: number): number {
  return Math.floor(paise / 100);
}

/**
 * Converts an IST date string (YYYY-MM-DD) into a UTC Date object representing
 * 00:00:00 IST of that day.
 * Example: '2026-11-25' in IST -> 2026-11-24T18:30:00.000Z in UTC.
 */
export function parseISTDateToUTC(istDateString: string): Date {
  const [yearStr, monthStr, dayStr] = istDateString.split("-");
  const year = parseInt(yearStr, 10);
  const month = parseInt(monthStr, 10) - 1;
  const day = parseInt(dayStr, 10);

  // Construct UTC timestamp representing 00:00:00 IST
  const utcMillis = Date.UTC(year, month, day, 0, 0, 0, 0) - IST_OFFSET_MS;
  return new Date(utcMillis);
}

/**
 * Converts a UTC Date into an IST formatted date string (e.g. "25 Nov 2026" or "25/11/2026")
 */
export function formatISTDate(
  date: Date | string,
  style: "short" | "long" | "iso" = "long"
): string {
  const d = typeof date === "string" ? new Date(date) : date;
  if (isNaN(d.getTime())) return "Invalid Date";

  if (style === "iso") {
    // Return YYYY-MM-DD in IST
    const istTime = new Date(d.getTime() + IST_OFFSET_MS);
    return istTime.toISOString().slice(0, 10);
  }

  const formatter = new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    day: "numeric",
    month: style === "long" ? "long" : "short",
    year: "numeric",
  });

  return formatter.format(d);
}

/**
 * Formats time in IST (e.g. "07:30 PM IST")
 */
export function formatISTTime(date: Date | string): string {
  const d = typeof date === "string" ? new Date(date) : date;
  if (isNaN(d.getTime())) return "";

  return new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  }).format(d);
}

/**
 * Checks if two dates fall on the same day in Indian Standard Time (IST)
 */
export function isSameISTDay(dateA: Date, dateB: Date): boolean {
  return formatISTDate(dateA, "iso") === formatISTDate(dateB, "iso");
}

/**
 * Generates an Indian wedding season month list
 */
export function getUpcomingMonths(count = 6): { label: string; value: string }[] {
  const months = [];
  const now = new Date();
  for (let i = 0; i < count; i++) {
    const d = new Date(now.getFullYear(), now.getMonth() + i, 1);
    const label = new Intl.DateTimeFormat("en-IN", {
      month: "long",
      year: "numeric",
    }).format(d);
    const value = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
    months.push({ label, value });
  }
  return months;
}
