import type { CurrencyCode } from '../types/invoice';

const CURRENCY_LOCALES: Record<CurrencyCode, string> = {
  INR: 'en-IN',
  USD: 'en-US',
  EUR: 'en-IE',
  GBP: 'en-GB',
};

const CURRENCY_SYMBOLS: Record<CurrencyCode, string> = {
  INR: '₹',
  USD: '$',
  EUR: '€',
  GBP: '£',
};

export function getCurrencySymbol(currency: CurrencyCode): string {
  return CURRENCY_SYMBOLS[currency] ?? '₹';
}

export function formatCurrency(amount: number, currency: CurrencyCode = 'INR'): string {
  const safe = Number.isFinite(amount) ? amount : 0;
  const locale = CURRENCY_LOCALES[currency] ?? 'en-IN';
  const symbol = getCurrencySymbol(currency);

  const absValue = Math.abs(safe);
  const formatted = new Intl.NumberFormat(locale, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(absValue);

  return safe < 0 ? `-${symbol}${formatted}` : `${symbol}${formatted}`;
}

export function formatCompactCurrency(amount: number, currency: CurrencyCode = 'INR'): string {
  const safe = Number.isFinite(amount) ? amount : 0;
  const symbol = getCurrencySymbol(currency);

  if (currency === 'INR') {
    if (Math.abs(safe) >= 10000000) {
      return `${symbol}${(safe / 10000000).toFixed(2)} Cr`;
    }
    if (Math.abs(safe) >= 100000) {
      return `${symbol}${(safe / 100000).toFixed(2)} L`;
    }
  }

  if (Math.abs(safe) >= 1000000) {
    return `${symbol}${(safe / 1000000).toFixed(2)}M`;
  }
  if (Math.abs(safe) >= 10000) {
    return `${symbol}${(safe / 1000).toFixed(1)}k`;
  }
  return formatCurrency(safe, currency);
}

const ONES = [
  '',
  'One',
  'Two',
  'Three',
  'Four',
  'Five',
  'Six',
  'Seven',
  'Eight',
  'Nine',
  'Ten',
  'Eleven',
  'Twelve',
  'Thirteen',
  'Fourteen',
  'Fifteen',
  'Sixteen',
  'Seventeen',
  'Eighteen',
  'Nineteen',
];

const TENS = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];

function twoDigitsToWords(n: number): string {
  if (n < 20) return ONES[n];
  const tens = Math.floor(n / 10);
  const ones = n % 10;
  return ones ? `${TENS[tens]} ${ONES[ones]}` : TENS[tens];
}

function threeDigitsToWords(n: number): string {
  const hundred = Math.floor(n / 100);
  const rest = n % 100;
  if (hundred && rest) return `${ONES[hundred]} Hundred ${twoDigitsToWords(rest)}`;
  if (hundred) return `${ONES[hundred]} Hundred`;
  return twoDigitsToWords(rest);
}

export function amountInWords(amount: number, currency: CurrencyCode = 'INR'): string {
  const safe = Math.max(0, Number.isFinite(amount) ? amount : 0);
  const totalMinor = Math.round((safe + Number.EPSILON) * 100);
  const whole = Math.floor(totalMinor / 100);
  const paise = totalMinor % 100;

  if (whole === 0 && paise === 0) {
    return currency === 'INR' ? 'Zero Rupees Only' : `Zero ${currency} Only`;
  }

  let words = '';

  if (currency === 'INR') {
    const crore = Math.floor(whole / 10000000);
    const lakh = Math.floor((whole % 10000000) / 100000);
    const thousand = Math.floor((whole % 100000) / 1000);
    const remainder = whole % 1000;

    if (crore) words += `${threeDigitsToWords(crore)} Crore `;
    if (lakh) words += `${twoDigitsToWords(lakh)} Lakh `;
    if (thousand) words += `${twoDigitsToWords(thousand)} Thousand `;
    if (remainder) words += `${threeDigitsToWords(remainder)} `;

    words = `${words.trim() || 'Zero'} Rupees`;
    if (paise > 0) {
      words += ` and ${twoDigitsToWords(paise)} Paise`;
    }
    return `${words} Only`;
  }

  const unitLabel = currency === 'USD' ? 'Dollars' : currency === 'EUR' ? 'Euros' : 'Pounds';
  const subLabel = currency === 'GBP' ? 'Pence' : 'Cents';

  const million = Math.floor(whole / 1000000);
  const thousand = Math.floor((whole % 1000000) / 1000);
  const remainder = whole % 1000;

  if (million) words += `${threeDigitsToWords(million)} Million `;
  if (thousand) words += `${threeDigitsToWords(thousand)} Thousand `;
  if (remainder) words += `${threeDigitsToWords(remainder)} `;

  words = `${words.trim() || 'Zero'} ${unitLabel}`;
  if (paise > 0) {
    words += ` and ${twoDigitsToWords(paise)} ${subLabel}`;
  }
  return `${words} Only`;
}

export function formatDisplayDate(isoDate: string): string {
  if (!isoDate) return '—';
  const parsed = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return new Intl.DateTimeFormat('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(parsed);
}
