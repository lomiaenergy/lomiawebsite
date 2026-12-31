# Lomia Energy: move to your own Supabase and cPanel

## 1. Create the Supabase project (10 minutes)
1. supabase.com > New project (pick the region closest to Kenya, e.g. Frankfurt or London). Save the database password.
2. SQL Editor > New query > paste all of `1-supabase-schema.sql` > Run. It creates 17 tables, the security rules and the 80 starter products.
3. Authentication > URL Configuration: set Site URL to https://lomiaenergy.com and add https://lomiaenergy.com/auth and https://lomiaenergy.com/reset-password to Redirect URLs.
4. Authentication > Providers: email stays on. For "Continue with Google", add your Google OAuth client ID and secret (optional; the button can be removed instead).
5. Project Settings > API: copy the Project URL, the anon/publishable key and the service_role key.

## 2. Bring your existing data across
The schema only holds the starter products. Your live orders, quotes, staff accounts, supplier costs and any price changes stay in the old Lovable backend until you export them. Ask Lovable for a database export, or export the tables from its Cloud view as CSV, then import them in Supabase > Table Editor. Staff must sign up again on the new project, and the owner is re-linked through the `staff_invitations` table.

## 3. Build the upload zip
Send me the Project URL and the anon/publishable key (the service_role key must never go in chat) and I will build `lomia-cpanel-upload.zip`. To build it yourself, unzip `lomia-source.zip` and run:
`SUPABASE_URL=... SUPABASE_PUBLISHABLE_KEY=... bash build-for-cpanel.sh`
The Supabase URL and anon key are baked into the browser code at build time, so rebuild whenever they change.

## 4. cPanel
1. File Manager: create a folder `lomia-app` in your home directory (not inside public_html). Upload and extract `lomia-cpanel-upload.zip` there. You should see `app.js` and `.output/`.
2. Software > Setup Node.js App > Create Application: Node version 22 (or the highest 20+), mode Production, application root `lomia-app`, application URL lomiaenergy.com, startup file `app.js`.
3. Add the variables from `env.example` in the Environment variables section (including SUPABASE_SERVICE_ROLE_KEY and the mailbox password), then Save and Start/Restart.
4. Email > Email Accounts: make sure the mailbox in SMTP_USER exists. Quote requests are emailed to info@lomiaenergy.com through it.
5. SSL/TLS Status: run AutoSSL for lomiaenergy.com and www.

## 5. Test after going live
Home, /shop and /size-my-system show products; submit a quote and confirm the email arrives; place a test order; sign in at /auth and open /admin.
If forms or checkout return 403, tell me: that points to the proxy not forwarding the https header.
If the app will not start, open the Node.js App page and read the log, or check stderr.log in lomia-app.

## 6. Updating the live site (news, product editor, sizing breakdown)
1. Supabase > SQL Editor: paste and run `supabase/2-news-media.sql` once. It is safe to run twice. It creates the `posts` table and the public `site-media` storage bucket for product and news images.
2. cPanel File Manager > `lomia-app`: delete the old `.output` folder, upload and extract the new `lomia-cpanel-upload.zip` (keep your environment variables as they are).
3. Node.js App page: click Restart.
4. Sign in as an administrator. The admin menu now has Products and News.

## 7. Proposal assistant (Admin > Proposal assistant)
1. Go to console.anthropic.com, sign in or create an account, open Settings > Billing and add credit, and set a monthly spend limit.
2. Settings > API keys > Create key. Copy it once; it starts with `sk-ant-`. Never paste it into chat, GitHub or the website code.
3. cPanel > Setup Node.js App > your app > Environment variables: add `ANTHROPIC_API_KEY` with that key (optionally `ASSISTANT_MODEL` to choose a different Claude model). Save, then Restart.
4. Only administrator accounts can use the assistant. It reads product prices from your shop and writes Word proposals with the Lomia layout.

## Notes
- The project is no longer tied to Lovable's backend. Edits made later in Lovable can overwrite the changes to sign-in and email, so treat the code in `lomia-source.zip` as the master copy from now on.
- Not yet connected: automatic M-Pesa prompts and KRA eTIMS, same as before.
