# Bimba (बिम्ब) frontend

Next.js frontend for **Bimba**, a personalised Nepali movie discovery platform (ST6001CEM Individual Project).
The API lives in the separate repo [bimba-backend](https://github.com/anishaii/bimba-backend).

## Stack
Next.js (App Router) · TypeScript · Tailwind CSS v4 · shadcn/ui · react-hook-form + zod · axios · sonner

## Run it
1. Start the backend first (`npm run dev` in `bimba-backend`, port 5000).
2. Copy `.env.example` to `.env.local` (the only variable is the backend address).
3. `npm install`
4. `npm run dev` and open http://localhost:3000

## Folder structure
```
src/
  app/
    page.tsx                 landing page (visitors; logged-in users go to /discover)
    (auth)/                  login, register
    (onboarding)/genres      pick exactly 3 genres (or skip), shown once
    (main)/                  discover, explore, collections, watchlist, profile, movies/[id]
    (admin)/dashboard        film management and charts (admin only)
  components/
    ui/                      shadcn/ui base components
  lib/
    api/                     axios instance, endpoint paths, one file per backend area
    actions/                 "use server" actions that call lib/api and handle cookies
    context/AuthContext.tsx  useAuth() for client components
    cookies.ts               auth_token and user_data cookies (httpOnly)
    routes.ts                which pages are public, protected or admin-only
    constants.ts             genres, languages, mood tiles
  types/                     Movie, User, UserState, API response shapes
  proxy.ts                   redirects by login state, onboarding state and role
```

## Who can open what
| Page | Visitor | Logged in |
|---|---|---|
| `/` landing | yes | redirected to `/discover` |
| `/explore`, `/collections`, `/movies/[id]` | yes (read only) | yes, plus rate, heart, watchlist |
| `/discover`, `/watchlist`, `/profile` | login needed | yes |
| `/genres` | login needed | only until onboarding is finished |
| `/dashboard` | login needed | admin role only |

Change the lists in `src/lib/routes.ts` to change this.

## Data and attribution
Film data and posters come from TMDB. This product uses the TMDB API but is not endorsed or certified by TMDB.
