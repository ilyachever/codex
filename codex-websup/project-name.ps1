# Одно локальное имя Codex за вызов. Без -Apply только вычисляет новое имя.
[CmdletBinding()]
param(
    [Parameter(Mandatory)][string]$Label,
    [string]$ProjectPath,
    [switch]$Apply
)

$ErrorActionPreference = 'Stop'

function Get-SiteName([string]$Text) {
    $source = $Text.Trim()
    if (!$source -or $source -match '[\x00-\x1f\\]') { return }
    if ($source -notmatch '^https?://') {
        $source = 'https://' + ($source -replace '^//', '')
    }
    # Пропускаем обычные подписи, логины, порты вне диапазона, IP и одиночные имена.
    if ($source -notmatch '^https?://[^@:/?#\s]+(?::\d{1,5})?(?:[/?#]|$)') { return }
    $uri = $null
    if (![Uri]::TryCreate($source, [UriKind]::Absolute, [ref]$uri) -or
        $uri.HostNameType -ne [UriHostNameType]::Dns) { return }
    $name = $uri.Host.TrimEnd('.').ToLowerInvariant() -replace '^www\.(?=[^.]+\.)', ''
    try { $dns = ([Globalization.IdnMapping]::new()).GetAscii($name) } catch { return }
    if ($dns.Length -le 253 -and
        $dns -match '^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+(?:[a-z]{2,63}|xn--[a-z0-9-]{1,59})$') {
        return $name
    }
}

$newName = Get-SiteName $Label
if (!$newName) { return }
if (!$Apply -or $Label -ceq $newName) { return $newName }
if (!$ProjectPath -or ![IO.Path]::IsPathRooted($ProjectPath)) { throw 'Нужен основной путь проекта из list_projects.' }
$folder = [IO.Path]::GetFileName($ProjectPath.TrimEnd('\','/'))
if (!$folder) { throw 'Нельзя сверить имя основной папки.' }

# Работаем с элементами формы Codex через Windows UI Automation, без координат и клавиатуры.
Add-Type -AssemblyName UIAutomationClient,UIAutomationTypes
$ui = [System.Windows.Automation.AutomationElement]
$desc = [System.Windows.Automation.TreeScope]::Descendants
$valuePattern = [System.Windows.Automation.ValuePattern]::Pattern

function Find-Control($Parent, [string]$Type, [string]$Name) {
    if (!$Parent) { return }
    $byType = [System.Windows.Automation.PropertyCondition]::new($ui::ControlTypeProperty, [System.Windows.Automation.ControlType]::$Type)
    $byName = [System.Windows.Automation.PropertyCondition]::new($ui::NameProperty, $Name)
    $Parent.FindFirst($desc, [System.Windows.Automation.AndCondition]::new($byType, $byName))
}

function Wait-Control([scriptblock]$Lookup, [string]$Failure) {
    $timer = [Diagnostics.Stopwatch]::StartNew()
    do {
        $result = & $Lookup
        if ($result) { return $result }
        Start-Sleep -Milliseconds 100
    } while ($timer.ElapsedMilliseconds -lt 4000)
    throw $Failure
}

function Invoke-FormAction($Button) {
    if (!$Button -or !$Button.Current.IsEnabled) { throw 'Кнопка Codex недоступна.' }
    $Button.GetCurrentPattern([System.Windows.Automation.InvokePattern]::Pattern).Invoke()
}

function Get-Sidebar {
    Find-Control $window Group 'История чатов'
}

function Get-ProjectButtons([string]$Title) {
    $bar = Get-Sidebar
    if (!$bar) { return }
    $condition = [System.Windows.Automation.PropertyCondition]::new($ui::NameProperty, "Действия по проекту для $Title")
    $bar.FindAll($desc, $condition) | Where-Object { $_.Current.ControlType -eq [System.Windows.Automation.ControlType]::Button }
}

$apps = @(Get-Process -Name ChatGPT | Where-Object {
    $_.MainWindowHandle -ne 0 -and $_.Path -match '\\OpenAI\.Codex_[^\\]+\\app\\ChatGPT\.exe$'
})
if ($apps.Count -ne 1) { throw 'Нужно одно доступное окно приложения Codex.' }
$window = $ui::FromHandle($apps[0].MainWindowHandle)
$null = Wait-Control { Get-Sidebar } 'Не видна боковая панель Codex.'
$buttons = @(Get-ProjectButtons $Label)
if ($buttons.Count -ne 1) { throw "Найдено проектов с исходным именем: $($buttons.Count). Имя не изменено." }
$previous = @(Get-ProjectButtons $newName).Count
$dialog = 'Редактировать проект'
if (Find-Control $window Window $dialog) { throw 'Уже открыта форма проекта.' }

$button = $buttons[0]
$bounds = (Get-Sidebar).Current.BoundingRectangle
$position = $button.Current.BoundingRectangle
if ($button.Current.IsOffscreen -or $position.Top -lt $bounds.Top + 120 -or $position.Bottom -gt $bounds.Bottom - 20) {
    $button.GetCurrentPattern([System.Windows.Automation.ScrollItemPattern]::Pattern).ScrollIntoView()
    Start-Sleep -Milliseconds 400
    $buttons = @(Get-ProjectButtons $Label)
    if ($buttons.Count -ne 1 -or $buttons[0].Current.IsOffscreen) { throw 'Проект не виден после прокрутки.' }
    $button = $buttons[0]
}
$menuName = $button.Current.Name
$expander = $button.GetCurrentPattern([System.Windows.Automation.ExpandCollapsePattern]::Pattern)
if ($expander.Current.ExpandCollapseState -ne 'Collapsed') { throw 'Меню проекта уже открыто.' }
$expander.Expand()
$menu = Wait-Control { Find-Control $window Menu $menuName } 'Не найдено меню этого проекта.'
$settings = Find-Control $menu MenuItem 'Настройки локального проекта'
if (!$settings) { $expander.Collapse(); throw 'Недоступны настройки локального проекта.' }
Invoke-FormAction $settings
$form = Wait-Control { Find-Control $window Window $dialog } 'Нет формы редактирования проекта.'
$field = Find-Control $form Edit 'Название проекта'
$value = $field.GetCurrentPattern($valuePattern)
if ($value.Current.Value -cne $Label) { throw 'Открыт другой проект.' }
if (!(Find-Control $form Text $folder)) {
    Invoke-FormAction (Find-Control $form Button 'Отмена')
    throw 'В форме нет ожидаемой папки проекта.'
}

$value.SetValue($newName)
Start-Sleep -Milliseconds 150
if ($value.Current.Value -cne $newName) { throw 'Имя в форме не совпало с ожидаемым.' }
Invoke-FormAction (Find-Control $form Button 'Сохранить')
$null = Wait-Control {
    !(Find-Control $window Window $dialog) -and
    @(Get-ProjectButtons $newName).Count -eq ($previous + 1) -and
    @(Get-ProjectButtons $Label).Count -eq 0
} 'Не удалось подтвердить новое имя в боковой панели. Проверь list_projects.'
return $newName
