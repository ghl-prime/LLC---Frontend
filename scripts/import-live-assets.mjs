/**
 * Downloads every image (and video) the site uses from the live London Language Club website
 * (https://londonlanguageclub.co.uk) into `public/`, optimised for the web.
 *
 *   node scripts/import-live-assets.mjs            # skip files that already exist
 *   node scripts/import-live-assets.mjs --force    # re-download everything
 *   node scripts/import-live-assets.mjs --no-video # images only
 *
 * The design export hot-linked auth-gated Google (Stitch) URLs that cannot be fetched, so the live site is the
 * source of truth for all photography. Each entry maps a live upload → local public path.
 */
import { access, mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const publicDir = path.join(root, 'public');
const LIVE = 'https://londonlanguageclub.co.uk/wp-content/uploads/';
const force = process.argv.includes('--force');
const skipVideo = process.argv.includes('--no-video');
const UA = 'Mozilla/5.0 (compatible; LLC-site-asset-import/1.0)';

/** [source (path under /wp-content/uploads/ or absolute URL), public path, max width] */
const IMAGES = [
    // brand
    ['2025/09/logo.png', 'images/brand/logo-b08042.png', 0],
    ['2025/09/LLC-Logo-White.webp', 'images/brand/llc-logo-white-e6408b.webp', 0],
    ['2025/10/a58809f5bd3d66dce279ac3504fae0020f86f208.webp', 'images/brand/llc-crest.webp', 0],

    // shared
    ['2025/09/d4baa2dff0ac36e3c47a56f2a625c50f7dca5c95.webp', 'images/shared/cta-backdrop.webp', 1200],
    ['2025/09/image-287.webp', 'images/shared/cta-students.webp', 0],
    ['2025/09/0c812ddfcec366894e929f9543a5eae4bc61a448.webp', 'images/shared/uk-campus.webp', 0],
    ['2025/09/Frame-2147239577-2.webp', 'images/shared/contact-card-backdrop.webp', 800],
    ['2025/12/Rectangle-5-1.webp', 'images/shared/graduate.webp', 1920],
    [
        '2025/12/group-of-university-students-standing-in-corridor-2022-01-18-23-33-46-utc.jpg.webp',
        'images/shared/students-collaborating.webp',
        0
    ],
    ['2025/09/a984404f4389b7bed5d5d1f3a532d69503e11cfa.webp', 'images/shared/students-corridor.webp', 0],

    // home
    [
        '2025/12/making-friends-on-campus-cropped-shot-of-a-group-2022-10-07-20-31-35-utc.jpg.webp',
        'images/home/advisors.webp',
        0
    ],
    ['https://i.ytimg.com/vi/2X8yLzsykM4/maxresdefault.jpg', 'images/home/short-1.jpg', 1280],
    ['https://i.ytimg.com/vi/zEUDJqqEM2k/maxresdefault.jpg', 'images/home/short-2.jpg', 1280],
    ['https://i.ytimg.com/vi/myzUHwbelPg/maxresdefault.jpg', 'images/home/short-3.jpg', 1280],
    ['https://i.ytimg.com/vi/XWkdnKk0A0c/maxresdefault.jpg', 'images/home/short-4.jpg', 1280],
    ...[
        'student-1.jpg',
        'student-3.jpeg',
        'student-4.jpeg',
        'student-7.jpeg',
        'student-8.jpeg',
        'student-9.jpeg',
        'student-10.jpeg',
        'student-11.jpeg',
        'student-12.jpeg',
        'student-13.jpeg',
        'student-14.jpeg',
        'student-15-1.jpeg',
        'student-16-1.jpeg',
        'student-17.jpeg',
        'student-18.jpeg',
        'student-19.jpeg',
        'student-20.jpeg'
    ].map((file, index) => [`2026/09/${file}`, `images/home/life-${index + 1}.jpg`, 600]),

    // about
    ['2025/12/Rectangle-7.webp', 'images/about/hero.webp', 1920],
    ['2025/09/1bb496f8b7987589dfa99cc3cb47185e41e58799.webp', 'images/about/matrix-backdrop.webp', 0],
    ['2025/12/Rectangle-8.webp', 'images/about/student-portfolio.webp', 0],
    ['2025/10/Rectangle-11.webp', 'images/about/uk-map.webp', 0],
    ['2025/10/b6bb4e87b19c79d4080ebf3579c63445227b4436-scaled.webp', 'images/about/greater-manchester-video.webp', 1200],
    ['2025/09/3d5a269b2fbdb52ab4c3bad64e84ceef4b92f591.webp', 'images/about/sunderland-video.webp', 0],

    // courses
    ['2025/09/Rectangle-16-scaled.webp', 'images/courses/hero-campus.webp', 1920],
    ['2025/10/Rectangle-3-8.png', 'images/courses/hnd-construction-management.webp', 0],
    ['2025/10/Rectangle-15.png', 'images/courses/hnd-digital-technologies-cyber-security.webp', 0],
    ['2025/10/Rectangle-3-6.png', 'images/courses/tourism-and-events-management-fda.webp', 0],
    ['2025/10/Rectangle-4.png', 'images/courses/bsc-hons-computing.webp', 0],
    ['2025/10/Rectangle-3-10.png', 'images/courses/bsc-hons-psychology.webp', 0],
    ['2025/10/Rectangle-3-11.png', 'images/courses/bsc-hons-project-management.webp', 0],
    ['2025/10/Rectangle-12.png', 'images/courses/foundation-degree-hospitality-and-event-management-fda.webp', 0],
    ['2025/10/Rectangle-8.png', 'images/courses/bsc-hons-digital-marketing-and-management.webp', 0],
    ['2025/10/Rectangle-7.png', 'images/courses/bsc-hons-accounting-and-finance.webp', 0],
    ['2025/10/Rectangle-5.png', 'images/courses/ba-hons-graphic-design.webp', 0],
    ['2025/10/Rectangle-13.png', 'images/courses/llb-hons-law.webp', 0],
    ['2025/10/Rectangle-6.png', 'images/courses/foundation-degree-health-and-care-management-fdsc.webp', 0],
    ['2025/10/Rectangle-3-7.png', 'images/courses/foundation-degree-computing-and-digital-futures-fdsc.webp', 0],
    ['2025/10/Rectangle-1-1.png', 'images/courses/foundation-degree-business-and-innovation-fda.webp', 0],
    ['2025/10/Rectangle-3-9.png', 'images/courses/bsc-hons-supply-chain-management.webp', 0],
    ['2025/10/Rectangle-11.png', 'images/courses/ba-hons-criminology-and-psychology.webp', 0],

    // medical foundation
    ['2026/06/medical-hero-bg.webp', 'images/medical-foundation/hero.webp', 1920],
    ['2026/06/Programme-Overview%E2%80%8B.webp', 'images/medical-foundation/doctors.webp', 1200],
    ['2026/06/University-of-Central-Lancashire-UCLan.jpg', 'images/medical-foundation/partners/uclan.jpg', 0],
    ['2026/06/University-of-Buckingham-Medical-School.jpg', 'images/medical-foundation/partners/buckingham.jpg', 0],
    ['2026/06/RCSI-University-of-Medicine-Health-Sciences.jpg', 'images/medical-foundation/partners/rcsi.jpg', 0],
    ['2026/06/RCSI-UCD-Malaysia-Campus.jpg', 'images/medical-foundation/partners/rcsi-ucd-malaysia.jpg', 0],
    ['2026/06/St.-Georges-University.jpg', 'images/medical-foundation/partners/st-georges.jpg', 0],
    ['2026/06/European-University-Cyprus.jpg', 'images/medical-foundation/partners/european-university-cyprus.jpg', 0],
    ['2026/06/University-of-Nicosia-Medical-School.jpg', 'images/medical-foundation/partners/nicosia.jpg', 0],
    ['2026/06/Partner-University.jpg', 'images/medical-foundation/partners/sarajevo-school.jpg', 0],
    ['2026/06/Medical-University-of-the-Americas.jpg', 'images/medical-foundation/partners/mua.jpg', 0],

    // services
    ['2025/12/Rectangle-7-1.webp', 'images/services/hero.webp', 1920],
    ['2025/12/Rectangle-12-1.webp', 'images/services/advisor-partnering.webp', 0],
    ['2025/10/84cbb87f15f6caa87f14467ee4a5d90627050025-scaled.webp', 'images/services/application-video.webp', 1200],
    ['2025/12/Frame-2147226815.webp', 'images/services/tailored-training.webp', 0],
    ['2025/12/Frame-2147226816.webp', 'images/services/test-guidance.webp', 0],
    ['2025/12/Frame-2147226817.webp', 'images/services/mock-practice.webp', 0],

    // blog
    ['2025/12/Rectangle-16-3.webp', 'images/blog/hero.webp', 1920],
    [
        '2026/10/English-Language-Courses-in-London-for-International-Students.jpg',
        'images/blog/english-language-courses-london.jpg',
        900
    ],
    ['2026/10/russell-group-universities.jpeg', 'images/blog/russell-group-universities.jpg', 900],
    ['2026/10/how-to-start-a-personal-statement.jpg', 'images/blog/personal-statement-openings.jpg', 900],
    ['2026/10/uk-university-open-days.jpg', 'images/blog/university-open-days.jpg', 900],
    ['2026/10/how-to-choose-your-5-UCAS-choices.jpg', 'images/blog/ucas-choices.jpg', 900],
    ['2026/09/Criminology-and-Psychology-Degree-UK-Jobs-Courses.jpg', 'images/blog/criminology-psychology-degree.jpg', 900],

    // career / contact
    ['2025/12/Rectangle-16-4.webp', 'images/career/hero.webp', 1920],
    ['2025/12/Rectangle-16-5.webp', 'images/contact/hero.webp', 1920]
];

const VIDEOS = [
    ['https://storage.googleapis.com/msgsndr/Un47b56ZGtvFVsnznx3f/media/69244ad2a5fc8dda70bfe359.mp4', 'videos/hero.mp4'],
    ['2025/12/LLC-New-Script-Video-2-02.mp4', 'videos/llc-intro.mp4'],
    ['2025/12/LLC-ADS-University-Of-Greater-Manchester-Upco-New2.mp4', 'videos/university-of-greater-manchester.mp4'],
    ['2025/12/LLC-ADS-Sunderland-Upcoming-Intake-new.mp4', 'videos/sunderland-upcoming-intake.mp4'],
    ['2025/12/LLC-AI-1-1-every-2-month.mp4', 'videos/application-support.mp4']
];

async function exists(file) {
    try {
        await access(file);
        return true;
    } catch {
        return false;
    }
}

async function download(source) {
    const url = source.startsWith('http') ? source : LIVE + source;
    const response = await fetch(url, { headers: { 'User-Agent': UA } });
    if (!response.ok) throw new Error(`${response.status} ${url}`);
    return Buffer.from(await response.arrayBuffer());
}

async function encode(buffer, target, maxWidth) {
    let pipeline = sharp(buffer, { animated: false }).rotate();
    if (maxWidth) pipeline = pipeline.resize({ width: maxWidth, withoutEnlargement: true });
    const ext = path.extname(target).toLowerCase();
    if (ext === '.webp') return pipeline.webp({ quality: 82, alphaQuality: 100 }).toBuffer();
    if (ext === '.png') return pipeline.png({ compressionLevel: 9 }).toBuffer();
    return pipeline.jpeg({ quality: 80, mozjpeg: true }).toBuffer();
}

async function main() {
    let failures = 0;
    for (const [source, rel, maxWidth] of IMAGES) {
        const out = path.join(publicDir, rel);
        if (!force && (await exists(out))) continue;
        try {
            await mkdir(path.dirname(out), { recursive: true });
            await writeFile(out, await encode(await download(source), out, maxWidth));
            console.log('image ', rel);
        } catch (error) {
            failures += 1;
            console.error('FAILED', rel, error.message);
        }
    }
    if (!skipVideo) {
        for (const [source, rel] of VIDEOS) {
            const out = path.join(publicDir, rel);
            if (!force && (await exists(out))) continue;
            try {
                await mkdir(path.dirname(out), { recursive: true });
                await writeFile(out, await download(source));
                console.log('video ', rel);
            } catch (error) {
                failures += 1;
                console.error('FAILED', rel, error.message);
            }
        }
    }
    if (failures) process.exit(1);
}

main();
