import Link from 'next/link';

import { UserPlus } from 'lucide-react';

import { BrandLogo } from '@/components/layout/brand-logo';
import { ChromeContainer } from '@/components/layout/chrome-container';
import { CoursesMenu, type MenuSubject } from '@/components/layout/courses-menu';
import { HeaderShell } from '@/components/layout/header-shell';
import { MobileNav } from '@/components/layout/mobile-nav';
import { NavDropdown } from '@/components/layout/nav-dropdown';
import { NavLink } from '@/components/layout/nav-link';
import { navDropdowns } from '@/content/navigation';
import { getCourseCards, getNavigation, getSiteConfig } from '@/lib/api';
import { coursePath } from '@/lib/courses';
import type { Course } from '@/types';

const navItemClasses = 'type-nav whitespace-nowrap transition-colors duration-150';

const MENU_PER_LEVEL = 6;

/** `1 year (Full-time) or 2 years (Part-time)` → `1 year`. */
const shortDuration = (duration?: string) => (duration ?? '').split(/\s*\(|\s+or\s+|\s*\//i)[0].trim();

/** Groups courses by subject (largest first) with level counts and a few courses per level for the mega menu. */
function menuSubjects(courses: ReadonlyArray<Course>): MenuSubject[] {
    const bySubject = new Map<string, Course[]>();
    for (const course of courses) {
        if (!course.category) continue;
        bySubject.set(course.category, [...(bySubject.get(course.category) ?? []), course]);
    }
    return [...bySubject.entries()]
        .toSorted((a, b) => b[1].length - a[1].length)
        .map(([name, list]) => {
            const levelCounts = new Map<string, number>();
            for (const course of list) {
                const level = course.level ?? 'Other';
                levelCounts.set(level, (levelCounts.get(level) ?? 0) + 1);
            }
            const levels = [...levelCounts.entries()]
                .toSorted((a, b) => b[1] - a[1])
                .map(([level, count]) => ({ name: level, count }));
            // Interleave levels so "All" shows a mix, keeping at most MENU_PER_LEVEL per level.
            const perLevel = levels.map((level) =>
                list.filter((course) => (course.level ?? 'Other') === level.name).slice(0, MENU_PER_LEVEL)
            );
            const picked: Course[] = [];
            for (let i = 0; i < MENU_PER_LEVEL; i++) for (const group of perLevel) if (group[i]) picked.push(group[i]);
            return {
                name,
                count: list.length,
                href: `/courses?${new URLSearchParams({ category: name })}#directory`,
                levels,
                image: list.find((course) => course.image?.src)?.image,
                courses: picked.map((course) => ({
                    title: course.directoryTitle ?? course.title,
                    href: coursePath(course),
                    level: course.level ?? 'Other',
                    duration: shortDuration(course.duration)
                }))
            };
        });
}

const ADVISER = {
    title: 'Not sure which course?',
    text: 'Tell us your goals and grades. An adviser will shortlist courses that fit, for free.',
    cta: { label: 'Talk to an adviser', href: '/contact' },
    image: { src: '/images/home/life-4.jpg', alt: 'LLC students together outside a partner university' }
};

/** White sticky header (68px, 60px once scrolled) with soft shadow - logo, Poppins 16/600 menu, rounded "Join With Us" CTA. */
export async function Header() {
    const [site, { mainNav, mobileExtraNav, headerCta, topBarCta }, courses] = await Promise.all([
        getSiteConfig(),
        getNavigation(),
        getCourseCards()
    ]);
    const subjects = menuSubjects(courses);
    return (
        <HeaderShell>
            <ChromeContainer className='flex h-[64px] items-center justify-between gap-6 transition-[height] duration-200 group-data-[scrolled=true]:h-[56px] lg:h-[68px] lg:group-data-[scrolled=true]:h-[60px]'>
                <Link href='/' className='flex shrink-0 items-center' aria-label='London Language Club - Home'>
                    <BrandLogo
                        className={
                            'h-[46px] transition-[height] duration-200 group-data-[scrolled=true]:h-[40px] lg:h-[48px] lg:group-data-[scrolled=true]:h-[42px]'
                        }
                        priority
                        sizes='110px'
                    />
                </Link>

                <nav aria-label='Main' className='hidden items-center gap-7 self-stretch xl:flex'>
                    {mainNav.map((item) =>
                        item.href === '/courses' && subjects.length > 0 ? (
                            <CoursesMenu
                                key={item.href}
                                label={item.label}
                                href={item.href}
                                subjects={subjects}
                                total={courses.length}
                                adviser={ADVISER}
                                className={navItemClasses}
                            />
                        ) : navDropdowns[item.href] ? (
                            <NavDropdown
                                key={item.href}
                                label={item.label}
                                href={item.href}
                                items={navDropdowns[item.href] ?? []}
                                className={navItemClasses}
                            />
                        ) : item.external ? (
                            <a
                                key={item.href}
                                href={item.href}
                                className={`${navItemClasses} text-text hover:text-primary`}>
                                {item.label}
                            </a>
                        ) : (
                            <NavLink
                                key={item.href}
                                href={item.href}
                                className={navItemClasses}
                                activeClassName='text-primary'
                                inactiveClassName='text-text hover:text-primary'>
                                {item.label}
                            </NavLink>
                        )
                    )}
                </nav>

                <div className='flex items-center gap-2'>
                    <Link
                        href={headerCta.href}
                        className='btn-primary inline-flex h-[42px] items-center gap-2 rounded-control px-4 type-pill btn-premium'>
                        <UserPlus className='size-4' aria-hidden='true' />
                        {headerCta.label}
                    </Link>
                    <MobileNav
                        items={[...mainNav, ...mobileExtraNav].concat(
                            mobileExtraNav.some((i) => i.href === '/gallery')
                                ? []
                                : [{ label: 'Gallery', href: '/gallery' }]
                        )}
                        cta={topBarCta}
                        phones={site.phones}
                        email={site.email}
                    />
                </div>
            </ChromeContainer>
        </HeaderShell>
    );
}
