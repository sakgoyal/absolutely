import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
	return twMerge(clsx(inputs));
}

export function currency(value: number, currency: string = 'USD') {
	return value.toLocaleString(undefined, { style: 'currency', currency, maximumFractionDigits: 2, currencySign: 'standard' });
}
