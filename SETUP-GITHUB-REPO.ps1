# One-time: create empty repo in browser, then this script pushes + sets CF secrets.
# gh keyring PAT can push but often cannot create org repos.

$ErrorActionPreference = "Stop"
$Repo = "bearllc555-spec/tuscano-excavating-site"
$CreateUrl = "https://github.com/organizations/bearllc555-spec/repositories/new?name=tuscano-excavating-site&description=Tuscano+Excavating+website+Cloudflare+Pages+dev&visibility=private"
$Root = Split-Path -Parent $MyInvocation.MyCommand.Path

Write-Host "Open and create the empty repo (no README):" -ForegroundColor Cyan
Write-Host $CreateUrl
Start-Process $CreateUrl

Write-Host "Waiting for https://github.com/$Repo ..." -ForegroundColor Yellow

$pat = (git -C "c:\Users\thede\OneDrive\Documents\Claude\slatepress\repos\998webdesigns-com-site" remote get-url origin) -replace '^https://x-access-token:([^@]+)@.*','$1'
$headers = @{ Authorization = "Bearer $pat"; Accept = "application/vnd.github+json"; "X-GitHub-Api-Version" = "2022-11-28" }
$deadline = (Get-Date).AddMinutes(5)
while ((Get-Date) -lt $deadline) {
  try {
    Invoke-RestMethod -Uri "https://api.github.com/repos/$Repo" -Headers $headers | Out-Null
    Write-Host "Repo found." -ForegroundColor Green
    break
  } catch {
    Start-Sleep -Seconds 3
  }
}

if ((Get-Date) -ge $deadline) {
  Write-Host "Timed out. Create the repo manually, then re-run." -ForegroundColor Red
  exit 1
}

Set-Location $Root
git remote remove origin 2>$null
git remote add origin "https://x-access-token:${pat}@github.com/$Repo.git"
git push -u origin dev

$cfToken = (Get-Content "c:\Users\thede\OneDrive\Documents\Claude\slatepress\.local\cf-pages-token.txt" -Raw).Trim()
gh secret set CLOUDFLARE_API_TOKEN --repo $Repo --body $cfToken
gh secret set CLOUDFLARE_ACCOUNT_ID --repo $Repo --body "e0f6f68f26f8a26a75eaa793385019ef"

Write-Host "Done: https://github.com/$Repo" -ForegroundColor Green
Write-Host "Preview: https://tuscano-excavating.pages.dev/" -ForegroundColor Green
