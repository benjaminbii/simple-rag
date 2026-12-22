import type { IconName } from '../components/ui/Icon';

/**
 * Defines the structure of a Help Center category.
 */
export interface Category {
    /** Unique identifier for the category. */
    id: string;

    /** Category title displayed to visitors. */
    title: string;

    /** Short explanation of the category. */
    description: string;

    /** Icon representing the category. */
    icon: IconName;

    /** URL used to navigate to the category. */
    href: string;
}

/**
 * Available Help Center categories.
 *
 * Shared between the homepage and Help Center so that
 * category information is maintained in one place.
 */
export const categories: Category[] = [
    {
        id: 'getting-started',
        title: 'Getting Started',
        description: 'Learn the basics and get up and running with TensorPass.',
        icon: 'book-open',
        href: '/help/getting-started',
    },
    {
        id: 'account',
        title: 'Account Management',
        description: 'Manage your account, profile, and personal settings.',
        icon: 'user-round',
        href: '/help/account',
    },
    {
        id: 'billing',
        title: 'Billing & Payments',
        description: 'Find information about subscriptions, invoices, and payments.',
        icon: 'credit-card',
        href: '/help/billing',
    },
    {
        id: 'test2',
        title: 'Test 2',
        description: 'Find information about subscriptions, invoices, and payments.',
        icon: 'credit-card',
        href: '/help/billing',
    },
    {
        id: 'test3',
        title: 'Test 3',
        description: 'Find information about subscriptions, invoices, and payments.',
        icon: 'credit-card',
        href: '/help/billing',
    },
    {
        id: 'security',
        title: 'Security & Privacy',
        description: 'Learn how we protect your account and personal information.',
        icon: 'shield-check',
        href: '/help/security',
    },
    {
        id: 'monthly',
        title: 'monthly & Privacy',
        description: 'Learn how we protect your account and personal information.',
        icon: 'shield-check',
        href: '/help/monthly',
    },
];