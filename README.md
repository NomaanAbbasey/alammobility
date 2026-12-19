# Alam Mobility

Install dependencies with `pnpm install`, then run `pnpm dev` from the repository root.

- `pnpm lint`, `pnpm typecheck`, and `pnpm build` verify the workspace.
- `pnpm preview` builds and runs the Next.js app locally in the Cloudflare Workers runtime.
- `pnpm deploy` builds and deploys the Worker using the authenticated Cloudflare account.

## Cloudflare Workers Builds

Connect this GitHub repository to the `alammobility` Worker. Use the repository root as the build directory and `main` as the production branch. Enable non-production branch previews.

- Build command: `pnpm --filter @alammobility/web worker:build`
- Deploy command: `pnpm --filter @alammobility/web exec opennextjs-cloudflare deploy`
- Preview command: `pnpm --filter @alammobility/web exec wrangler preview`

Dispatch and facility coordination numbers are defined in `apps/web/app/contact-details.ts`. General contact email defaults to `info@alamsmobility.com` and can be overridden with `NEXT_PUBLIC_CONTACT_EMAIL`.

The ride quote flow opens an email draft to `info@alamsmobility.com`. The rider sends it from their email app, and dispatch handles the quote and confirms availability. Set `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY` in the root `.env` for local address autocomplete and driving routes. Enable Maps JavaScript API, Places API (New), and Routes API, and restrict the browser key to the origins where the app runs. For Cloudflare, set the variable in Workers Builds before building. Without a key, riders type their addresses manually.
