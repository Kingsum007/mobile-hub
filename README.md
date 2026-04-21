# Mobile Hub

Mobile Hub is a responsive React application for discovering and comparing iPhone and Samsung mobiles with a modern UX, SEO-ready pages, and Redux-powered filtering.

## Stack

- React + Vite
- React Router DOM
- Redux Toolkit + React Redux
- React Helmet Async for SEO metadata
- Framer Motion for meaningful transitions
- React Icons

## Features

- Home landing experience with animated hero and featured picks
- Catalog with advanced filters
- Mobile detail route per device
- Favorites workflow
- Side-by-side compare board
- Responsive layout optimized for mobile and desktop
- SEO metadata per page (title, description, canonical, Open Graph, Twitter)

## Project Structure

- `src/app`: store setup
- `src/features`: Redux slices
- `src/data`: mobile catalog seed data
- `src/hooks`: derived filtering logic
- `src/pages`: route pages
- `src/components`: reusable UI sections
- `src/seo`: SEO utility component
- `src/styles`: application styles

## Scripts

- `npm run dev`: start development server
- `npm run build`: production build
- `npm run preview`: preview built app
- `npm run lint`: run ESLint

## Local Run

1. Install dependencies:
	`npm install`
2. Start dev server:
	`npm run dev`

## Validation Status

- Lint: passing
- Build: passing
