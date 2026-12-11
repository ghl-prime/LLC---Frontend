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

/** Adviser-card copy, translated per language (keyed by `Language.name`). Falls back to English. */
export interface LanguagePanelCopy {
    /** BCP 47 code for the `lang` attribute. */
    code: string;
    dir?: 'rtl';
    tagline: string;
    free: string;
    consultation: string;
    enrolled: string;
    universities: string;
    rating: string;
    howTitle: string;
    steps: readonly [string, string, string];
    book: string;
    whatsapp: string;
}

export const languagePanelCopy: Record<string, LanguagePanelCopy> = {
    English: {
        code: 'en',
        tagline: 'Free advice in English',
        free: 'Free',
        consultation: 'Consultation',
        enrolled: 'Enrolled',
        universities: 'Universities',
        rating: 'Google rating',
        howTitle: 'How it works',
        steps: [
            'Book a free consultation with us.',
            'Talk through courses, applications and visas in your language.',
            'Get help with your personal statement, documents and interview.'
        ],
        book: 'Book a consultation',
        whatsapp: 'WhatsApp us'
    },
    Spanish: {
        code: 'es',
        tagline: 'Asesoramiento gratuito en español',
        free: 'Gratis',
        consultation: 'Consulta',
        enrolled: 'Matriculados',
        universities: 'Universidades',
        rating: 'Valoración en Google',
        howTitle: 'Cómo funciona',
        steps: [
            'Reserva una consulta gratuita con nosotros.',
            'Habla sobre cursos, solicitudes y visados en tu idioma.',
            'Recibe ayuda con tu carta de motivación, tus documentos y la entrevista.'
        ],
        book: 'Reservar consulta',
        whatsapp: 'Escríbenos por WhatsApp'
    },
    Italian: {
        code: 'it',
        tagline: 'Consulenza gratuita in italiano',
        free: 'Gratis',
        consultation: 'Consulenza',
        enrolled: 'Iscritti',
        universities: 'Università',
        rating: 'Valutazione Google',
        howTitle: 'Come funziona',
        steps: [
            'Prenota una consulenza gratuita con noi.',
            'Parla di corsi, candidature e visti nella tua lingua.',
            'Ricevi aiuto con la lettera di motivazione, i documenti e il colloquio.'
        ],
        book: 'Prenota una consulenza',
        whatsapp: 'Scrivici su WhatsApp'
    },
    Romanian: {
        code: 'ro',
        tagline: 'Consiliere gratuită în limba română',
        free: 'Gratuit',
        consultation: 'Consultație',
        enrolled: 'Înscriși',
        universities: 'Universități',
        rating: 'Rating Google',
        howTitle: 'Cum funcționează',
        steps: [
            'Programează o consultație gratuită cu noi.',
            'Discută despre cursuri, aplicații și vize în limba ta.',
            'Primește ajutor cu scrisoarea de intenție, documentele și interviul.'
        ],
        book: 'Programează o consultație',
        whatsapp: 'Scrie-ne pe WhatsApp'
    },
    Bulgarian: {
        code: 'bg',
        tagline: 'Безплатни съвети на български',
        free: 'Безплатно',
        consultation: 'Консултация',
        enrolled: 'Записани',
        universities: 'Университети',
        rating: 'Оценка в Google',
        howTitle: 'Как работи',
        steps: [
            'Запазете безплатна консултация с нас.',
            'Обсъдете курсове, кандидатстване и визи на вашия език.',
            'Получете помощ с мотивационното писмо, документите и интервюто.'
        ],
        book: 'Запазете консултация',
        whatsapp: 'Пишете ни в WhatsApp'
    },
    Greek: {
        code: 'el',
        tagline: 'Δωρεάν συμβουλές στα ελληνικά',
        free: 'Δωρεάν',
        consultation: 'Συμβουλευτική',
        enrolled: 'Εγγεγραμμένοι',
        universities: 'Πανεπιστήμια',
        rating: 'Βαθμολογία Google',
        howTitle: 'Πώς λειτουργεί',
        steps: [
            'Κλείστε μια δωρεάν συνάντηση μαζί μας.',
            'Συζητήστε για σπουδές, αιτήσεις και βίζες στη γλώσσα σας.',
            'Λάβετε βοήθεια με την προσωπική δήλωση, τα έγγραφα και τη συνέντευξη.'
        ],
        book: 'Κλείστε ραντεβού',
        whatsapp: 'Στείλτε μας στο WhatsApp'
    },
    Polish: {
        code: 'pl',
        tagline: 'Bezpłatne doradztwo po polsku',
        free: 'Za darmo',
        consultation: 'Konsultacja',
        enrolled: 'Zapisanych',
        universities: 'Uczelnie',
        rating: 'Ocena Google',
        howTitle: 'Jak to działa',
        steps: [
            'Umów się na bezpłatną konsultację.',
            'Porozmawiaj o kierunkach, aplikacjach i wizach w swoim języku.',
            'Otrzymaj pomoc z listem motywacyjnym, dokumentami i rozmową kwalifikacyjną.'
        ],
        book: 'Umów konsultację',
        whatsapp: 'Napisz na WhatsApp'
    },
    Russian: {
        code: 'ru',
        tagline: 'Бесплатная помощь на русском языке',
        free: 'Бесплатно',
        consultation: 'Консультация',
        enrolled: 'Зачислено',
        universities: 'Университетов',
        rating: 'Рейтинг Google',
        howTitle: 'Как это работает',
        steps: [
            'Запишитесь на бесплатную консультацию.',
            'Обсудите курсы, поступление и визы на своём языке.',
            'Получите помощь с мотивационным письмом, документами и собеседованием.'
        ],
        book: 'Записаться',
        whatsapp: 'Написать в WhatsApp'
    },
    Lithuanian: {
        code: 'lt',
        tagline: 'Nemokamos konsultacijos lietuviškai',
        free: 'Nemokamai',
        consultation: 'Konsultacija',
        enrolled: 'Įstojusių',
        universities: 'Universitetai',
        rating: 'Google įvertinimas',
        howTitle: 'Kaip tai veikia',
        steps: [
            'Užsiregistruokite nemokamai konsultacijai.',
            'Aptarkite kursus, paraiškas ir vizas savo kalba.',
            'Gaukite pagalbą su motyvaciniu laišku, dokumentais ir pokalbiu.'
        ],
        book: 'Registruotis',
        whatsapp: 'Rašykite per WhatsApp'
    },
    Portuguese: {
        code: 'pt',
        tagline: 'Aconselhamento gratuito em português',
        free: 'Grátis',
        consultation: 'Consulta',
        enrolled: 'Matriculados',
        universities: 'Universidades',
        rating: 'Avaliação no Google',
        howTitle: 'Como funciona',
        steps: [
            'Marque uma consulta gratuita connosco.',
            'Fale sobre cursos, candidaturas e vistos na sua língua.',
            'Receba ajuda com a carta de motivação, os documentos e a entrevista.'
        ],
        book: 'Marcar consulta',
        whatsapp: 'Fale connosco no WhatsApp'
    },
    Bangla: {
        code: 'bn',
        tagline: 'বাংলায় বিনামূল্যে পরামর্শ',
        free: 'ফ্রি',
        consultation: 'পরামর্শ',
        enrolled: 'ভর্তি হয়েছেন',
        universities: 'বিশ্ববিদ্যালয়',
        rating: 'গুগল রেটিং',
        howTitle: 'কীভাবে কাজ করে',
        steps: [
            'আমাদের সাথে একটি ফ্রি পরামর্শ বুক করুন।',
            'আপনার ভাষায় কোর্স, আবেদন ও ভিসা নিয়ে কথা বলুন।',
            'পার্সোনাল স্টেটমেন্ট, ডকুমেন্ট ও ইন্টারভিউয়ে সাহায্য নিন।'
        ],
        book: 'পরামর্শ বুক করুন',
        whatsapp: 'হোয়াটসঅ্যাপে লিখুন'
    },
    Hindi: {
        code: 'hi',
        tagline: 'हिंदी में मुफ़्त सलाह',
        free: 'मुफ़्त',
        consultation: 'परामर्श',
        enrolled: 'दाखिले',
        universities: 'विश्वविद्यालय',
        rating: 'गूगल रेटिंग',
        howTitle: 'यह कैसे काम करता है',
        steps: [
            'हमारे साथ मुफ़्त परामर्श बुक करें।',
            'अपनी भाषा में कोर्स, आवेदन और वीज़ा पर बात करें।',
            'पर्सनल स्टेटमेंट, दस्तावेज़ और इंटरव्यू में मदद पाएं।'
        ],
        book: 'परामर्श बुक करें',
        whatsapp: 'व्हाट्सऐप करें'
    },
    Urdu: {
        code: 'ur',
        dir: 'rtl',
        tagline: 'اردو میں مفت مشورہ',
        free: 'مفت',
        consultation: 'مشاورت',
        enrolled: 'داخلے',
        universities: 'یونیورسٹیاں',
        rating: 'گوگل ریٹنگ',
        howTitle: 'یہ کیسے کام کرتا ہے',
        steps: [
            'ہمارے ساتھ مفت مشاورت بک کریں۔',
            'اپنی زبان میں کورسز، درخواستوں اور ویزا پر بات کریں۔',
            'پرسنل اسٹیٹمنٹ، دستاویزات اور انٹرویو میں مدد حاصل کریں۔'
        ],
        book: 'مشاورت بک کریں',
        whatsapp: 'واٹس ایپ کریں'
    },
    Czech: {
        code: 'cs',
        tagline: 'Bezplatné poradenství v češtině',
        free: 'Zdarma',
        consultation: 'Konzultace',
        enrolled: 'Zapsaných',
        universities: 'Univerzity',
        rating: 'Hodnocení Google',
        howTitle: 'Jak to funguje',
        steps: [
            'Rezervujte si bezplatnou konzultaci.',
            'Proberte kurzy, přihlášky a víza ve svém jazyce.',
            'Získejte pomoc s motivačním dopisem, dokumenty a pohovorem.'
        ],
        book: 'Rezervovat konzultaci',
        whatsapp: 'Napište nám na WhatsApp'
    },
    Ukrainian: {
        code: 'uk',
        tagline: 'Безкоштовні консультації українською',
        free: 'Безкоштовно',
        consultation: 'Консультація',
        enrolled: 'Зараховано',
        universities: 'Університети',
        rating: 'Рейтинг Google',
        howTitle: 'Як це працює',
        steps: [
            'Запишіться на безкоштовну консультацію.',
            'Обговоріть курси, вступ і візи своєю мовою.',
            'Отримайте допомогу з мотиваційним листом, документами та співбесідою.'
        ],
        book: 'Записатися',
        whatsapp: 'Написати у WhatsApp'
    },
    Latvian: {
        code: 'lv',
        tagline: 'Bezmaksas konsultācijas latviski',
        free: 'Bez maksas',
        consultation: 'Konsultācija',
        enrolled: 'Uzņemti',
        universities: 'Universitātes',
        rating: 'Google vērtējums',
        howTitle: 'Kā tas notiek',
        steps: [
            'Piesakieties bezmaksas konsultācijai.',
            'Pārrunājiet kursus, pieteikumus un vīzas savā valodā.',
            'Saņemiet palīdzību ar motivācijas vēstuli, dokumentiem un interviju.'
        ],
        book: 'Pieteikties',
        whatsapp: 'Rakstiet WhatsApp'
    }
};
