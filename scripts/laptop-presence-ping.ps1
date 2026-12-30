param(
  [string]$Endpoint = "https://YOUR-PORTFOLIO.vercel.app/api/presence",
  [string]$Secret = "YOUR_PRESENCE_SECRET",
  [switch]$Watch,
  [int]$IntervalSeconds = 10
)

function Send-PresencePing {
  param([bool]$Offline = $false)
  try {
    $headers = @{
      "Authorization" = "Bearer $Secret"
      "Content-Type"  = "application/json"
    }
    $body = if ($Offline) { '{"offline":true}' } else { '{}' }
    Invoke-RestMethod -Uri $Endpoint -Method Post -Headers $headers -Body $body -TimeoutSec 8 | Out-Null
  } catch {
    # Silent fail when offline / no internet
  }
}

if (-not $Watch) {
  Send-PresencePing -Offline:$false
  exit 0
}

$createdNew = $false
$mutex = New-Object System.Threading.Mutex($true, "SibaPortfolioPresenceWatcher", [ref]$createdNew)
if (-not $createdNew) {
  exit 0
}

try {
  try {
    Register-ObjectEvent -InputObject ([Microsoft.Win32.SystemEvents]) -EventName PowerModeChanged -Action {
      if ($EventArgs.Mode -eq [Microsoft.Win32.PowerModes]::Suspend) {
        Send-PresencePing -Offline:$true
      } elseif ($EventArgs.Mode -eq [Microsoft.Win32.PowerModes]::Resume) {
        Send-PresencePing -Offline:$false
      }
    } | Out-Null

    Register-ObjectEvent -InputObject ([Microsoft.Win32.SystemEvents]) -EventName SessionEnding -Action {
      Send-PresencePing -Offline:$true
    } | Out-Null
  } catch {
    # Continue polling even if system event hooks are unavailable
  }

  Send-PresencePing -Offline:$false
  while ($true) {
    Start-Sleep -Seconds $IntervalSeconds
    Send-PresencePing -Offline:$false
  }
} finally {
  $mutex.ReleaseMutex()
  $mutex.Dispose()
}
