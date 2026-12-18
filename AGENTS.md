<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- Shop prices live in `products.price_kes` and are derived in the database from private `product_costs` × `shop_settings` (rate, margin, VAT) by triggers; change pricing by updating those tables, never by editing prices in code. Why: one source of truth and supplier costs stay hidden from visitors.
- Orders and order items are created and read only through server functions in `src/lib/shop.functions.ts` using the service-role client, with totals recomputed from the database. Why: the browser must never set prices or read other customers' orders.
- M-Pesa uses a manual Paybill flow (customer pays, then submits the confirmation code) because the Paybill belongs to the bank; automatic STK push would need the bank's API. Why: Daraja STK requires owning the shortcode.
- Solar sizing rules are pure functions in `src/lib/sizing.ts` with tests in `src/lib/sizing.test.ts`; kit slugs there must match `products.slug`. Why: the calculator and its kit recommendation stay testable and in sync with the shop.
- Product and site images are static files under `public/images/`, referenced by URL from the `products.image_url` column. Why: catalogue rows can point at images without code changes.
- Sitemap static URLs derive from required route decisions; dynamic products use paginated, session-free public reads and omit lastmod without authoritative timestamps. Why: discovery stays current without exposing private data or implying false updates.
- The installation tracker lives under the client-only authenticated admin layout; every tracker server function independently verifies staff roles and uses RLS for ordinary project reads and writes. Why: hiding a page alone does not protect customer records.
- Staff names live in profiles and roles live in protected user_roles; invitations grant roles only after verified ownership of the invited email. Why: editable profile metadata must never confer staff privileges.
- Equipment, payments and service cases are separate project-linked records with database-generated append-only change history; planned instalments never count as receipts. Why: local teams need a durable site history and trustworthy balances.
- Invoice drafts and items are staff-only; transactional saves compute VAT-inclusive line totals in PostgreSQL and use revisions to prevent lost edits. Why: browser totals and concurrent updates must not corrupt financial records.
- Invoice PDFs are draft-only until an approved eTIMS integration supplies authoritative validation; never generate or reuse KRA signatures, invoice IDs or verification QR codes locally. Why: a matching layout does not establish tax compliance.
- Invoice M-Pesa links are expiring, revocable capabilities exposing only payment totals; staff review creates one immutable invoice-linked project receipt transactionally, and pending codes never reduce balances. Why: customer claims are not proof of payment, and duplicate reviews must not double-count money.
