/**
 * Temporary photos taken from the Stitch design references (Stitch links on lh3.googleusercontent.com; they
 * need a Google sign-in, so RefImage falls back to the local photo in `fallback`). One place to swap them for our own uploads before launch.
 */
const lh3 = (id: string) => `https://lh3.googleusercontent.com/aida/${id}`;

export const referenceImages = {
    /** Course category tiles, keyed by course.category. */
    categories: {
        all: {
            src: lh3(
                'ALJJyrBX0rgjt8ssYU-hVNpndTanNZ3fz7NHaYFfl5hVvVttp9b27iFvdfMkrsWhSMkrddaSHI_x8wtorFk5OIZ-XZZZy8Czv2NNHl1Pe2hXduNtMAcP5BQls9Aaed7sb7X8OgWj6Kbak3JHaqby4v3Pax6yABTaAFqMtv_VzDwmyAACDq97UbdlByTAsY3F8Bzh70dXYNGjlE-bRIaJqfcYMoMAZBX8NI2MhELAd75IKohqGwZ_5J7FG6QHp4dVvpA'
            ),
            alt: 'Student desk with a laptop and notebooks',
            fallback: '/images/shared/students-collaborating.webp'
        },
        'Business & Management': {
            src: lh3(
                'ALJJyrCKoi8PidW7cdw3g0saRh2XNprpWJAn5PK2qKFkUueRQz2QOpRUGMOJSZGX5IzJnCVo4byCbj7ke0ml08uT2WVGdwwDI7TY5tep3II7L9ttk21F2bEBJXEqfFBPFUNqXOfo6LHBHH2v0xL8hXHMM10Jh2KX3BXYBf7EGpX_mXaw1ylil1Ao4NEWrRF_UcRFNHPWBdYIo9x_Brwf0e7yffjYUFKPy1LEUyN3LJlxuaIzmKT4lWLUXWJhmiU'
            ),
            alt: 'Business and management students'
        },
        Law: {
            src: lh3(
                'ALJJyrAZCu2mBgQqOc9-HzMLUo69BnY_MxsXY6y5DS0LBJLD1PwOKpDRCewTeILbWQtP1f4ZYX7-JcNVyf4yeOtH04bjSEvtDSbnTk-Fhky8Dnsq5VP-ng5zfwXymat83V4PlKD5D1pGcxAgHn-e2kD01PN_3wHWrSB56ZqSPj373ZrpgVES7sDsGMJ6SvyVCkTMxEeX-EyGeLcCwtwmu5SegmQp2MOT9nwiiLxFGEEi30OkyHSXzho'
            ),
            alt: 'Law books and scales',
            position: 'object-top'
        },
        'Health & Social Care': {
            src: lh3(
                'ALJJyrDReJW0TakGk11RghFaVR5wtCp79eEFejHJ79nATTQljOV1AV1MC_ytubcxG8-ACwrlx61ICysA7ltMeAJ85iDH_fcrSrrZtsn638BTdsUKhXYk8iJgy1MN5lriBDQ6VeTQgN6D23dHJrG0-SWxkg7LPog137xPO49sllKj62U8cJplL5gpGM5LiKXJfT41vqzbDVMEgpHNd9Glvt4jUbsHywW6ey0yTUUFXok7gsWAlvbnTZ-EGmdU'
            ),
            alt: 'Health and social care students',
            position: 'object-top'
        },
        'Computing & Technology': {
            src: lh3(
                'ALJJyrAyCuCBEbtVvyFx7xR2DuGyfaMBeJXvLTZH4KkdlkIQ98xt1PtUicNGahZTYLPBPdtQjzCjsv9shEpaMsWkFCRRGxMqh9c6rrLStlSyT7RN8GGRkqxTmMQGvliixlCryeFI_My3t2UdXDFDt2zQjaWLIH16D9i08SSRynHEM8tr10y2Zxb_cLUBM4lBB2-wVWb7Rl91dyKM89Zlm5M5TJQmh0m-suHi_B76piaj6EL9Zy9S5e6jG-KpL2Y'
            ),
            alt: 'Computing students at work'
        },
        'Hospitality & Tourism': {
            src: lh3(
                'ALJJyrAurbpOUo8BgNGWOg3tIN29v-hxf_Hilmtf6pI7k6_DXYtptslHrWm2T1fmPwy2TYuw1BIhR1keEzA6xfC30ESBplh1ydt3vF4XQcXq2spT2v6ejhwDGc5_-Lyecc0RPrb6jUVanwU0XDjsgUmUGYxQT71xA1wrqFnFkwjHNut-BPf7qokRbT3fyIof5injabrq2PoGJxzl4XOgdaNp39uewNPOOpjW6erKQBswUQPsVIREAEKoMvsFMWPzArI'
            ),
            alt: 'Hospitality and tourism setting'
        },
        Psychology: {
            src: lh3(
                'ALJJyrARV06DEhZBRdtljLkGl3fcS6kwGIThfAoQbxSnb2aBg4re9NXvXmCwnOzqLydx1TmiMOIqHbeN2TzmCz9eLNpkF60VonjI4rIp-YIl-a4FjtkXxIqGfY53Ejq7U4bH3TEaCxlTuSrPzQRjJJqpzd2P4IUrhCf7JYTkOwwP5---rPVJmlHmkpyDzwFRDOFK0mfu4GlPL21fWdi0WCfflDwKNTb34OUN2SISVQt6-koYzaTUJNBx9yfANEyx9w'
            ),
            alt: 'Psychology study'
        },
        'Music and Performing Arts': {
            src: lh3(
                'ALJJyrCKNO860LxzbD6kM4aspnyBLMTu6dRu5SSsz8HH4tfVvted9sn970MwvjQokngsAdHa1tewivRxeZltwWVyH6RkjCAjtHD2Kd6KNUZmdr602AVqRNkNdzyzurQpk3ipnr7s1ZuPz3T7Of-FGLTCPt1xTwVlTdjXY1B5NS7IkDqdANEDgLAtZV9cR2pEV1hMotfxkHFZhrrQ10-CZUIjjoijKfleNShweY0LMsKtlmBw3nm-dxsW-Q'
            ),
            alt: 'Music and performing arts',
            fallback: '/images/home/subjects/music.webp'
        }
    } as Record<string, { src: string; alt: string; fallback?: string; position?: string }>,
    /** Comparison section: library backdrop and the advisers photo. */
    library: {
        src: lh3(
            'ALJJyrDZzM3t4b8lwAZlRRD4z0_WHsWbtpCbHW7vBeSN3tzNcVg7gnKdIHIqPtH10xzK2xO3Xnd-snY55WGqZhpZBI27zDY8jFirIUq-FbRvmL8Y9sWdVexHpK3xfqTnahs9TuWrHo6vbZ5kPV9jKlElO7FSzsfRs5q1qmED5IdunrNzIPUZExk5rcGQT9nzNXm5Q-2ISDUzlbl8rVXdmW8BhMcSq2wTH9fE3fdA7H-0mq8NHmoaNHyYTcULmnuu'
        ),
        alt: '',
        fallback: '/images/shared/uk-campus.webp'
    },
    advisers: {
        src: lh3(
            'ALJJyrBL1bCIPDKH98PFPH1CQsh3Q8WInod-D7cKv4SsfhpLRLhf4CXbIt1wsYod0iXegcKiIYO2FgwpNyd51bBCueHPSbIHoiptONm5hlFqKnkoJYVSwAg7TGdq1QZLMkuOmZ5QW111nmTu0hOZ1uPzHkaQLgKAlBGfyfSTK7DdJFYnIFDpR3C1uCko66Bv9HZk9y1cR4r96bZAyWqOp7kQZgURAMrPQ5FBBhVmxFF-Nns70G93H71Xsx8GdU7LMGwW1oE'
        ),
        alt: 'London Language Club admissions advisers',
        fallback: '/images/home/advisors.webp'
    },
    /** Reviews section backdrop. */
    campus: {
        src: lh3(
            'ALJJyrA2DHDHJIFFBYz4SeklpKVXLSpzBdkrnxvYuykWIHT0l8Vrq3HtCLrxScKSYudny27QUYDzhsK2RI-4SbuvZeig5tcWbYwWebYKDB-iT85qDO5dmk5MOFUIE440tYCSo4SBWcBZ0VD6muAqrdwltpuGNIvDA4MmfqUuxcef_GF5a_0FkfZhv9FuNXRwtnBH0Q1owhFAx_G7ubMnHz1B95EiMuzp0kwFVI02CrDF86Wb7SbSAtukWPSuOwYekQ'
        ),
        alt: '',
        fallback: '/images/shared/students-corridor.webp'
    }
};
