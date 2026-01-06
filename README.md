# Movie Matchmaker App

A modern movie discovery application built with Next.js that allows users to swipe through movies, view details, and manage a watchlist.

## Features

- **Movie Discovery**: Swipe through a curated list of trending movies.
- **Interactive UI**: smooth animations using Framer Motion.
- **Detailed Info**: Click on a movie to see full details including trailers.
- **Watchlist**: Save your favorite movies to a personal watchlist.
- **Responsive Design**: Optimized for both desktop and mobile devices.

## Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Data Source**: TMDB API

## Getting Started

Follow these instructions to get a copy of the project up and running on your local machine.

### Prerequisites

- Node.js (v18 or higher)
- npm, yarn, pnpm, or bun

### Installation

1.  **Clone the repository:**

    ```bash
    git clone https://github.com/yourusername/movie-matchmaker-app.git
    cd movie-matchmaker-app
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    # or
    yarn install
    # or
    pnpm install
    ```

### Environment Setup

This project uses the TMDB API. You will need an API key to fetch movie data.

1.  **Get a TMDB API Key:**

    - Sign up at [The Movie Database (TMDB)](https://www.themoviedb.org/).
    - Go to your account settings > API to generate a key.

2.  **Configure Environment Variables:**

    - Copy the example environment file:

      ```bash
      cp .env.example .env.local
      ```

      _(On Windows Command Prompt, use `copy .env.example .env.local`)_

    - Open `.env.local` and paste your API key:
      ```env
      NEXT_PUBLIC_TMDB_API_KEY=your_actual_api_key_here
      ```

### Running the App

Start the development server:

```bash
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Deployment

This app is optimized for deployment on [Vercel](https://vercel.com/).

1.  Push your code to a GitHub repository.
2.  Import the project into Vercel.
3.  Add your `NEXT_PUBLIC_TMDB_API_KEY` to the Environment Variables in Vercel project settings.
4.  Deploy!

## License

This project is open source and available under the [MIT License](LICENSE).
