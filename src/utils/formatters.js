export function formatDate(dateStr) {
  if (!dateStr) return "";
  try {
    const d = new Date(dateStr);
    return new Intl.DateTimeFormat("hu-HU", { year: "numeric", month: "long", day: "numeric" }).format(d);
  } catch (e) {
    return dateStr;
  }
}

export function formatCurrency(num) {
  const n = Number(num);
  if (Number.isNaN(n)) return num;
  return new Intl.NumberFormat("hu-HU", { style: "currency", currency: "HUF", minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(n);
}
