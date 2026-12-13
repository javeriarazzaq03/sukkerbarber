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
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules
- Business details live only in `src/lib/business.ts` and opening hours in `src/lib/hours.ts`; pages and structured data read from them. Why: one edit updates header, footer, map and schema.
- All visible copy lives in `src/lib/i18n.ts` with one entry per language; the language is the `lang` search param on `/`. Why: keeps the three languages in step and shareable by link.
- The map loads Google Maps JavaScript in `src/components/ShopMap.tsx` from stored coordinates; never geocode on page view.
- Scroll-in motion goes through `src/components/Reveal.tsx`, which hides only below-the-fold elements after mount; entrance keyframes live in `src/styles.css` behind `prefers-reduced-motion`. Why: server markup stays visible for crawlers and no-JS visitors.
- Site photos are plain files in `public/images/` referenced by `/images/...` paths, not Lovable asset pointers. Why: the site is also published on Netlify from the GitHub repo, where `/__l5e/` URLs 404.
