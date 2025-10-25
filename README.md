# IELTS Writing Master

An AI-powered IELTS writing feedback application that provides professional analysis based on official IELTS band descriptors.

## Features

-   ✅ IELTS-standard band scoring (0-9)
-   ✅ Detailed feedback for all four criteria
-   ✅ Task 1 & Task 2 support
-   ✅ Progress tracking
-   ✅ Submission history
-   ✅ Free trial (1 analysis)
-   ✅ Stripe subscription management
-   ✅ Clerk authentication

## Tech Stack

-   **Framework**: Next.js 16 (App Router)
-   **Authentication**: Clerk
-   **Database**: Supabase (PostgreSQL)
-   **AI**: OpenAI GPT-4o
-   **Payments**: Stripe
-   **UI Components**: shadcn/ui
-   **Styling**: Tailwind CSS

## Setup Instructions

### 1. Environment Variables

Copy `.env.local` and fill in your credentials:

```bash
# Clerk - Get from https://clerk.com
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...

# Supabase - Get from https://supabase.com
NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbG...
SUPABASE_SERVICE_ROLE_KEY=eyJhbG...

# OpenAI - Get from https://platform.openai.com
OPENAI_API_KEY=sk-...

# Stripe - Get from https://stripe.com
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...

# Optional: Set your app URL (default: http://localhost:3000)
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 2. Database Setup (Supabase)

1. Create a new project at [supabase.com](https://supabase.com)
2. Go to SQL Editor and run the schema from `database/schema.sql`
3. Copy your project URL and anon key to `.env.local`

### 3. Clerk Setup

1. Create an account at [clerk.com](https://clerk.com)
2. Create a new application
3. Enable Email/Password authentication
4. Copy your API keys to `.env.local`
5. Configure redirect URLs:
    - Sign-in URL: `/sign-in`
    - Sign-up URL: `/sign-up`
    - After sign-in: `/dashboard`
    - After sign-up: `/dashboard`

### 4. OpenAI Setup

1. Get an API key from [platform.openai.com](https://platform.openai.com)
2. Make sure you have access to GPT-4o model
3. Add the key to `.env.local`

### 5. Stripe Setup

1. Create an account at [stripe.com](https://stripe.com)
2. Create two products:
    - Monthly subscription ($9.99/month)
    - Yearly subscription ($99.99/year)
3. Copy the price IDs and add to `.env.local`:
    ```
    STRIPE_PRICE_ID_MONTHLY=price_xxx
    STRIPE_PRICE_ID_YEARLY=price_xxx
    ```
4. Set up webhook endpoint:
    - URL: `https://yourdomain.com/api/webhooks/stripe`
    - Events: `checkout.session.completed`, `customer.subscription.deleted`, `customer.subscription.updated`
    - Copy webhook secret to `.env.local`

### 6. Install Dependencies & Run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Stripe Webhook Testing (Local Development)

Use Stripe CLI to test webhooks locally:

```bash
stripe login
stripe listen --forward-to localhost:3000/api/webhooks/stripe
```

## Project Structure

```
writingmaster/
├── app/
│   ├── api/              # API routes
│   ├── dashboard/        # Dashboard page
│   ├── history/          # Submission history
│   ├── pricing/          # Pricing page
│   ├── sign-in/          # Sign in page
│   ├── sign-up/          # Sign up page
│   ├── layout.js         # Root layout
│   └── page.js           # Home page
├── components/
│   ├── ui/               # shadcn/ui components
│   ├── Navigation.jsx    # Navigation bar
│   └── WritingAnalyzer.jsx # Main analyzer component
├── lib/
│   ├── openai.js         # OpenAI integration
│   ├── stripe.js         # Stripe integration
│   ├── supabase.js       # Supabase client
│   └── utils.js          # Utilities
├── database/
│   └── schema.sql        # Database schema
└── middleware.js         # Clerk middleware
```

## Features Breakdown

### Free Users

-   1 free essay analysis
-   Full access to all IELTS scoring criteria
-   Cannot submit more essays after trial

### Subscribed Users

-   Unlimited essay submissions
-   Full feedback and history
-   Priority support (yearly plan)

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project in Vercel
3. Add all environment variables
4. Deploy
5. Update Stripe webhook URL with your production domain

### Other Platforms

Make sure to:

1. Set all environment variables
2. Update webhook URLs in Stripe dashboard
3. Update redirect URLs in Clerk dashboard

## Support

For issues or questions, please open an issue on GitHub.

## License

MIT

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.js`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

-   [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
-   [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
