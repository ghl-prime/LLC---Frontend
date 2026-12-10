import type { Language } from '@/types';

/** "We Speak Your Language" pills (Home + Services) - names, greetings and flags as on the live site. */
export const languagesTitle = 'We Speak Your Language';

/** Header copy for the greeting marquee. */
export const languagesIntro = {
    eyebrow: 'Multilingual advisers',
    text: 'Talk through courses, applications and visas with an adviser who speaks your language. Hover a greeting to see which one.'
};

const flag = (slug: string) => `/images/flags/${slug}.svg`;

export const languages: ReadonlyArray<Language> = [
    { name: 'English', greeting: 'Welcome 👋', flagSrc: flag('english') },
    { name: 'Spanish', greeting: 'Bienvenido 👋', flagSrc: flag('spanish') },
    { name: 'Italian', greeting: 'Benvenuto 👋', flagSrc: flag('italian') },
    { name: 'Romanian', greeting: 'Bine ai venit 👋', flagSrc: flag('romanian') },
    { name: 'Bulgarian', greeting: 'Добре дошъл 👋', flagSrc: flag('bulgarian') },
    { name: 'Greek', greeting: 'Καλώς ήρθες 👋', flagSrc: flag('greek') },
    { name: 'Polish', greeting: 'Witamy 👋', flagSrc: flag('polish') },
    { name: 'Russian', greeting: 'Добро пожаловать 👋', flagSrc: flag('russian') },
    { name: 'Lithuanian', greeting: 'Sveikas atvykęs 👋', flagSrc: flag('lithuanian') },
    { name: 'Portuguese', greeting: 'Bem-vindo 👋', flagSrc: flag('portuguese') },
    { name: 'Bangla', greeting: 'স্বাগতম 👋', flagSrc: flag('bangla') },
    { name: 'Hindi', greeting: 'स्वागत है 👋', flagSrc: flag('hindi') },
    { name: 'Urdu', greeting: 'خوش آمدید 👋', flagSrc: flag('urdu') },
    { name: 'Czech', greeting: 'Vítej 👋', flagSrc: flag('czech') },
    { name: 'Ukrainian', greeting: 'Ласкаво просимо 👋', flagSrc: flag('ukrainian') },
    { name: 'Latvian', greeting: 'Laipni lūdzam 👋', flagSrc: flag('latvian') }
];
