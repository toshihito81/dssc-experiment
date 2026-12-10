param([ValidateRange(1, 65535)][int]$Port = 8002)
$ErrorActionPreference = 'Stop'
$nodeCommand = Get-Command node.exe -ErrorAction SilentlyContinue
if ($nodeCommand) {
    $nodePath = $nodeCommand.Source
} else {
    $nodePath = Join-Path $env:USERPROFILE '.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe'
    if (-not (Test-Path -LiteralPath $nodePath)) {
        throw 'Node.js was not found. Open this project in Codex and ask to start the local preview.'
    }
}
& $nodePath (Join-Path $PSScriptRoot 'serve.cjs') $Port
exit $LASTEXITCODE
