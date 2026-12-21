// Use these helpers for any trade amounts or dates shown in the UI.

export function formatNotional(currency: string, locale = "en-US"): (amount: number) => string {
  try {
    const numberFormatter = new Intl.NumberFormat(locale, {
      style: "currency",
      currencyDisplay: "code",
      currency,
      maximumFractionDigits: 0,
    });
    return (amount: number): string => {
      // Number.toLocaleString() uses Intl.NumberFormat under the hood, but creates a new instance every time
      const parts = numberFormatter.formatToParts(amount);
      return parts.map((part) => part.type == "currency" ? '' : part.value)
          .join("")
          .trim()
          .concat(` ${currency}`);
    };
  } catch (_) {
    return (amount: number): string => {
      return `${amount.toLocaleString(locale)} ${currency}`;
    };
  }
}

export function formatDate(value: string | null | undefined): string {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString("en-GB", {
    year: "numeric",
    month: "short",
    day: "2-digit",
  });
}

export function formatDateTime(value: string | null | undefined): string {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleString("en-GB", {
    year: "numeric",
    month: "short",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
}
