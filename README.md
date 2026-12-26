# Equipora – Equipment Rental Platform

A full-stack equipment rental marketplace built with Next.js App Router, Express, MongoDB, JWT and Stripe.

## Features
- Responsive marketplace home page with featured equipment, categories, benefits and customer reviews.
- Browse, search, filter and sort approved equipment.
- Email/password registration and login; Google ID-token login endpoint.
- JWT-protected APIs and Customer, Owner and Admin role checks.
- Customer favorites, rental bookings and profile endpoints.
- Owner equipment management, rental overview and analytics endpoints.
- Admin user, equipment and booking management endpoints.
- Stripe Checkout session creation and verified webhook payment recording.
- Loading and error UI, responsive dashboards and analytics summaries.

## Requirements
Node.js 20+, MongoDB database, Stripe account for payments, Google OAuth Web Client ID for Google login.

## 1. Install dependencies
Open a terminal in this folder:
```bash
npm install
npm install --prefix server
npm install --prefix client
```

## 2. Configure server
Copy `server/.env.example` to `server/.env` and fill in:
- `MONGODB_URI`: MongoDB Atlas connection string (keep the password private).
- `JWT_SECRET`: long random secret.
- `STRIPE_SECRET_KEY` and `STRIPE_WEBHOOK_SECRET`: Stripe dashboard values.
- `GOOGLE_CLIENT_ID`: Google OAuth Web Client ID.
- `CLIENT_URL`: local client URL.

## 3. Configure client
Copy `client/.env.example` to `client/.env.local`. Set `NEXT_PUBLIC_API_URL=http://localhost:5000/api` and the same Google Client ID.

## 4. Run locally
From the root folder run `npm run dev`. Or use two terminals:
- Terminal 1: `cd server` then `npm run dev` (API on port 5000).
- Terminal 2: `cd client` then `npm run dev` (web on port 3000).
Open http://localhost:3000.

## Initial admin
Register a normal account, then promote its email directly in MongoDB Compass/Shell: `db.users.updateOne({email:"you@example.com"},{$set:{role:"admin"}})`. Never expose admin credentials in source code.

## Deployment / links
1. Create two GitHub repositories: `equipora-client` and `equipora-server`. Push the `client` folder to the client repo and `server` folder to the server repo (separate git repositories recommended).
2. Deploy `server` to Render as a Web Service. Build command `npm install`; start command `npm start`. Add all variables from `server/.env.example` in Render Environment. Set `CLIENT_URL` to the deployed frontend URL.
3. Deploy `client` to Vercel. Root Directory `client`, Framework Next.js. Add `NEXT_PUBLIC_API_URL` pointing to the Render API plus `NEXT_PUBLIC_GOOGLE_CLIENT_ID`.
4. Update server `CLIENT_URL` and `CORS_ORIGIN` to the exact Vercel URL. Redeploy both.
5. In Stripe, configure a webhook to `https://YOUR-API-DOMAIN/api/payments/webhook` for `checkout.session.completed`; add its signing secret to Render.
6. In Google Cloud Console, add local and production origins to the OAuth client.

## Important production checklist
- Use HTTPS URLs and strong secrets. Never commit `.env` files.
- Configure MongoDB Atlas Network Access for the deployed server.
- Configure Stripe webhook before accepting live payments. Test with Stripe test keys first.
- Test direct refresh on every route, CORS, login persistence, all three roles, payment success/cancel and mobile layouts.
- Add your actual live URL and GitHub URLs below after deployment.

Live URL: _Add after deployment_
Client repository: _Add after publishing_
Server repository: _Add after publishing_

## Suggested meaningful commit sequence
Client (20): scaffold Next app; configure Tailwind; add typography/theme; build navbar; build footer; create hero; add featured equipment; add categories; add benefits; add reviews; build equipment grid; add search; add filters; add sorting; create login; create registration; add auth context; build customer dashboard; build owner dashboard; build admin dashboard.

Server (12): initialize Express; connect MongoDB; add user model; add JWT auth; add role middleware; add registration/login; add Google token verification; add equipment APIs; add favorites APIs; add booking APIs; add Stripe checkout/webhook; add analytics/admin APIs.
