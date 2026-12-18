const kes = new Intl.NumberFormat("en-KE", { maximumFractionDigits: 0 });

export function formatKES(value: number) {
  return `KSh ${kes.format(Math.round(value))}`;
}

export function formatNumber(value: number, digits = 1) {
  return new Intl.NumberFormat("en-KE", { maximumFractionDigits: digits }).format(value);
}
