<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/drive/1m8OXucfQN0qA_Fj1vWfQFgXAxMaW6yKI

## Run Locally

**Prerequisites:**  Node.js

1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`

## Backend & Database Setup (Vercel + Prisma)

This project includes a backend API powered by Vercel Serverless Functions and a database connection using Prisma.

### Prerequisites

1.  **PostgreSQL Database**: You need a Postgres database. You can get a free one from [Vercel Postgres](https://vercel.com/docs/storage/vercel-postgres), [Neon](https://neon.tech/), or [Supabase](https://supabase.com/).
2.  **DATABASE_URL**: Get the connection string from your database provider.

### Setup

1.  Create a `.env` file in the root directory and add your database connection string:
    ```
    DATABASE_URL="postgresql://user:password@host:port/database?sslmode=require"
    ```

2.  Run database migrations to create the tables:
    ```bash
    npm run db:push
    ```

3.  Start the development server:
    ```bash
    npm run dev
    ```
    
    *Note: To run the API functions locally, it is recommended to use `vercel dev` if you have the Vercel CLI installed.*

### API Endpoints

-   `GET /api/hello`: Health check and database connection test.
