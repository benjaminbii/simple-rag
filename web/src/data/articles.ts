import type { IconName } from '../components/ui/Icon';

/**
 * Describes the information required to display a help article.
 */
export interface Article {
    /** Unique identifier for the article. */
    id: string;

    /** Article title displayed to visitors. */
    title: string;

    /** Short summary of the article. */
    description: string;

    /** Category the article belongs to. */
    category: string;

    /** Estimated reading time in minutes. */
    readingTime: number;

    /** Icon representing the article category. */
    icon: IconName;

    /** URL used to navigate to the article. */
    href: string;
}

/**
 * Sample popular articles.
 *
 * This temporary data allows us to build the interface
 * before connecting it to the Help Center API.
 */
export const popularArticles: Article[] = [
    {
        id: 'getting-started',
        title: 'Getting started with TensorPass',
        description:
            'Everything you need to know to get started and make the most of TensorPass.',
        category: 'Getting Started',
        readingTime: 4,
        icon: 'book-open',
        href: '/help/articles/getting-started',
    },
    {
        id: 'account-settings',
        title: 'Managing your account settings',
        description:
            'Learn how to update your profile, manage preferences, and customize your account.',
        category: 'Account Management',
        readingTime: 3,
        icon: 'user-round',
        href: '/help/articles/account-settings',
    },
    {
        id: 'billing-payments',
        title: 'Understanding billing and payments',
        description:
            'Find out how subscriptions, invoices, and payment methods work.',
        category: 'Billing & Payments',
        readingTime: 5,
        icon: 'credit-card',
        href: '/help/articles/billing-payments',
    },
];

/**
 * Returns the most popular articles for the homepage.
 *
 * Keeping this function separate makes it easier to replace
 * the sample data with an API request in the future.
 */
export const getPopularArticles = (): Article[] => {
    return popularArticles;
};
