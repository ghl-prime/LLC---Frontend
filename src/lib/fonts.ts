import { Poppins } from 'next/font/google';
import localFont from 'next/font/local';

/**
 * SF Pro Display — the live site's heading/body face, self-hosted from the same files the live site serves
 * (see MIGRATION_NOTES.md → "Fonts" for the licensing note).
 */
export const sfPro = localFont({
    src: [
        { path: '../app/fonts/SF-Pro-Display-Regular.otf', weight: '400', style: 'normal' },
        { path: '../app/fonts/SF-Pro-Display-Medium.otf', weight: '500', style: 'normal' },
        { path: '../app/fonts/SF-Pro-Display-Semibold.otf', weight: '600', style: 'normal' },
        { path: '../app/fonts/SF-Pro-Display-Bold.otf', weight: '700', style: 'normal' }
    ],
    variable: '--font-sf-pro',
    display: 'swap',
    fallback: ['-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif']
});

/** Poppins — navigation, pill buttons, stat figures and some section headings on the live site. */
export const poppins = Poppins({
    subsets: ['latin'],
    weight: ['400', '500', '600'],
    variable: '--font-poppins-family',
    display: 'swap'
});

export const fontVariables = [sfPro.variable, poppins.variable].join(' ');
