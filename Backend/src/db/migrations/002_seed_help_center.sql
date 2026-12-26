
-- Seed initial Help Center categories and verified documentation.
-- ON CONFLICT makes this migration safe to run again.

INSERT INTO categories (name, slug, description)
VALUES
(
    'Getting Started',
    'getting-started',
    'Understand AI Connect and how it works.'
),
(
    'Installation & Setup',
    'installation-setup',
    'Install AI Connect and configure your website.'
),
(
    'Integrations',
    'integrations',
    'Explore the frameworks and integrations supported by AI Connect.'
)
ON CONFLICT (slug) DO NOTHING;


-- Article 1: Introduction to AI Connect
INSERT INTO articles (
    category_id,
    title,
    slug,
    description,
    content,
    status,
    published_at
)
SELECT
    c.id,
    'What is AI Connect?',
    'what-is-ai-connect',
    'Learn what AI Connect does and how it brings AI features to websites.',
    $article$
# What is AI Connect?

AI Connect is TensorPass's open-source SDK for adding AI features to websites.

It allows a website to provide experiences such as:

- AI-powered chat.
- Search interfaces that provide answers.
- AI features that use the visitor's own AI account.

Instead of requiring the website owner to pay for every AI response through a provider API key, AI Connect allows visitors to use their own AI accounts through AI Wallet.

## How does it work?

AI Connect connects your website to the visitor's AI Wallet.

The wallet communicates with the visitor's chosen AI provider and returns the response to your website.

Your website can also provide its own data and tools through an MCP server.

## Supported AI providers

The README describes support for accounts and providers including:

- ChatGPT
- Claude
- Gemini
- Grok
- OpenRouter

API keys are also supported through AI Wallet.

## Learn more

Visit the [official AI Connect repository](https://github.com/tensorpass/aiconnect).
$article$,
    'published',
    NOW()
FROM categories c
WHERE c.slug = 'getting-started'
ON CONFLICT (slug) DO NOTHING;


-- Article 2: How AI Connect works
INSERT INTO articles (
    category_id,
    title,
    slug,
    description,
    content,
    status,
    published_at
)
SELECT
    c.id,
    'How AI Connect works',
    'how-ai-connect-works',
    'Understand how requests travel between your website, AI Wallet, and the AI provider.',
    $article$
# How AI Connect works

AI Connect connects your website to the visitor's AI Wallet, which communicates with their chosen AI provider.

A typical request follows this process:

1. Your website initializes the AI Connect client.
2. The visitor connects and approves your website through AI Wallet.
3. AI Connect reads available tools from your MCP server, when configured.
4. The visitor sends a message.
5. AI Wallet sends the request to the selected AI provider.
6. The provider streams its response back through the wallet.
7. If the model requests a tool, AI Connect calls the corresponding tool on your MCP server.
8. The result is returned to the model so it can complete its answer.

## What is MCP?

MCP stands for Model Context Protocol.

AI Connect can use an MCP server to expose your website's data and tools to the visitor's AI model.

For example, a website could expose documentation search or catalog lookup tools.

Your website remains responsible for its own data and tools.

## Further reading

See the [AI Connect README](https://github.com/tensorpass/aiconnect) for the request flow and examples.
$article$,
    'published',
    NOW()
FROM categories c
WHERE c.slug = 'getting-started'
ON CONFLICT (slug) DO NOTHING;


-- Article 3: React installation
INSERT INTO articles (
    category_id,
    title,
    slug,
    description,
    content,
    status,
    published_at
)
SELECT
    c.id,
    'Install AI Connect with React',
    'install-ai-connect-with-react',
    'Install the AI Connect packages and initialize them in a React application.',
    $article$
# Install AI Connect with React

AI Connect provides React packages for integrating AI chat experiences into your application.

## Requirements

The React package requires React 19 or later.

You should also have Node.js and an existing React project.

## Step 1: Install the packages

Run this command in your project:

```bash
npm install @tensorpass/aiconnect @tensorpass/aiconnect-react
```

The React package depends on the AI Connect design package, so you do not need to install that package separately.

## Step 2: Configure the client

Create a site key through TensorPass and add it to your Vite environment file:

```env
VITE_TENSORPASS_SITE_KEY=tpk_your_site_key
```

Initialize the client in your application's entry point:

```tsx
import { AiConnect } from '@tensorpass/aiconnect';
import { AiConnectProvider } from '@tensorpass/aiconnect-react';
import '@tensorpass/aiconnect-react/styles.css';

const client = new AiConnect({
  siteKey: import.meta.env.VITE_TENSORPASS_SITE_KEY,
});
```

## Step 3: Wrap your application

Wrap your React application with the provider:

```tsx
<AiConnectProvider client={client} locale="en">
  <App />
</AiConnectProvider>
```

The provider makes the AI Connect functionality available to your React components.

## Next steps

Explore the [official React quickstart](https://github.com/tensorpass/aiconnect) for examples of chat components and custom chat interfaces.
$article$,
    'published',
    NOW()
FROM categories c
WHERE c.slug = 'installation-setup'
ON CONFLICT (slug) DO NOTHING;


-- Article 4: Creating a site key
INSERT INTO articles (
    category_id,
    title,
    slug,
    description,
    content,
    status,
    published_at
)
SELECT
    c.id,
    'How to create your AI Connect site key',
    'create-ai-connect-site-key',
    'Learn how to generate and configure a site key for your website.',
    $article$
# How to create your AI Connect site key

Every website using AI Connect needs a site key.

The key starts with `tpk_` and identifies your website to AI Connect. According to the README, the key is public and does not grant access by itself.

## Option 1: Use the command line

Run:

```bash
npx @tensorpass/aiconnect site-key your-domain.com
```

This command opens a browser sign-in flow and creates a site key.

It requires Node.js, which includes `npx`.

## Option 2: Use the TensorPass dashboard

You can also create, copy, and revoke site keys from the Your sites page:

https://plan.tensorpass.app/sites

## Configure your environment

For a Vite application, add the key to `.env.local`:

```env
VITE_TENSORPASS_SITE_KEY=tpk_your_site_key
```

Then access it in your application:

```ts
const siteKey = import.meta.env.VITE_TENSORPASS_SITE_KEY;
```

For production, configure the same environment variable in your hosting provider.

## Important

The site key belongs in your website's client-side configuration. Do not confuse it with a private provider API key.

For more information, see the [official AI Connect repository](https://github.com/tensorpass/aiconnect).
$article$,
    'published',
    NOW()
FROM categories c
WHERE c.slug = 'installation-setup'
ON CONFLICT (slug) DO NOTHING;
