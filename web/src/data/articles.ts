import type { IconName } from '../components/ui/Icon';

/**
 * Describes the information required to display a help article.
 */
export interface Article {
    /** Unique identifier used in article URLs. */
    id: string;

    /** Article title displayed to visitors. */
    title: string;

    /** Short summary of the article. */
    description: string;

    /** ID of the category this article belongs to. */
    categoryId: string;

    /** Display name of the article's category. */
    category: string;

    /** Estimated reading time in minutes. */
    readingTime: number;

    /** Icon representing the article category. */
    icon: IconName;

    /** URL used to navigate to the article. */
    href: string;

    /** Full article content displayed on its detail page. */
    content: {
        heading: string;
        paragraphs: string[];
    }[];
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
        categoryId: 'getting-started',
        category: 'Getting Started',
        readingTime: 4,
        icon: 'book-open',
        href: '/help/articles/getting-started',

        content: [
            {
                heading: 'Welcome to TensorPass',
                paragraphs: [
                    'Welcome to TensorPass! This guide introduces the platform and helps you understand how to get started.',
                    'Explore the available resources to learn about the features and tools provided by TensorPass.',
                ],
            },
            {
                heading: 'Getting started',
                paragraphs: [
                    'Begin by familiarizing yourself with the platform and its available features.',
                    'You can explore our Help Center whenever you need additional guidance.',
                ],
            },
        ],
    },
    {
        id: 'account-settings',
        title: 'Managing your account settings',
        description:
            'Learn how to update your profile, manage preferences, and customize your account.',
        categoryId: 'account',
        category: 'Account Management',
        readingTime: 3,
        icon: 'user-round',
        href: '/help/articles/account-settings',
        content: [
            {
                heading: 'Managing your account',
                paragraphs: [
                    'Your account settings help you manage the information and preferences associated with your TensorPass account.',
                    'Review your account details regularly to keep your information up to date.',
                ],
            },
            {
                heading: 'Account preferences',
                paragraphs: [
                    'Explore the available account preferences to understand how your account can be configured.',
                ],
            },
        ],
    },
    {
        id: 'billing-payments',
        title: 'Understanding billing and payments',
        description:
            'Find out how subscriptions, invoices, and payment methods work.',
        categoryId: 'billing',
        category: 'Billing & Payments',
        readingTime: 5,
        icon: 'credit-card',
        href: '/help/articles/billing-payments',
        content: [
            {
                heading: 'Understanding billing',
                paragraphs: [
                    'This guide introduces billing and payment information available to TensorPass users.',
                    'You can use the billing resources to understand subscriptions, invoices, and payment methods.',
                ],
            },
            {
                heading: 'Payment information',
                paragraphs: [
                    'Review the available payment information and billing documentation for guidance on managing payments.',
                ],
            },
        ],
    },
    {
        id: 'billing-payment',
        title: 'Understanding billing and payments',
        description:
            'Find out how subscriptions, invoices, and payment methods work.',
        categoryId: 'billing',
        category: 'Billing & Payments',
        readingTime: 5,
        icon: 'credit-card',
        href: '/help/articles/billing-payments',
        content: [
            {
                heading: 'Understanding billing',
                paragraphs: [
                    'This guide introduces billing and payment information available to TensorPass users.',
                    'You can use the billing resources to understand subscriptions, invoices, and payment methods.',
                ],
            },
            {
                heading: 'Payment information',
                paragraphs: [
                    'Review the available payment information and billing documentation for guidance on managing payments.',
                ],
            },
        ],
    },
    {
        id: 'monthly-payments',
        title: 'Understanding billing and payments',
        description:
            'Find out how subscriptions, invoices, and payment methods work.',
        categoryId: 'monthly',
        category: 'Billing & Payments',
        readingTime: 5,
        icon: 'credit-card',
        href: '/help/articles/billing-payments',
        content: [
            {
                heading: 'Understanding billing',
                paragraphs: [
                    'This guide introduces billing and payment information available to TensorPass users.',
                    'You can use the billing resources to understand subscriptions, invoices, and payment methods.',
                ],
            },
            {
                heading: 'Payment information',
                paragraphs: [
                    'Review the available payment information and billing documentation for guidance on managing payments.',
                ],
            },
        ],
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
