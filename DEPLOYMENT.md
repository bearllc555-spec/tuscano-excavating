# Tuscano Excavating — deployment

**Dev preview:** https://tuscano-excavating.pages.dev/  
**GitHub:** https://github.com/bearllc555-spec/tuscano-excavating-site  
**CF Pages project:** `tuscano-excavating` (production branch: `dev`)

## Ship loop

1. Edit files in this repo.
2. Commit: `vNN: concise description` (ASCII only — CF API rejects non-ASCII commit messages in some paths).
3. Push to `dev` (or a feature branch for preview).
4. Glance at the live site — confirm the version pill bumped.

## Branch previews

Every branch deploys to `<branch-slug>.tuscano-excavating.pages.dev`.

## Secrets (GitHub repo)

- `CLOUDFLARE_API_TOKEN`
- `CLOUDFLARE_ACCOUNT_ID` = `e0f6f68f26f8a26a75eaa793385019ef`

## Manual deploy (optional)

```powershell
$env:CLOUDFLARE_API_TOKEN = (Get-Content "..\..\..\.local\cf-pages-token.txt" -Raw).Trim()
npx wrangler pages deploy . --project-name=tuscano-excavating --branch=dev
```
