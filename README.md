# capsoryn-site

The Capsoryn project site and docs: a static Next.js site that `next build` writes to `out/`, ready for any static host.

```bash
pnpm install
pnpm sync      # copy docs from ../capsoryn/docs and the spec from ../capsule-spec
pnpm dev       # http://localhost:3100
pnpm build     # static files in out/
```

The docs are written in the [capsoryn](https://github.com/capsoryn/capsoryn) repository and the spec in [capsule-spec](https://github.com/capsoryn/capsule-spec). `pnpm sync` copies them into `content/`, which is committed, so the site builds without the other repos. Edit the docs there, not in `content/`.

Links between docs (`quickstart.md`) become site links (`/docs/quickstart/`). Other relative links point to the file on GitHub.

Set `SITE_URL` at build time if the site isn't served from `https://capsoryn.xyz`.

## Hosting

There are two ways to host the site; use one.

- **The project server** (the default for a domain registered at MonoVM): `deploy/go-live.sh`, below.
- **Cloudflare Pages**: the deploy workflow, below. It stays switched off until its secrets are set.

### Cloudflare Pages

`.github/workflows/deploy.yml` builds and deploys to the Pages project `capsoryn-site` on every push to `main`. It needs two repository secrets, and skips until they exist:

- `CLOUDFLARE_API_TOKEN`: an API token with **Account > Cloudflare Pages > Edit**
- `CLOUDFLARE_ACCOUNT_ID`: the account id from the Cloudflare dashboard

Create the project once (`npx wrangler pages project create capsoryn-site --production-branch main`), or let the first deploy create it. The site is then at `https://capsoryn-site.pages.dev`. To use a domain, add it under the project's **Custom domains**, and set the repository variable `SITE_URL` to it.

`public/_headers` sets security headers and long caching for `/_next/static/`. To check them locally: `npx wrangler pages dev out`.

### The project server

nginx serves the built files, with a Let's Encrypt certificate that renews itself.

1. At the domain registrar, add A records for the domain and `www` pointing at `45.94.81.237`.
2. On the server: `deploy/go-live.sh <domain>`. It checks DNS, builds, publishes to `/var/www/<domain>`, gets the certificate and installs the nginx site.
3. To publish changes later, run the same command again. It swaps the files in one step and keeps the last three builds.

`deploy/test-local.sh` runs the same nginx config on `127.0.0.1:18443` with a self-signed certificate and checks it, without touching the live nginx.
