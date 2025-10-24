# Test Cafe - Next.js Website

A modern, responsive website for Test Cafe built with Next.js 14, React, TypeScript, and Tailwind CSS.

## Features

- **Modern Stack**: Built with Next.js 14 App Router, React 18, and TypeScript
- **Beautiful Design**: Coffee-themed color scheme with warm brown and cream tones
- **Fully Responsive**: Mobile-first design that works on all devices
- **Smooth Animations**: Powered by Framer Motion
- **Form Validation**: Contact form with react-hook-form and Zod validation
- **SEO Optimized**: Comprehensive metadata and Open Graph tags
- **Production Ready**: Optimized for deployment to Vercel

## Pages

- **Home**: Landing page with featured menu items and cafe highlights
- **Menu**: Complete menu with coffee drinks, food items, and customization options
- **Contact**: Contact form, location map, and business information

## Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Form Handling**: React Hook Form
- **Validation**: Zod
- **Image Optimization**: Next.js Image component

## Getting Started

### Prerequisites

- Node.js 18.17 or later
- npm, yarn, or pnpm

### Installation

1. Install dependencies:

```bash
npm install
# or
yarn install
# or
pnpm install
```

2. Run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Building for Production

```bash
npm run build
npm start
```

## Project Structure

```
test-cafe/
├── app/
│   ├── contact/
│   │   └── page.tsx          # Contact page
│   ├── menu/
│   │   └── page.tsx          # Menu page
│   ├── layout.tsx            # Root layout with metadata
│   ├── page.tsx              # Home page
│   └── globals.css           # Global styles
├── components/
│   ├── Header.tsx            # Navigation header
│   ├── Footer.tsx            # Footer component
│   ├── Hero.tsx              # Hero section
│   ├── Section.tsx           # Section wrapper
│   ├── Card.tsx              # Card component
│   ├── Button.tsx            # Button component
│   ├── MenuItem.tsx          # Menu item card
│   └── ContactForm.tsx       # Contact form with validation
├── public/                   # Static files
├── next.config.js            # Next.js configuration
├── tailwind.config.ts        # Tailwind CSS configuration
├── tsconfig.json             # TypeScript configuration
└── package.json              # Dependencies
```

## Deployment

### Deploy to Vercel

The easiest way to deploy this Next.js app is to use the [Vercel Platform](https://vercel.com/new):

1. Push your code to a Git repository (GitHub, GitLab, or Bitbucket)
2. Import your repository to Vercel
3. Vercel will automatically detect Next.js and configure the build settings
4. Click "Deploy"

Your site will be deployed and you'll receive a production URL.

### Alternative Deployment Options

This Next.js app can also be deployed to:
- Netlify
- AWS Amplify
- Digital Ocean App Platform
- Any platform that supports Node.js

## Customization

### Colors

Edit the color scheme in `tailwind.config.ts`:

```typescript
colors: {
  coffee: {
    // Your custom coffee shades
  },
  cream: {
    // Your custom cream shades
  },
}
```

### Content

- Update business information in `components/Footer.tsx`
- Modify menu items in `app/menu/page.tsx`
- Change featured items on home page in `app/page.tsx`
- Update contact details in `app/contact/page.tsx`

### Metadata & SEO

Update SEO information in `app/layout.tsx`:

```typescript
export const metadata: Metadata = {
  title: 'Your Title',
  description: 'Your Description',
  // ... other metadata
}
```

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## License

This project is open source and available under the MIT License.

## Support

For questions or support, contact hello@testcafe.com
