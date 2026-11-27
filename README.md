# Henrike Legner Website

A [Next.js](https://nextjs.org) site, deployed on [Vercel](https://vercel.com).

## Setup

* `npm install` to install dependencies
* `npm run dev` to start the dev server on http://localhost:5001
* `npm run build` to check the production build

The site is in German at `/` and in English at `/en/`:

* `components/pages/<page>.tsx` holds the content of each page, for both languages (`lang` is `'de'` or `'en'`).
* `components/i18n.ts` has the list of pages and their translated titles, used for the menu, page titles and routes.
* `components/site-page.tsx` maps each page name to its component. The German and English routes in `app/(de)/[[...page]]` and `app/en/[[...page]]` both render it.

To add a page, add it to `pages` in `i18n.ts`, create its component in `components/pages/`, and add it to `site-page.tsx`.

Calendar events are in `content/calendar.yaml` and recordings in `content/recordings.yaml` (the format is described at the top of each file).

Styles are in `app/styles.scss`, and images and other static files in `public/`.

## Deployment

Import the repository into Vercel (the Next.js preset needs no extra settings), and add `henrikelegner.com` as a domain in the project settings. Every push to `main` then deploys automatically, and every pull request gets a preview URL.

`archive/` holds old gallery photos that are not used on the site and are not deployed.
