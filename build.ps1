param([string]$KeyStore = $env:SEVENBET_KEYSTORE)
$ErrorActionPreference = 'Stop'
function Invoke-Checked($ToolPath) {
    & $ToolPath @args
    if ($LASTEXITCODE -ne 0) { throw "$ToolPath failed ($LASTEXITCODE)" }
}
$Sdk = if ($env:ANDROID_HOME) { $env:ANDROID_HOME } elseif ($env:ANDROID_SDK_ROOT) { $env:ANDROID_SDK_ROOT } else { 'D:/Dev/Android/Sdk' }
$Tools = Join-Path $Sdk 'build-tools/35.0.0'
$Android = Join-Path $Sdk 'platforms/android-35/android.jar'
if (!(Test-Path -LiteralPath $Android)) { throw 'Set ANDROID_HOME and install platform android-35.' }
if ($KeyStore) { $KeyStore = (Resolve-Path -LiteralPath $KeyStore).Path }
Push-Location $PSScriptRoot
try {
    if (!(Test-Path 'node_modules/esbuild')) { Invoke-Checked npm.cmd ci --no-fund --no-audit }
    Invoke-Checked node tools/web.mjs
    $Source = 'app/src/main'
    $Run = Join-Path $PSScriptRoot ('build/android/' + [Guid]::NewGuid().ToString('N'))
    $Classes = Join-Path $Run 'classes'
    New-Item -ItemType Directory -Path $Classes -Force | Out-Null
    $JavaFiles = @(Get-ChildItem "$Source/java" -Recurse -Filter '*.java' -File | ForEach-Object { $_.FullName })
    Invoke-Checked "$Tools/aapt.exe" package -f -M "$Source/AndroidManifest.xml" -S "$Source/res" -A build/web -I $Android -F "$Run/base.apk"
    Invoke-Checked javac -source 8 -target 8 -encoding UTF-8 -classpath $Android -d $Classes @JavaFiles
    Invoke-Checked jar cf "$Run/code.jar" -C $Classes .
    Invoke-Checked "$Tools/d8.bat" --min-api 26 --lib $Android --output $Run "$Run/code.jar"
    Push-Location $Run
    try {
        Invoke-Checked "$Tools/aapt.exe" add base.apk classes.dex
        Invoke-Checked "$Tools/zipalign.exe" -f 4 base.apk aligned.apk
    } finally { Pop-Location }
    if (!$KeyStore) {
        $KeyStore = Join-Path $PSScriptRoot 'build/demo.jks'
        if (!(Test-Path -LiteralPath $KeyStore)) {
            Invoke-Checked keytool -genkeypair -keystore $KeyStore -storepass android -keypass android -alias demo -dname 'CN=Sevenbet Demo' -keyalg RSA -validity 3650
        }
    }
    Invoke-Checked "$Tools/apksigner.bat" sign --ks $KeyStore --ks-pass pass:android --out "$Run/Sevenbet.apk" "$Run/aligned.apk"
    Invoke-Checked "$Tools/apksigner.bat" verify --verbose "$Run/Sevenbet.apk"
    Copy-Item -LiteralPath "$Run/Sevenbet.apk" -Destination 'build/Sevenbet.apk'
    Write-Output "APK: $PSScriptRoot/build/Sevenbet.apk"
} finally { Pop-Location }
