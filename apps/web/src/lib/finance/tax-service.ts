export const TAX_RATES: Record<string, { rate: number, name: string }> = {
    'US': { rate: 0.30, name: 'Income Tax (Est.)' }, // Flat estimation
    'GB': { rate: 0.20, name: 'VAT / Income' },
    'ES': { rate: 0.21, name: 'IVA' },
    'FR': { rate: 0.20, name: 'TVA' },
    'DE': { rate: 0.19, name: 'MwSt' },
    'AE': { rate: 0.00, name: 'Tax Free' }, // Dubai/UAE
    'BR': { rate: 0.275, name: 'Imposto de Renda' },
};

export const DEFAULT_CURRENCY: Record<string, string> = {
    'US': 'USD',
    'GB': 'GBP',
    'ES': 'EUR',
    'FR': 'EUR',
    'DE': 'EUR',
    'AE': 'AED',
    'BR': 'BRL',
};

export function getTaxRate(countryCode: string) {
    return TAX_RATES[countryCode] || { rate: 0, name: 'Unknown' };
}

export function calculateTax(amount: number, countryCode: string) {
    const { rate } = getTaxRate(countryCode);
    return amount * rate;
}

export function formatCurrency(amount: number, currencyCode: string) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: currencyCode,
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
    }).format(amount);
}
