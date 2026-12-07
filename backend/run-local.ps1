$ErrorActionPreference = "Stop"

$projectRoot = Split-Path $PSScriptRoot -Parent
$envFile = Join-Path $projectRoot ".env"

if (!(Test-Path $envFile)) {
    throw "Root .env file not found. Copy .env.example to .env and configure it."
}

Get-Content $envFile | ForEach-Object {
    $line = $_.Trim()
    if ($line -and !$line.StartsWith("#")) {
        $separator = $line.IndexOf("=")
        if ($separator -gt 0) {
            $key = $line.Substring(0, $separator).Trim()
            $value = $line.Substring($separator + 1).Trim()
            [Environment]::SetEnvironmentVariable($key, $value, "Process")
        }
    }
}

$pom = Join-Path $PSScriptRoot "pom.xml"
$maven = Get-Command mvn -ErrorAction SilentlyContinue

if ($maven) {
    & mvn -f $pom spring-boot:run
    exit $LASTEXITCODE
}

# Optional local fallback for the original development machine.
$localWrapper = Join-Path $env:USERPROFILE "Desktop\StockWise\backend\mvnw.cmd"

if (Test-Path $localWrapper) {
    & $localWrapper -f $pom spring-boot:run
    exit $LASTEXITCODE
}

throw "Maven was not found. Install Maven 3.9+ or configure a Maven wrapper."
