param(
  [string]$Endpoint = "https://YOUR-PORTFOLIO.vercel.app/api/presence",
  [string]$Secret = "YOUR_PRESENCE_SECRET"
)

try {
  $headers = @{
    "Authorization" = "Bearer $Secret"
    "Content-Type"  = "application/json"
  }
  Invoke-RestMethod -Uri $Endpoint -Method Post -Headers $headers -Body "{}" -TimeoutSec 10 | Out-Null
} catch {
  # Silent fail when offline / no internet
}
