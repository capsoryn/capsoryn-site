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

Set `SITE_URL` at build time if the site isn't served from `https://capsoryn.sh`.
