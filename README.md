# Online Omnichord Interface

A full-stack web application for playing an online Omnichord with user authentication and settings persistence.

## Architecture

- **Frontend**: React + TypeScript + Vite
- **Backend**: Node.js + Express + TypeScript
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Firebase Auth (Google + Email/Password)
- **Hosting**: Vercel (frontend) + Railway/Render (backend)

## Setup

### Prerequisites

- Node.js 18+ and npm
- Firebase project
- Supabase project

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file based on `.env.example`:
```bash
cp .env.example .env
```

4. Configure environment variables:
   - Set up Firebase Admin SDK credentials
   - Set up Supabase project and get connection details
   - Configure frontend URL

5. Set up Supabase database:
   - Run the SQL from `backend/supabase-schema.sql` in your Supabase SQL editor

6. Start the development server:
```bash
npm run dev
```

The backend will run on `http://localhost:3001`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd "Online Omnichord Interface"
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file based on `.env.example`:
```bash
cp .env.example .env
```

4. Configure environment variables:
   - Add your Firebase configuration
   - Set the backend API URL

5. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:3000`

## Features

- **User Authentication**: Sign in with Google or email/password
- **Settings Persistence**: All settings are saved to the database
- **Chord Configuration**: Customize root notes and octaves for each chord column
- **Keyboard Mapping**: Remap keyboard keys for chord buttons
- **Sustain Mode**: Toggle chord sustain on/off
- **Show/Hide Labels**: Toggle keyboard labels on buttons
- **Power Control**: Turn the Omnichord on/off
- **Auto-save**: Settings automatically save after 2 seconds
- **Manual Save**: Manual save button available

## Project Structure

```
/omnichord
  /backend
    /src
      /routes        # API routes
      /middleware    # Auth middleware
      /config        # Database config
      - server.ts    # Express server
    - package.json
    - tsconfig.json
    - supabase-schema.sql
  /Online Omnichord Interface
    /src
      /components    # React components
      /contexts      # React contexts (Auth, Settings)
      /lib           # Utilities and API client
      - App.tsx
      - main.tsx
    - package.json
    - vite.config.ts
```

## API Endpoints

- `GET /api/health` - Health check
- `GET /api/settings` - Get user settings (requires auth)
- `PUT /api/settings` - Update user settings (requires auth)
- `POST /api/settings/save` - Manual save (requires auth)
- `GET /api/auth/verify` - Verify authentication token (requires auth)

## Deployment

### Backend Deployment (Railway/Render)

1. Create a new project on Railway or Render
2. Connect your GitHub repository
3. Set environment variables
4. Deploy

### Frontend Deployment (Vercel)

1. Create a new project on Vercel
2. Connect your GitHub repository
3. Set environment variables
4. Deploy

## Environment Variables

### Backend (.env)
- `PORT` - Server port (default: 3001)
- `NODE_ENV` - Environment (development/production)
- `FIREBASE_PROJECT_ID` - Firebase project ID
- `FIREBASE_PRIVATE_KEY` - Firebase private key
- `FIREBASE_CLIENT_EMAIL` - Firebase client email
- `SUPABASE_URL` - Supabase project URL
- `SUPABASE_SERVICE_ROLE_KEY` - Supabase service role key
- `FRONTEND_URL` - Frontend URL

### Frontend (.env)
- `VITE_FIREBASE_API_KEY` - Firebase API key
- `VITE_FIREBASE_AUTH_DOMAIN` - Firebase auth domain
- `VITE_FIREBASE_PROJECT_ID` - Firebase project ID
- `VITE_FIREBASE_STORAGE_BUCKET` - Firebase storage bucket
- `VITE_FIREBASE_MESSAGING_SENDER_ID` - Firebase messaging sender ID
- `VITE_FIREBASE_APP_ID` - Firebase app ID
- `VITE_API_URL` - Backend API URL

## License

MIT

