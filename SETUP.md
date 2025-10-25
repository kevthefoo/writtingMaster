# Quick Setup Guide

## Prerequisites

-   Node.js 18+ installed
-   Git installed
-   Accounts on: Clerk, Supabase, OpenAI, Stripe

## Step-by-Step Setup

### 1. Clone and Install

```bash
cd writingmaster
npm install
```

### 2. Set Up Clerk (Authentication)

1. Go to https://clerk.com and create an account
2. Create a new application
3. In your Clerk dashboard:
    - Go to "API Keys"
    - Copy "Publishable Key" and "Secret Key"
    - Go to "Paths" and set:
        - Sign-in URL: `/sign-in`
        - Sign-up URL: `/sign-up`
        - After sign-in: `/dashboard`
        - After sign-up: `/dashboard`
4. Update `.env.local`:
    ```
    NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
    CLERK_SECRET_KEY=sk_test_...
    ```

### 3. Set Up Supabase (Database)

1. Go to https://supabase.com and create an account
2. Create a new project
3. Go to SQL Editor and run the script from `database/schema.sql`
4. Go to Project Settings > API
5. Copy "Project URL" and "anon public" key
6. Copy "service_role" key (keep it secret!)
7. Update `.env.local`:
    ```
    NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
    NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbG...
    SUPABASE_SERVICE_ROLE_KEY=eyJhbG...
    ```

### 4. Set Up OpenAI

1. Go to https://platform.openai.com
2. Create an API key
3. Make sure you have credits and access to GPT-4o
4. Update `.env.local`:
    ```
    OPENAI_API_KEY=sk-...
    ```

### 5. Set Up Stripe (Payments)

1. Go to https://stripe.com and create an account
2. In Dashboard, go to "Products" and create:
    - Product 1: "Monthly Subscription" - $9.99/month
    - Product 2: "Yearly Subscription" - $99.99/year
3. Copy the Price IDs (they start with `price_`)
4. Go to "Developers" > "API Keys"
5. Copy "Publishable key" and "Secret key"
6. Update `.env.local`:
    ```
    NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
    STRIPE_SECRET_KEY=sk_test_...
    NEXT_PUBLIC_STRIPE_PRICE_ID_MONTHLY=price_...
    NEXT_PUBLIC_STRIPE_PRICE_ID_YEARLY=price_...
    ```

### 6. Set Up Stripe Webhooks (for local testing)

1. Install Stripe CLI: https://stripe.com/docs/stripe-cli
2. Run:
    ```bash
    stripe login
    stripe listen --forward-to localhost:3000/api/webhooks/stripe
    ```
3. Copy the webhook signing secret (starts with `whsec_`)
4. Update `.env.local`:
    ```
    STRIPE_WEBHOOK_SECRET=whsec_...
    ```

### 7. Run the App

```bash
npm run dev
```

Open http://localhost:3000

## Testing the App

### Test Free Trial

1. Sign up with a new account
2. Go to Dashboard
3. Write an essay (minimum 50 characters)
4. Click "Analyze My Writing"
5. You should see the analysis results
6. Try to submit another essay - you should see "Free trial used" message

### Test Subscription

1. Go to /pricing
2. Click "Subscribe Now" on any plan
3. Use Stripe test card: `4242 4242 4242 4242`
4. Any future expiry date and any CVC
5. Complete checkout
6. You should be redirected to dashboard
7. Now you can submit unlimited essays

### Test Cards

-   Success: `4242 4242 4242 4242`
-   Decline: `4000 0000 0000 0002`
-   Requires auth: `4000 0025 0000 3155`

## Deployment to Production

### Deploy to Vercel

1. Push code to GitHub
2. Go to https://vercel.com
3. Import your GitHub repository
4. Add all environment variables from `.env.local`
5. Deploy

### Update Stripe Webhook (Production)

1. Go to Stripe Dashboard > Developers > Webhooks
2. Add endpoint: `https://yourdomain.com/api/webhooks/stripe`
3. Select events:
    - `checkout.session.completed`
    - `customer.subscription.deleted`
    - `customer.subscription.updated`
4. Copy webhook signing secret
5. Update `STRIPE_WEBHOOK_SECRET` in Vercel environment variables

### Update Environment Variables

In Vercel, update:

```
NEXT_PUBLIC_APP_URL=https://yourdomain.com
```

## Troubleshooting

### "Unauthorized" error

-   Check your Clerk keys are correct
-   Make sure middleware.js is present

### "Failed to analyze writing"

-   Check OpenAI API key
-   Ensure you have credits
-   Check you have access to GPT-4o model

### Stripe webhook not working

-   Make sure Stripe CLI is running for local dev
-   For production, verify webhook URL and events

### Database errors

-   Check Supabase connection
-   Verify schema was created correctly
-   Check service role key permissions

## Next Steps

1. Customize pricing in `/app/pricing/page.jsx`
2. Adjust OpenAI prompt in `/lib/openai.js`
3. Add more features like:
    - Email notifications
    - PDF export of feedback
    - Writing templates
    - Grammar exercises

## Support

-   Clerk: https://clerk.com/docs
-   Supabase: https://supabase.com/docs
-   OpenAI: https://platform.openai.com/docs
-   Stripe: https://stripe.com/docs
