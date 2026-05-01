
# BULLETPROOF VERSION

## ENV VARIABLES (REQUIRED)
MONGODB_URI=your_mongodb_uri
NEXT_PUBLIC_ADMIN_PASS=your_password
NEXT_PUBLIC_SITE_URL=https://your-vercel-url.vercel.app

## RUN
npm install
npm run dev

## DEPLOY
- Push to GitHub
- Import into Vercel
- Add ENV variables
- Deploy

## FIXES INCLUDED
- MongoDB cached connection
- Build-safe API
- Safe fetch (no localhost crash)
- Proper root structure
