import {
    BarChart3,
    BookOpen,
    FileText,
    FolderOpen,
    GraduationCap,
    Images,
    LayoutDashboard,
    type LucideIcon,
    Mail,
    Menu,
    MessageSquare,
    Quote,
    Radar,
    ScrollText,
    Search,
    Settings,
    Sparkles,
    UserPlus,
    Users
} from 'lucide-react';

import type { Role } from '@/lib/admin-api/types';

export interface NavEntry {
    href: string;
    label: string;
    icon: LucideIcon;
    /** Minimum role that sees (and can use) the screen. */
    minRole: Role;
    /** Key of a live count shown as a badge. */
    badge?: 'forms' | 'messages' | 'career';
    /** Only shown when the API reports the feature is configured. */
    feature?: 'aiBlogWriter';
    subtitle: string;
    /** Match nested routes too. */
    exact?: boolean;
}

/** Sidebar order follows the reference design; entries exist only for screens that are built. */
export const NAV: NavEntry[] = [
    {
        href: '/dashboard',
        label: 'Overview',
        icon: LayoutDashboard,
        minRole: 'editor',
        subtitle: 'Manage your content',
        exact: true
    },
    {
        href: '/dashboard/analytics',
        label: 'Analytics',
        icon: BarChart3,
        minRole: 'editor',
        subtitle: 'Website visitors, sources and AI crawlers'
    },
    {
        href: '/dashboard/courses',
        label: 'Courses',
        icon: GraduationCap,
        minRole: 'editor',
        subtitle: 'Manage your courses'
    },
    {
        href: '/dashboard/media',
        label: 'Media Library',
        icon: FolderOpen,
        minRole: 'editor',
        subtitle: 'Images and documents'
    },
    {
        href: '/dashboard/gallery',
        label: 'Gallery',
        icon: Images,
        minRole: 'editor',
        subtitle: 'Photos and video shorts on the website'
    },
    {
        href: '/dashboard/blog',
        label: 'Blog',
        icon: BookOpen,
        minRole: 'editor',
        subtitle: 'Write and publish articles'
    },
    {
        href: '/dashboard/ai-blog-writer',
        label: 'AI Blog Writer',
        icon: Sparkles,
        minRole: 'editor',
        feature: 'aiBlogWriter',
        subtitle: 'Import AI-written posts as drafts'
    },
    { href: '/dashboard/seo', label: 'SEO', icon: Search, minRole: 'editor', subtitle: 'Per-page metadata and schema' },
    {
        href: '/dashboard/visibility',
        label: 'AI Visibility',
        icon: Radar,
        minRole: 'admin',
        subtitle: 'Mentions in AI assistants and search'
    },
    { href: '/dashboard/pages', label: 'Pages', icon: FileText, minRole: 'editor', subtitle: 'Website page content' },
    {
        href: '/dashboard/testimonials',
        label: 'Testimonials',
        icon: Quote,
        minRole: 'editor',
        subtitle: 'Student reviews on the website'
    },
    {
        href: '/dashboard/navigation',
        label: 'Navigation',
        icon: Menu,
        minRole: 'editor',
        subtitle: 'Header, footer and mobile menus'
    },
    {
        href: '/dashboard/forms',
        label: 'Forms',
        icon: ScrollText,
        minRole: 'admin',
        badge: 'forms',
        subtitle: 'Form submissions'
    },
    {
        href: '/dashboard/messages',
        label: 'Messages',
        icon: MessageSquare,
        minRole: 'admin',
        badge: 'messages',
        subtitle: 'Contact form messages'
    },
    {
        href: '/dashboard/career',
        label: 'Career Enquiries',
        icon: Mail,
        minRole: 'admin',
        badge: 'career',
        subtitle: 'Join-our-team enquiries'
    },
    {
        href: '/dashboard/users',
        label: 'Admin Users',
        icon: Users,
        minRole: 'super_admin',
        subtitle: 'Accounts and roles'
    },
    {
        href: '/dashboard/settings',
        label: 'Site Settings',
        icon: Settings,
        minRole: 'admin',
        subtitle: 'Contact details, socials and defaults'
    }
];

export const ACCOUNT_NAV = {
    href: '/dashboard/account',
    label: 'My account',
    icon: UserPlus,
    subtitle: 'Profile and password'
};

export const findNav = (pathname: string): { label: string; subtitle: string } => {
    const entry = NAV.filter((n) =>
        n.exact ? pathname === n.href : pathname === n.href || pathname.startsWith(`${n.href}/`)
    ).sort((a, b) => b.href.length - a.href.length)[0];
    if (entry) return entry;
    if (pathname.startsWith(ACCOUNT_NAV.href)) return ACCOUNT_NAV;
    return { label: 'Dashboard', subtitle: 'Manage your content' };
};
