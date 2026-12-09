$ErrorActionPreference = 'Stop'
$taskName = 'Codex settings backup to GitHub'
$nvmRoot = Join-Path $env:APPDATA 'nvm'
$candidates = @(Get-ChildItem -LiteralPath $nvmRoot -Directory -ErrorAction SilentlyContinue |
    Where-Object { $_.Name -match '^v\d+\.\d+\.\d+
$git = (Get-Command git.exe).Source
$script = Join-Path $PSScriptRoot 'sync.cjs'
# A hidden PowerShell window prevents the minute-by-minute task from stealing focus.
$ps = Join-Path $PSHOME 'powershell.exe'
$command = "& '" + $node.Replace("'","''") + "' '" + $script.Replace("'","''") + "' '" + $git.Replace("'","''") + "'; exit " + '$LASTEXITCODE'
$arguments = '-NoLogo -NoProfile -NonInteractive -WindowStyle Hidden -Command "' + $command + '"'
$action = New-ScheduledTaskAction -Execute $ps -Argument $arguments
$everyMinute = New-ScheduledTaskTrigger -Once -At (Get-Date).AddMinutes(1) -RepetitionInterval (New-TimeSpan -Minutes 1)
$user = [Security.Principal.WindowsIdentity]::GetCurrent().Name
$logon = New-ScheduledTaskTrigger -AtLogOn -User $user
$principal = New-ScheduledTaskPrincipal -UserId $user -LogonType Interactive -RunLevel Limited
$settings = New-ScheduledTaskSettingsSet -StartWhenAvailable -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries -MultipleInstances IgnoreNew -ExecutionTimeLimit (New-TimeSpan -Minutes 10)
Register-ScheduledTask -TaskName $taskName -Description 'One-way backup of codex-websup and Codex skills to ilyachever/codex.' -Action $action -Trigger @($everyMinute, $logon) -Principal $principal -Settings $settings -Force | Out-Null
Start-ScheduledTask -TaskName $taskName
 } |
    Sort-Object { [version]$_.Name.Substring(1) } -Descending |
    ForEach-Object { Join-Path $_.FullName 'node.exe' })
$candidates += @(Get-Command node.exe -All -ErrorAction SilentlyContinue | ForEach-Object { $_.Source })
$node = $candidates | Where-Object {
    (Test-Path -LiteralPath $_ -PathType Leaf) -and ([int](& $_ -p 'parseInt(process.versions.node)') -ge 18)
} | Select-Object -First 1
if (!$node) { throw 'Node.js 18 or newer is required.' }
$git = (Get-Command git.exe).Source
$script = Join-Path $PSScriptRoot 'sync.cjs'
# A hidden PowerShell window prevents the minute-by-minute task from stealing focus.
$ps = Join-Path $PSHOME 'powershell.exe'
$command = "& '" + $node.Replace("'","''") + "' '" + $script.Replace("'","''") + "' '" + $git.Replace("'","''") + "'; exit " + '$LASTEXITCODE'
$arguments = '-NoLogo -NoProfile -NonInteractive -WindowStyle Hidden -Command "' + $command + '"'
$action = New-ScheduledTaskAction -Execute $ps -Argument $arguments
$everyMinute = New-ScheduledTaskTrigger -Once -At (Get-Date).AddMinutes(1) -RepetitionInterval (New-TimeSpan -Minutes 1)
$user = [Security.Principal.WindowsIdentity]::GetCurrent().Name
$logon = New-ScheduledTaskTrigger -AtLogOn -User $user
$principal = New-ScheduledTaskPrincipal -UserId $user -LogonType Interactive -RunLevel Limited
$settings = New-ScheduledTaskSettingsSet -StartWhenAvailable -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries -MultipleInstances IgnoreNew -ExecutionTimeLimit (New-TimeSpan -Minutes 10)
Register-ScheduledTask -TaskName $taskName -Description 'One-way backup of codex-websup and Codex skills to ilyachever/codex.' -Action $action -Trigger @($everyMinute, $logon) -Principal $principal -Settings $settings -Force | Out-Null
Start-ScheduledTask -TaskName $taskName