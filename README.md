# Linktree Clone

A minimal, clean Linktree clone built with Next.js 14.

## Setup

```bash
npm install
npm run dev
```

## Customize

Edit `src/app/page.tsx`:

```typescript
const PROFILE = {
  name: "Your Name",
  bio: "Your bio",
  avatar: "your-image-url",
}

const LINKS = [
  { title: "Portfolio", url: "https://yoursite.com" },
  { title: "GitHub", url: "https://github.com/you" },
]
```

## Deploy

Push to GitHub → Connect to AWS Amplify → Deploy.

Set Platform to **Web compute**.
