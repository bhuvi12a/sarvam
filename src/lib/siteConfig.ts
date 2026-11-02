export const SITE_URL = 'https://www.sarvambuilders.com';

/**
 * Returns the canonical base URL for the site.
 * - In production (or on Vercel), always resolves to https://www.sarvambuilders.com
 *   (ensuring www is present and strictly blocking localhost leakage).
 * - In development, uses http://localhost:3000.
 */
export function getBaseUrl(): string {
    const envUrl = process.env.NEXT_PUBLIC_BASE_URL;

    if (process.env.NODE_ENV === 'production' || process.env.VERCEL) {
        if (envUrl && !envUrl.includes('localhost')) {
            const cleanUrl = envUrl.replace(/\/+$/, '');
            return cleanUrl.replace('://sarvambuilders.com', '://www.sarvambuilders.com');
        }
        return SITE_URL;
    }

    if (envUrl && !envUrl.includes('sarvambuilders.com')) {
        return envUrl.replace(/\/+$/, '');
    }

    return 'http://localhost:3000';
}

