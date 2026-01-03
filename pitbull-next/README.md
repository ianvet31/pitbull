# Pitbull Industrial Pumps - Next.js Website

A modern, dynamic website built with Next.js for Pitbull Industrial Pumps, a manufacturer of rugged and reliable industrial pump solutions.

## About This Project

This website was built to replace a static WordPress site with a modern, fast, and maintainable Next.js application. The site preserves all content from the original site while providing an improved user experience and better performance.

## Features

- **Modern Stack**: Built with Next.js 15, React, TypeScript, and Tailwind CSS
- **Responsive Design**: Fully responsive layout that works on all devices
- **SEO Optimized**: Proper meta tags, semantic HTML, and structured data
- **Fast Performance**: Server-side rendering and optimized assets
- **Easy Navigation**: Clear menu structure with dropdown navigation
- **Product Showcase**: Dedicated pages for each product line
- **Industry Applications**: Comprehensive coverage of industries served
- **Resources Section**: Blog, case studies, specifications, and technical documents

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Navigate to the project directory:
```bash
cd pitbull-next
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Building for Production

```bash
npm run build
npm start
```

## Project Structure

```
pitbull-next/
├── app/                      # Next.js app directory
│   ├── about/               # About page
│   ├── applications/        # Industry applications pages
│   ├── blog/                # Blog listing and posts
│   ├── contact-us/          # Contact form page
│   ├── products/            # Product pages
│   │   ├── submersible-pumps/
│   │   ├── transfer-pumps/
│   │   ├── filter-press-pumps/
│   │   ├── hot-condensate-return-pumps/
│   │   └── custom-pumps/
│   ├── resources/           # Resources and documentation
│   ├── technology/          # Technology page
│   ├── layout.tsx           # Root layout with header/footer
│   ├── page.tsx             # Homepage
│   └── globals.css          # Global styles
├── components/              # Reusable React components
│   ├── Header.tsx           # Site header and navigation
│   └── Footer.tsx           # Site footer
├── public/                  # Static assets
└── package.json            # Dependencies and scripts
```

## Key Pages

- **Homepage** (`/`): Hero section, featured products, and CTAs
- **About** (`/about`): Company information and mission
- **Products** (`/products`): Overview of all pump products
  - Individual product pages for each pump type
- **Applications** (`/applications`): Industries served
- **Technology** (`/technology`): Engineering and innovation
- **Resources** (`/resources`): Technical documents and blog
- **Blog** (`/blog`): Articles and industry insights
- **Contact** (`/contact-us`): Contact form and information

## Technologies Used

- **Next.js 15**: React framework with App Router
- **React 19**: UI library
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Utility-first CSS framework
- **Lucide React**: Icon library

## Deployment

This Next.js application can be deployed to:

- **Vercel** (recommended): Deploy with zero configuration
- **Netlify**: Full Next.js support
- **AWS, Google Cloud, Azure**: Deploy as a Node.js application

### Deploy to Vercel

```bash
npm install -g vercel
vercel
```

## Content Migration Notes

This website contains content migrated from the original static site including all product information, specifications, industry applications, and company information.

## License

© 2026 Pitbull Industrial Pumps. All rights reserved.
