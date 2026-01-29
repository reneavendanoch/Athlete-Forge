"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';
import { TRANSLATIONS, Language } from '@/lib/i18n';
import { formatCurrency, convertCurrency, Currency } from '@/lib/currency';

interface GlobalContextType {
    language: Language;
    currency: Currency;
    setLanguage: (lang: Language) => void;
    setCurrency: (curr: Currency) => void;
    t: (key: string) => string;
    formatMoney: (amount: number) => string;
    convertAndFormat: (amount: number, fromCurrency?: string) => string;
    region: string;
    setRegion: (region: string) => void;
}

const GlobalContext = createContext<GlobalContextType | undefined>(undefined);

// Mock regions mapping to Lang/Currency
export const REGIONS: Record<string, { lang: Language, curr: Currency }> = {
    'USA': { lang: 'en', curr: 'USD' },
    'Spain': { lang: 'es', curr: 'EUR' },
    'Germany': { lang: 'de', curr: 'EUR' },
    'UK': { lang: 'en', curr: 'GBP' },
    'France': { lang: 'fr', curr: 'EUR' },
    'Italy': { lang: 'it', curr: 'EUR' },
    'Brazil': { lang: 'pt', curr: 'BRL' },
    'China': { lang: 'cn', curr: 'CNY' },
    'Japan': { lang: 'jp', curr: 'JPY' },
    'Korea': { lang: 'kr', curr: 'KRW' },
    'Russia': { lang: 'ru', curr: 'RUB' },
    'India': { lang: 'in', curr: 'INR' },
    'Saudi': { lang: 'sa', curr: 'SAR' },
    // South America
    'Argentina': { lang: 'es', curr: 'ARS' },
    'Bolivia': { lang: 'es', curr: 'BOB' },
    'Chile': { lang: 'es', curr: 'CLP' },
    'Colombia': { lang: 'es', curr: 'COP' },
    'Ecuador': { lang: 'es', curr: 'USD' },
    'Paraguay': { lang: 'es', curr: 'PYG' },
    'Peru': { lang: 'es', curr: 'PEN' },
    'Uruguay': { lang: 'es', curr: 'UYU' },
    'Venezuela': { lang: 'es', curr: 'VES' },
};

export function GlobalProvider({ children }: { children: React.ReactNode }) {
    const [region, setRegionState] = useState('USA');
    const [language, setLanguage] = useState<Language>('en');
    const [currency, setCurrency] = useState<Currency>('USD');

    // Update settings when region changes
    const setRegion = (newRegion: string) => {
        console.log("GlobalContext: Setting region to:", newRegion);
        setRegionState(newRegion);
        const settings = REGIONS[newRegion];
        if (settings) {
            setLanguage(settings.lang);
            setCurrency(settings.curr);
            console.log("GlobalContext: Updated settings ->", settings);
        } else {
            console.warn("GlobalContext: No settings found for region:", newRegion);
        }
    };

    // Translation helper
    // Usage: t('common.about')
    const t = (path: string): string => {
        const keys = path.split('.');
        let current: any = TRANSLATIONS[language];

        for (const key of keys) {
            if (current[key] === undefined) return path;
            current = current[key];
        }

        return current as string;
    };

    const formatMoney = (amount: number) => {
        return formatCurrency(amount, currency);
    };

    const convertAndFormat = (amount: number, fromCurrency: string = 'USD') => {
        if (fromCurrency === currency) {
            return formatCurrency(amount, currency);
        }
        // Conversion logic
        // This is a naive implementation using the mocked exchange rates in currency.ts
        // In a real app, convertCurrency should handle 'from' -> 'to' logic.
        // Assuming convertCurrency(amount, from, to) exists or we import it.
        // Importing it dynamically or statically? Statically imported at top.
        const converted = convertCurrency(amount, fromCurrency, currency);
        return formatCurrency(converted, currency);
    };

    return (
        <GlobalContext.Provider value={{
            language,
            currency,
            setLanguage,
            setCurrency,
            t,
            formatMoney,
            convertAndFormat,
            region,
            setRegion
        }}>
            {children}
        </GlobalContext.Provider>
    );
}

export const useGlobalContext = () => {
    const context = useContext(GlobalContext);
    if (context === undefined) {
        console.warn('useGlobalContext used outside GlobalProvider. Using defaults.');
        return {
            language: 'en' as Language,
            currency: 'USD' as Currency,
            setLanguage: () => { },
            setCurrency: () => { },
            t: (key: string) => key,
            formatMoney: (amount: number) => `$${amount}`,
            convertAndFormat: (amount: number) => `$${amount}`,
            region: 'USA',
            setRegion: (region: string) => { console.log("Default setRegion called with:", region); }
        };
    }
    return context;
};
