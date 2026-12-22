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
export const articles: Article[] = [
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
        id: 'subscription-plans',
        title: 'Understanding subscription plans',
        description:
            'Learn about subscription options and the information to consider when choosing a plan.',
        categoryId: 'billing',
        category: 'Billing & Payments',
        readingTime: 4,
        icon: 'credit-card',
        href: '/help/articles/subscription-plans',
        content: [
            {
                heading: 'Understanding subscriptions',
                paragraphs: [
                    'Subscriptions provide access to services according to the terms of a selected plan.',
                    'Review the available subscription information to understand the options presented to you.',
                ],
            },
            {
                heading: 'Choosing a subscription',
                paragraphs: [
                    'Compare the available plan information before making a subscription decision. Check the applicable terms and pricing in the official product documentation.',
                ],
            },
        ],
    },
    {
        id: 'invoices-and-receipts',
        title: 'Understanding invoices and receipts',
        description:
            'Learn about invoices, payment records, and receipts.',
        categoryId: 'billing',
        category: 'Billing & Payments',
        readingTime: 3,
        icon: 'credit-card',
        href: '/help/articles/invoices-and-receipts',
        content: [
            {
                heading: 'Understanding invoices',
                paragraphs: [
                    'Invoices provide a record of charges associated with a purchase or subscription.',
                    'Review the invoice information available to understand the charges being presented.',
                ],
            },
            {
                heading: 'Keeping payment records',
                paragraphs: [
                    'Keep copies of relevant invoices and receipts for your personal records.',
                ],
            },
        ],
    },

    {
        id: 'creating-an-account',
        title: 'Creating your TensorPass account',
        description:
            'An introduction to account registration and the information you may need.',
        categoryId: 'getting-started',
        category: 'Getting Started',
        readingTime: 3,
        icon: 'book-open',
        href: '/help/articles/creating-an-account',
        content: [
            {
                heading: 'Before you begin',
                paragraphs: [
                    'Before creating an account, familiarize yourself with the platform and review any registration requirements provided by TensorPass.',
                ],
            },
            {
                heading: 'Account registration',
                paragraphs: [
                    'Follow the registration instructions presented by the platform and provide the information requested.',
                    'Always review the information you submit to make sure it is accurate.',
                ],
            },
        ],
    },
    {
        id: 'navigating-the-platform',
        title: 'Navigating the TensorPass platform',
        description:
            'Get familiar with the platform interface and find your way around.',
        categoryId: 'getting-started',
        category: 'Getting Started',
        readingTime: 4,
        icon: 'book-open',
        href: '/help/articles/navigating-the-platform',
        content: [
            {
                heading: 'Understanding the interface',
                paragraphs: [
                    'Take some time to explore the platform interface and become familiar with its available sections.',
                    'Look for navigation links and tools that help you access the features you need.',
                ],
            },
            {
                heading: 'Finding help',
                paragraphs: [
                    'The Help Center provides guidance and reference material when you need assistance using the platform.',
                ],
            },
        ],
    },
    {
        id: 'troubleshooting-common-issues',
        title: 'Troubleshooting common issues',
        description:
            'Learn some basic steps to take when something does not work as expected.',
        categoryId: 'getting-started',
        category: 'Getting Started',
        readingTime: 4,
        icon: 'book-open',
        href: '/help/articles/troubleshooting-common-issues',
        content: [
            {
                heading: 'Start with the basics',
                paragraphs: [
                    'If something does not work as expected, first check your internet connection and refresh the page.',
                    'Make sure you are using an up-to-date browser.',
                ],
            },
            {
                heading: 'When you still need help',
                paragraphs: [
                    'If the issue continues, document what happened and include any error messages when contacting the appropriate support team.',
                ],
            },
        ],
    },

    {
        id: 'updating-profile',
        title: 'Updating your profile information',
        description:
            'Learn about keeping your personal profile information up to date.',
        categoryId: 'account',
        category: 'Account Management',
        readingTime: 3,
        icon: 'user-round',
        href: '/help/articles/updating-profile',
        content: [
            {
                heading: 'Your profile information',
                paragraphs: [
                    'Your profile contains information associated with your account.',
                    'Review your profile details periodically to make sure the information remains accurate.',
                ],
            },
            {
                heading: 'Keeping your information current',
                paragraphs: [
                    'If profile editing is available, follow the instructions provided by the platform to update your information.',
                ],
            },
        ],
    },
    {
        id: 'changing-account-preferences',
        title: 'Changing your account preferences',
        description:
            'Understand how account preferences help customize your experience.',
        categoryId: 'account',
        category: 'Account Management',
        readingTime: 3,
        icon: 'user-round',
        href: '/help/articles/changing-account-preferences',
        content: [
            {
                heading: 'Understanding preferences',
                paragraphs: [
                    'Account preferences determine certain aspects of how you interact with a platform.',
                    'Explore the available settings to understand which options can be customized.',
                ],
            },
            {
                heading: 'Reviewing your preferences',
                paragraphs: [
                    'Check the available preference settings and consult the official product documentation before making changes.',
                ],
            },
        ],
    },
    {
        id: 'account-access',
        title: 'Managing account access',
        description:
            'Learn about account access and keeping your account information secure.',
        categoryId: 'account',
        category: 'Account Management',
        readingTime: 4,
        icon: 'user-round',
        href: '/help/articles/account-access',
        content: [
            {
                heading: 'Accessing your account',
                paragraphs: [
                    'Use the account access options provided by the platform to manage how you sign in.',
                    'Keep your sign-in information private and avoid sharing account credentials.',
                ],
            },
            {
                heading: 'Getting assistance',
                paragraphs: [
                    'If you experience problems accessing your account, consult the official support resources for assistance.',
                ],
            },
        ],
    },

    {
        id: 'payment-methods',
        title: 'Understanding payment methods',
        description:
            'Learn about payment methods and the information associated with them.',
        categoryId: 'billing',
        category: 'Billing & Payments',
        readingTime: 3,
        icon: 'credit-card',
        href: '/help/articles/payment-methods',
        content: [
            {
                heading: 'Payment methods',
                paragraphs: [
                    'Payment methods are used to complete transactions associated with a service or subscription.',
                    'Review the payment options presented by the platform to understand which methods are supported.',
                ],
            },
            {
                heading: 'Managing payment information',
                paragraphs: [
                    'Always use the payment management options provided by the official platform and keep your payment information secure.',
                ],
            },
        ],
    },
    {
        id: 'subscription-management',
        title: 'Managing your subscriptions',
        description:
            'Understand the basics of reviewing and managing subscriptions.',
        categoryId: 'billing',
        category: 'Billing & Payments',
        readingTime: 4,
        icon: 'credit-card',
        href: '/help/articles/subscription-management',
        content: [
            {
                heading: 'Reviewing subscriptions',
                paragraphs: [
                    'Subscription management helps you understand the services and plans associated with your account.',
                    'Review the subscription details and applicable terms before making changes.',
                ],
            },
            {
                heading: 'Making subscription changes',
                paragraphs: [
                    'Follow the official platform instructions when changing or managing a subscription.',
                ],
            },
        ],
    },
    {
        id: 'billing-questions',
        title: 'Common billing questions',
        description:
            'Find guidance on understanding billing information and resolving common questions.',
        categoryId: 'billing',
        category: 'Billing & Payments',
        readingTime: 4,
        icon: 'credit-card',
        href: '/help/articles/billing-questions',
        content: [
            {
                heading: 'Reviewing billing information',
                paragraphs: [
                    'If you have questions about a charge, start by reviewing the relevant billing information and available transaction records.',
                ],
            },
            {
                heading: 'Getting billing assistance',
                paragraphs: [
                    'If something remains unclear, contact the appropriate support team with the relevant transaction details. Avoid sharing sensitive payment credentials.',
                ],
            },
        ],
    },

    {
        id: 'account-security',
        title: 'Keeping your account secure',
        description:
            'Explore general practices that help protect your account and personal information.',
        categoryId: 'security',
        category: 'Security & Privacy',
        readingTime: 4,
        icon: 'shield-check',
        href: '/help/articles/account-security',
        content: [
            {
                heading: 'Protecting your account',
                paragraphs: [
                    'Keeping your account secure starts with protecting your sign-in credentials and being careful when accessing your account on shared devices.',
                    'Avoid sharing passwords or other sensitive account information with anyone.',
                ],
            },
            {
                heading: 'Good security practices',
                paragraphs: [
                    'Use strong, unique passwords and remain cautious of unexpected messages asking you to reveal personal information.',
                    'Review the security guidance provided by the official platform.',
                ],
            },
        ],
    },
    {
        id: 'privacy-and-personal-data',
        title: 'Understanding privacy and personal data',
        description:
            'Learn about personal information and the importance of protecting your privacy.',
        categoryId: 'security',
        category: 'Security & Privacy',
        readingTime: 4,
        icon: 'shield-check',
        href: '/help/articles/privacy-and-personal-data',
        content: [
            {
                heading: 'Understanding personal data',
                paragraphs: [
                    'Personal data refers to information that can identify or relate to an individual.',
                    'Understand what information you provide when using a platform and review its privacy documentation.',
                ],
            },
            {
                heading: 'Protecting your privacy',
                paragraphs: [
                    'Be mindful of the information you share online and avoid submitting sensitive details through untrusted channels.',
                    'Consult the official privacy policy to understand how TensorPass handles personal information.',
                ],
            },
        ],
    },

];
/**
 * A smaller selection of articles featured on the homepage.
 * The full collection remains available through the articles export.
 */
export const popularArticles: Article[] = articles.slice(0, 3);

/**
 * Returns the most popular articles for the homepage.
 *
 * Keeping this function separate makes it easier to replace
 * the sample data with an API request in the future.
 */
export const getPopularArticles = (): Article[] => {
    return popularArticles;
};
