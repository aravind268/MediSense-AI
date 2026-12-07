$projectRoot = Split-Path $PSScriptRoot -Parent
$envFile = Join-Path $projectRoot ".env"

if (!(Test-Path $envFile)) {
    throw "Root .env file not found."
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

$mavenWrapper = "C:\Users\kamba\Desktop\StockWise\backend\mvnw.cmd"
$pom = Join-Path $PSScriptRoot "pom.xml"

if (!(Test-Path $mavenWrapper)) {
    throw "Maven Wrapper not found."
}

& $mavenWrapper -f $pom spring-boot:run
