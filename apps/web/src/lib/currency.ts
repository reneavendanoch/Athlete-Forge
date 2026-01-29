export type Currency = 'USD' | 'EUR' | 'GBP' | 'JPY' | 'CNY' | 'KRW' | 'RUB' | 'INR' | 'BRL' | 'SAR' | 'ARS' | 'BOB' | 'CLP' | 'COP' | 'PYG' | 'PEN' | 'UYU' | 'VES';

// Mock Exchange Rates (Base: USD)
const EXCHANGE_RATES: Record<string, number> = {
    USD: 1,
    EUR: 0.92,
    GBP: 0.79,
    JPY: 153.25,
    CNY: 7.24,
    KRW: 1380.0,
    RUB: 92.5,
    INR: 83.5,
    BRL: 5.15,
    SAR: 3.75,
    ARS: 880.0,
    BOB: 6.9,
    CLP: 950.0,
    COP: 3900.0,
    PYG: 7500.0,
    PEN: 3.75,
    UYU: 38.5,
    VES: 36.5,
};

const CURRENCY_SYMBOLS: Record<string, string> = {
    USD: "$",
    EUR: "€",
    GBP: "£",
    JPY: "¥",
    CNY: "¥",
    KRW: "₩",
    RUB: "₽",
    INR: "₹",
    BRL: "R$",
    SAR: "﷼",
    ARS: "$",
    BOB: "Bs.",
    CLP: "$",
    COP: "$",
    PYG: "₲",
    PEN: "S/",
    UYU: "$U",
    VES: "Bs.",
};

const FORMAT_LOCALES: Record<string, string> = {
    USD: 'en-US',
    EUR: 'de-DE',
    GBP: 'en-GB',
    JPY: 'ja-JP',
    CNY: 'zh-CN',
    KRW: 'ko-KR',
    RUB: 'ru-RU',
    INR: 'hi-IN',
    BRL: 'pt-BR',
    SAR: 'ar-SA',
    ARS: 'es-AR',
    BOB: 'es-BO',
    CLP: 'es-CL',
    COP: 'es-CO',
    PYG: 'es-PY',
    PEN: 'es-PE',
    UYU: 'es-UY',
    VES: 'es-VE',
};

export function getExchangeRate(from: string, to: string): number {
    const fromRate = EXCHANGE_RATES[from] || 1;
    const toRate = EXCHANGE_RATES[to] || 1;
    return toRate / fromRate;
}

export function convertCurrency(amount: number, from: string, to: string): number {
    const rate = getExchangeRate(from, to);
    return amount * rate;
}

export function formatCurrency(amount: number, currency: string): string {
    const locale = FORMAT_LOCALES[currency] || 'en-US';
    return new Intl.NumberFormat(locale, {
        style: 'currency',
        currency: currency,
        maximumFractionDigits: 0,
    }).format(amount);
}
