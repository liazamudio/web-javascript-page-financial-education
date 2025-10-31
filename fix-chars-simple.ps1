# Script para corregir caracteres especiales mal codificados

Write-Host "Corrigiendo caracteres especiales en archivos HTML..." -ForegroundColor Cyan

$htmlFiles = Get-ChildItem -Path "." -Filter "*.html"

foreach ($file in $htmlFiles) {
    Write-Host "Procesando: $($file.Name)" -ForegroundColor Yellow
    
    $content = Get-Content $file.FullName -Raw -Encoding UTF8
    $originalContent = $content
    
    # Corregir caracteres mal codificados
    $content = $content -replace 'Ã¡', 'á'
    $content = $content -replace 'Ã©', 'é'
    $content = $content -replace 'Ã­', 'í'
    $content = $content -replace 'Ã³', 'ó'
    $content = $content -replace 'Ãº', 'ú'
    $content = $content -replace 'Ã±', 'ñ'
    $content = $content -replace 'BÃ¡sicos', 'Básicos'
    $content = $content -replace 'AnÃ¡lisis', 'Análisis'
    $content = $content -replace 'TÃ©cnico', 'Técnico'
    $content = $content -replace 'IntroducciÃ³n', 'Introducción'
    $content = $content -replace 'InterÃ©s', 'Interés'
    $content = $content -replace 'inversiÃ³n', 'inversión'
    $content = $content -replace 'QuÃ©', 'Qué'
    $content = $content -replace 'valuaciÃ³n', 'valuación'
    $content = $content -replace 'mÃ©todos', 'métodos'
    $content = $content -replace 'mÃºltiplos', 'múltiplos'
    $content = $content -replace 'anÃ¡lisis', 'análisis'
    $content = $content -replace 'tÃ©cnico', 'técnico'
    $content = $content -replace 'bÃ¡sico', 'básico'
    $content = $content -replace 'empresarial', 'empresarial'
    $content = $content -replace 'evaluaciÃ³n', 'evaluación'
    
    if ($content -ne $originalContent) {
        Set-Content -Path $file.FullName -Value $content -Encoding UTF8
        Write-Host "✅ $($file.Name) corregido" -ForegroundColor Green
    } else {
        Write-Host "⏸️ $($file.Name) no requiere cambios" -ForegroundColor Gray
    }
}

Write-Host "✅ Corrección de caracteres especiales completada!" -ForegroundColor Green