# Repair Station

A modern website built with Next.js and integrated with Vercel Web Analytics.

## Features

- ⚡️ Built with Next.js 14 (App Router)
- 📊 Vercel Web Analytics integrated
- 🎨 TypeScript support
- 🚀 Ready for deployment to Vercel

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm, pnpm, yarn, or bun package manager

### Installation

Install dependencies:

```bash
npm install
# or
pnpm install
# or
yarn install
# or
bun install
```

### Development

Run the development server:

```bash
npm run dev
# or
pnpm dev
# or
yarn dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

### Build

Build the production version:

```bash
npm run build
# or
pnpm build
# or
yarn build
# or
bun build
```

### Start Production Server

Start the production server:

```bash
npm start
# or
pnpm start
# or
yarn start
# or
bun start
```

## Vercel Web Analytics

This project comes with Vercel Web Analytics pre-configured. The `Analytics` component from `@vercel/analytics/next` is integrated in the root layout (`app/layout.tsx`).

### Enable Analytics on Vercel

1. Deploy your app to Vercel
2. Go to your [Vercel dashboard](https://vercel.com/dashboard)
3. Select your project
4. Click the **Analytics** tab
5. Click **Enable** to activate Web Analytics

Once enabled, Vercel will start tracking:
- Page views
- Unique visitors
- Geographic data
- Device and browser information

### Verify Analytics is Working

After deploying, visit your site and check your browser's Network tab for a request to `/_vercel/insights/view`.

## Deployment

### Deploy to Vercel

The easiest way to deploy this Next.js app is using the Vercel Platform:

```bash
vercel deploy
```

Or connect your Git repository to Vercel for automatic deployments on every push.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/syedadeebali0786-wq/Repair-Station)

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Vercel Analytics Documentation](https://vercel.com/docs/analytics)
- [Deploy on Vercel](https://vercel.com/docs)

## License

ISC
