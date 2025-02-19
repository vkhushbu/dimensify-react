This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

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

if chache is stuck
rm -rf .next

npm cache clean --force

or in the end reinstall
rm -rf node_modules
npm install

npm install --save-dev style-loader css-loader

build

npm run build

PORT=8010 npm run dev

PORT=8010 npm run start

<!-- nohup env PORT=8010 npm run start > nextjs.log 2>&1 & -->

in dev mode (at present config)
<!-- PORT=8010 NODE_ENV=production npm run dev -->
PORT=8010 NEXT_PUBLIC_USE_ENV=true npm run dev

<!-- dev mode -->
<!-- npm run dev -->
npm run dev:local

PORT=8010 npm run dev:local
<!-- when the build is successful to run on prod  -->
npm run build or NODE_ENV=production npm run build
npm run start:prod 


<!-- clean up before prod build -->
rm -rf .next
rm .env.local

# Build and start with explicit production settings
npm run build:prod
npm run start:prod




Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.


## version
nvm use 20
npm run dev