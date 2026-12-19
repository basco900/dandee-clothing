# DanDee Clothing

A Next.js storefront for DanDee Clothing.

## Local development

Use Node.js 22 (also specified in `.nvmrc` and `package.json`):

```sh
nvm use
npm ci
npm run dev
```

Open [http://localhost:3006](http://localhost:3006).

The public root (`/`) is the coming-soon page. The original storefront is at `/home`, with category pages at `/home/men` and `/home/women`. Former category URLs redirect to their new locations. Navbar, footer, search results, and category links all stay within `/home`.

## Deploy with Dokploy / Nixpacks

- Install command: `npm ci`
- Build command: `npm run build`
- Start command: `npm run start`
- Node.js version: **22**. Nixpacks reads `engines.node` from `package.json`. If the application already sets `NIXPACKS_NODE_VERSION`, set it to `22`; environment overrides take precedence.
- Container/domain target port: **3000**, the default for `next start`. If you set `PORT`, use that same port in Dokploy's domain configuration. The development port (3006) does not set the production port.

Commit and push `package.json`, `package-lock.json`, and `.nvmrc` together, then redeploy.

The `prebuild` script prepares optional hero look images using `sharp`, which is a direct dependency. Keep build-time development dependencies enabled: the Next.js build uses TypeScript and the Tailwind loader. Nixpacks enables these by default.

## Checks

```sh
npm run lint
npm run build
```
