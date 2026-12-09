$ErrorActionPreference = 'Stop'
$taskName = 'Codex settings backup to GitHub'
$nvmRoot = Join-Path $env:APPDATA 'nvm'
$candidates = @(Get-ChildItem -LiteralPath $nvmRoot -Directory -ErrorAction SilentlyContinue |
    Where-Object { $_.Name -match '^v\d+\.\d+\.\d+$' } |
    Sort-Object { [version]$_.Name.Substring(1) } -Descending |
    ForEach-Object { Join-Path $_.FullName 'node.exe' })
$candidates += @(Get-Command node.exe -All -ErrorAction SilentlyContinue | ForEach-Object { $_.Source })
$node = $candidates | Where-Object {
    (Test-Path -LiteralPath $_ -PathType Leaf) -and ([int](& $_ -p 'parseInt(process.versions.node)') -ge 18)
} | Select-Object -First 1
if (!$node) { throw 'Node.js 18 or newer is required.' }
$git = (Get-Command git.exe).Source
$script = Join-Path $PSScriptRoot 'sync.cjs'
$hostPath = Join-Path ([Environment]::SystemDirectory) 'wscript.exe'
$launcher = Join-Path $PSScriptRoot 'run-hidden.vbs'
$arguments = '//B //NoLogo "{0}" "{1}" "{2}" "{3}"' -f $launcher, $node, $script, $git
$action = New-ScheduledTaskAction -Execute $hostPath -Argument $arguments
$hourly = New-ScheduledTaskTrigger -Once -At (Get-Date).AddHours(1) -RepetitionInterval (New-TimeSpan -Hours 1)
$user = [Security.Principal.WindowsIdentity]::GetCurrent().Name
$principal = New-ScheduledTaskPrincipal -UserId $user -LogonType Interactive -RunLevel Limited
$settings = New-ScheduledTaskSettingsSet -StartWhenAvailable -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries -MultipleInstances IgnoreNew -ExecutionTimeLimit (New-TimeSpan -Minutes 10)
Register-ScheduledTask -TaskName $taskName -Description 'One-way backup of codex-websup and Codex skills to ilyachever/codex.' -Action $action -Trigger $hourly -Principal $principal -Settings $settings -Force | Out-Null
Start-ScheduledTask -TaskName $taskName