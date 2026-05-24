# Tuscano Excavating — website (dev)

Static site for **Tuscano Excavating**, built from scratch on Cloudflare Pages.

## URLs

| Environment | URL |
|---|---|
| Production (dev branch) | https://tuscano-excavating.pages.dev/ |
| Branch preview | `https://<branch-slug>.tuscano-excavating.pages.dev/` |

## Workflow

- **Default branch:** `dev` — ship design iterations here first.
- **Deploy:** push any branch → GitHub Actions → Cloudflare Pages (~30–60s).
- **Version label:** bump `window.SITE_VERSION` and both `#site-version` pills in `index.html` on every deploy (`v01`, `v02`, …).

## Local working copy

```
C:\Users\thede\OneDrive\Documents\Claude\slatepress\repos\tuscano-excavating-site\
```

Open in Cursor for code work.

## Cloudflare

- **Pages project:** `tuscano-excavating`
- **Account:** Bearllc555@gmail.com (`e0f6f68f26f8a26a75eaa793385019ef`)
- **Dashboard:** https://dash.cloudflare.com/e0f6f68f26f8a26a75eaa793385019ef/pages/view/tuscano-excavating
