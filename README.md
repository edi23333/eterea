# Luna Jewelry

A small Next.js jewelry store with a real Supabase backend. The browser never decides the order total. The server reads live product prices, checks stock, and saves the order.

## What this project teaches

- Public catalog reads with the Supabase anon key
- Private order writes with the service role key on the server only
- Row Level Security so customer addresses are not public
- A `POST /api/orders` route that validates input and ignores client prices

## 1. Create the Supabase project

1. Open [https://supabase.com](https://supabase.com) and create a new project.
2. Wait until the database is ready.
3. Go to **Project Settings → API**.
4. Copy:
   - Project URL
   - `anon` `public` key
   - `service_role` key

Never put the service role key in a Client Component or commit it to git.

## 2. Put the environment variables in place

Copy `.env.example` to `.env.local` in this folder:

```bash
copy .env.example .env.local
```

Then fill in:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
ADMIN_PASSWORD=choose-a-strong-password
```

`.env.local` is git-ignored. Restart `npm run dev` after changing it.

## 3. Create the database tables

1. In Supabase, open **SQL Editor**.
2. Paste and run everything in `supabase/schema.sql`.
3. That file creates:
   - `products`
   - `orders`
   - `order_items`
   - foreign keys
   - Row Level Security
   - the `place_order` function that calculates the real total

## 4. Seed the products

1. Still in the SQL Editor, paste and run `supabase/seed.sql`.
2. You should see 6 products:
   - Silver Heart Necklace — 35 KM
   - Gold Star Necklace — 45 KM
   - Pearl Earrings — 25 KM
   - Butterfly Earrings — 20 KM
   - Silver Ring — 30 KM
   - Moon Bracelet — 40 KM

## 5. Run the project locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Admin page: [http://localhost:3000/admin/orders](http://localhost:3000/admin/orders)  
Sign in with `ADMIN_PASSWORD`.

## 6. Deploy to Vercel

1. Push this folder to GitHub.
2. Import the repo in [Vercel](https://vercel.com).
3. Add the same environment variables in **Project Settings → Environment Variables**.
4. Deploy.

The service role key must stay a server-only variable. Do not prefix it with `NEXT_PUBLIC_`.

## 7. How to test placing an order

1. Open the shop and add 1–2 products to the cart.
2. Refresh the page. The cart should still be there (`localStorage`).
3. Go to checkout and fill in a real-looking name, email, phone, and address.
4. Click **Place order**.
5. You should land on a confirmation page with an order number and cash-on-delivery notice.
6. Open `/admin/orders`, sign in, and confirm the order, products, address, and total.
7. Optional check: the saved total must match database prices, not anything typed in the browser.

Example: Pearl Earrings are 25 KM. Quantity 2 becomes **50 KM** on the server.

## Project map

- `src/app/api/orders/route.ts` — creates orders
- `src/lib/orders.ts` — talks to Supabase with the service role
- `src/lib/products.ts` — reads the public catalog
- `src/lib/auth/admin.ts` — simple development admin session
- `supabase/schema.sql` — tables, RLS, and the price-calculating function
