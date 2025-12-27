# Omnichord Backend API

Backend server for the Online Omnichord Interface application.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file based on `.env.example`:
```bash
cp .env.example .env
```

3. Configure environment variables:
   - Set up a Firebase project and get Admin SDK credentials
   - Set up a Supabase project and get the URL and service role key
   - Configure the frontend URL

4. Set up Supabase database:
   - Create a `user_settings` table with the following schema:
   ```sql
   CREATE TABLE user_settings (
     user_id UUID PRIMARY KEY,
     sustain_mode BOOLEAN DEFAULT false,
     show_key_labels BOOLEAN DEFAULT true,
     power_on BOOLEAN DEFAULT true,
     chord_config JSONB,
     keyboard_mapping JSONB,
     created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
     updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
   );
   ```

## Running

Development:
```bash
npm run dev
```

Production:
```bash
npm run build
npm start
```

## API Endpoints

- `GET /api/health` - Health check
- `GET /api/settings` - Get user settings (requires auth)
- `PUT /api/settings` - Update user settings (requires auth)
- `POST /api/settings/save` - Manual save (requires auth)
- `GET /api/auth/verify` - Verify authentication token (requires auth)

