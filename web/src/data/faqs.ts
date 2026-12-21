/**
 * Defines the structure of a frequently asked question.
 */
export interface FAQ {
    /** Unique identifier for the question. */
    id: string;

    /** Question displayed in the FAQ section. */
    question: string;

    /** Answer revealed when the question is expanded. */
    answer: string;
}

/**
 * Sample frequently asked questions.
 *
 * These answers are placeholders until we connect
 * the Help Center content to the backend.
 */
export const faqs: FAQ[] = [
    {
        id: 'getting-started',
        question: 'How do I get started with TensorPass?',
        answer:
            'Start by creating your account and completing the initial setup. You can then explore the available features and follow our getting-started guides.',
    },
    {
        id: 'account',
        question: 'How can I manage my account?',
        answer:
            'You can manage your account details and preferences through your account settings. There you can review and update the information associated with your profile.',
    },
    {
        id: 'billing',
        question: 'Where can I find information about billing?',
        answer:
            'Visit the billing section of our Help Center to learn about subscriptions, invoices, payment methods, and billing-related questions.',
    },
    {
        id: 'security',
        question: 'How is my account information protected?',
        answer:
            'TensorPass provides security and privacy information through its support resources. Visit our Security & Privacy category for more details.',
    },
];
