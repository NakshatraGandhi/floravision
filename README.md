# FloraVision — Plant Store

A responsive product listing page built with **Next.js 14** and **Tailwind CSS**, matching the provided Figma design.

## Setup & Run

### Prerequisites
- Node.js 18 or later
- npm

### Install dependencies

```bash
npm install
```

### Start development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for production

```bash
npm run build
npm start
```

## Project Structure

```
floravision/
├── app/
│   ├── globals.css       # Global styles, Tailwind directives, custom classes
│   ├── layout.js         # Root layout with font imports and metadata
│   └── page.js           # Main page composing all sections
├── components/
│   ├── Navbar.js         # Fixed navbar with mobile hamburger menu
│   ├── HeroBanner.js     # Hero section with heading, CTAs, featured plant card
│   ├── SectionHeading.js # Reusable section title with gold bracket bars
│   ├── TrendingPlants.js # "Our Trendy plants" section with alternating cards
│   ├── TopSellingPlants.js # 3-column product grid with add-to-cart
│   ├── CustomerReviews.js  # 3-column testimonial cards
│   ├── O2Plants.js         # O2 plant slider with prev/next navigation
│   └── Footer.js           # Footer with quick links, newsletter, social icons
├── public/               # Static assets
├── tailwind.config.js
├── postcss.config.js
├── next.config.js
└── package.json
```

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Language**: JavaScript
- **Fonts**: Inter + Playfair Display (Google Fonts)
- **Deployment**: Vercel

## Deploy to Vercel

```bash
npm i -g vercel
vercel
```

Or connect your GitHub repository at [vercel.com](https://vercel.com) for automatic deployments.
