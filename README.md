# MovieMate

A movie and TV show discovery app built with **Next.js 14 (App Router)**, **TypeScript** and **Tailwind CSS**, powered by the [TMDB API](https://www.themoviedb.org/documentation/api).

Browse trending and top-rated titles, search the full TMDB catalogue, and open detail pages with ratings, genres, trailers and similar recommendations.

<p align="center">
  <img src="./src/previews/home.png" alt="MovieMate home page" width="90%">
</p>

## Features

- **Home carousel** of today's trending movies, followed by top-rated and trending movies and TV shows.
- **Search with pagination** for both movies and TV shows. Results update as you type (debounced), and a new search always starts on page 1.
- **Detail pages** with backdrop, poster, release date, genres, rating, overview, embedded YouTube trailers and similar titles.
- **Server-side data fetching.** The TMDB API key stays on the server: pages render in React Server Components, and client-side search calls Server Actions.
- **Caching and performance.** TMDB responses are cached and revalidated hourly (ISR), and posters are served through `next/image` with lazy loading.
- **Error handling.** Invalid or unknown IDs return a real `404` page, and API failures show a retryable error screen.
- **Per-page metadata** (title and description) for every movie and TV show.

## Tech Stack

| Area      | Technology                                          |
| --------- | --------------------------------------------------- |
| Framework | Next.js 14 (App Router, Server Components, Server Actions) |
| Language  | TypeScript                                          |
| Styling   | Tailwind CSS                                        |
| Data      | TMDB REST API v3                                    |
| Utilities | date-fns, react-icons                               |

## Getting Started

### Prerequisites

- Node.js 18.17 or later
- A free TMDB API key: create an account and request one under [Settings → API](https://www.themoviedb.org/settings/api)

### Installation

```bash
git clone https://github.com/oiibar/MovieApp.git
cd MovieApp
npm install
```

### Configuration

Copy the example environment file and add your key:

```bash
cp .env.example .env.local
```

```env
TMDB_API_KEY=your_tmdb_api_key
```

### Running

```bash
npm run dev      # start the development server at http://localhost:3000
npm run build    # create a production build
npm run start    # serve the production build
npm run lint     # run ESLint
```

## Project Structure

```
src/
├── api/            # TMDB client, typed endpoints and Server Actions
├── app/            # App Router routes (/, /movies, /tvshows, /[id] details, 404, error)
├── components/     # UI components grouped by page/feature
├── hooks/          # useMediaSearch (debounced search + pagination), useDebounce
├── assets/         # Static images
└── styles/         # Global Tailwind styles
```

## Screenshots

| Browse & Search | Details |
| --- | --- |
| <img src="./src/previews/movies.png" alt="Movies page"> | <img src="./src/previews/details.png" alt="Details page"> |

## Attribution

This product uses the [TMDB](https://www.themoviedb.org/) API but is not endorsed or certified by TMDB.

## Contact

Built by [oiibar](https://github.com/oiibar). Portfolio and contact: [contact-me-neon.vercel.app](https://contact-me-neon.vercel.app)
