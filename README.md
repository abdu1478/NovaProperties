# Nova Properties

A real estate site for Addis Ababa: browse homes and offices to buy or rent, save the ones you like, and ask an agent for a viewing.

Live at [nova-properties-rho.vercel.app](https://nova-properties-rho.vercel.app). The API is in [realestate-backend](https://github.com/abdu1478/realestate-backend).

## What it does

- Search and filter listings by neighbourhood, price and bedrooms. Filters live in the URL, so a search can be shared.
- One home on the front page is told in scenes as you scroll.
- Shows labelled sample listings while the API cannot be reached, and switches to the live ones by itself.
- Save homes to an account (email or Google sign-in).
- Ask for a viewing from any listing.
- Light and dark themes, and reduced motion for visitors who ask for it.

## Built with

React 19, TypeScript, Vite, Tailwind CSS 4, TanStack Query, Framer Motion, Radix Slot and Label, and Supabase Auth. Listings come from an Express and MongoDB API.

## Run it

```bash
npm install
npm run dev
```

Create `.env.local` first:

```env
VITE_API_BASE_URL=http://localhost:5000/api
VITE_FRONTEND_URL=http://localhost:5173
VITE_SUPABASE_URL=
VITE_SUPABASE_ANON_KEY=
```

`VITE_API_BASE_URL` has to end in `/api`.

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm test` | Run the tests |
| `npm run lint` | Check the code |
| `npm run build` | Type-check and build for production |

## Where things are

```
api/                 sitemap, built from the live listings
src/pages/           one file per page
src/components/Home/ home page sections, including the scroll effects
src/components/ui/   buttons, fields, choices and the draggable sheet
src/lib/             listing filters, neighbourhoods and the sample listings
src/hooks/queries.ts every API query
src/Styles/index.css colours and type
```
