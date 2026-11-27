# Henrike Legner Website

A [Next.js](https://nextjs.org) site, deployed on [Vercel](https://vercel.com).

## Setup

* `npm install` to install dependencies
* `npm run dev` to start the dev server on http://localhost:5001
* `npm run build` to check the production build

The site is in German at `/` and in English at `/en/`:

* `components/pages/<page>.tsx` holds the content of each page, for both languages (`lang` is `'de'` or `'en'`).
* `app/(de)/<page>/page.tsx` and `app/en/<page>/page.tsx` are the German and English routes. They only render the shared page component.
* `components/i18n.ts` has the list of pages and their translated titles, used for the menu and page titles.

Styles are in `app/styles.scss`, and images and other static files in `public/`.

## Deployment

Import the repository into Vercel (the Next.js preset needs no extra settings), and add `henrikelegner.com` as a domain in the project settings. Every push to `main` then deploys automatically, and every pull request gets a preview URL.

`archive/` holds old gallery photos that are not used on the site and are not deployed.
