const numberFormatter = new Intl.NumberFormat("ko-KR");

export function formatNumber(value: number) {
  return numberFormatter.format(Math.round(value));
}

export function formatNumberWithCommas(value: number | string) {
  if (value === "" || value === null || value === undefined) {
    return "";
  }

  const numeric = typeof value === "number" ? value : parseNumber(value);

  if (!Number.isFinite(numeric)) {
    return "";
  }

  return numeric.toLocaleString("ko-KR");
}

export function parseNumber(value: string) {
  const digitsOnly = value.replace(/\D/g, "");

  if (!digitsOnly) {
    return 0;
  }

  return Number.parseInt(digitsOnly, 10);
}

export function formatKoreanMoney(value: number) {
  if (!Number.isFinite(value) || value <= 0) {
    return "0원";
  }

  const rounded = Math.round(value);
  const eok = Math.floor(rounded / 100_000_000);
  const man = Math.floor((rounded % 100_000_000) / 10_000);
  const rest = rounded % 10_000;

  const parts: string[] = [];

  if (eok > 0) {
    parts.push(`${formatNumber(eok)}억`);
  }

  if (man > 0) {
    parts.push(`${formatNumber(man)}만원`);
  }

  if (rest > 0 || parts.length === 0) {
    parts.push(`${formatNumber(rest)}원`);
  }

  return parts.join(" ");
}
