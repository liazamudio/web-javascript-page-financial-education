# Script para corregir caracteres especiales mal codificados

Write-Host "Corrigiendo caracteres especiales en archivos HTML..." -ForegroundColor Cyan

# Mapa de correcciones de caracteres mal codificados
$replacements = @{
    'Ã¡' = 'á'
    'Ã©' = 'é'  
    'Ã­' = 'í'
    'Ã³' = 'ó'
    'Ãº' = 'ú'
    'Ã±' = 'ñ'
    'Â¿' = '¿'
    'Â¡' = '¡'
    'BÃ¡sicos' = 'Básicos'
    'AnÃ¡lisis' = 'Análisis'
    'TÃ©cnico' = 'Técnico'
    'IntroducciÃ³n' = 'Introducción'
    'InterÃ©s' = 'Interés'
    'inversiÃ³n' = 'inversión'
    'QuÃ©' = 'Qué'
    'mÃ¡s' = 'más'
    'crÃ©dito' = 'crédito'
    'anÃ¡lisis' = 'análisis'
    'tÃ©cnico' = 'técnico'
    'bÃ¡sico' = 'básico'
    'valuaciÃ³n' = 'valuación'
    'mÃ©todos' = 'métodos'
    'mÃºltiplos' = 'múltiplos'
    'razÃ³n' = 'razón'
    'empresarial' = 'empresarial'
    'tÃ©rminos' = 'términos'
    'evaluaciÃ³n' = 'evaluación'
}

$htmlFiles = Get-ChildItem -Path "." -Filter "*.html"

foreach ($file in $htmlFiles) {
    Write-Host "Procesando: $($file.Name)" -ForegroundColor Yellow
    
    $content = Get-Content $file.FullName -Raw -Encoding UTF8
    $modified = $false
    
    foreach ($find in $replacements.Keys) {
        if ($content -match [regex]::Escape($find)) {
            $content = $content -replace [regex]::Escape($find), $replacements[$find]
            $modified = $true
        }
    }
    
    if ($modified) {
        Set-Content -Path $file.FullName -Value $content -Encoding UTF8
        Write-Host "✅ $($file.Name) corregido" -ForegroundColor Green
    } else {
        Write-Host "⏸️ $($file.Name) no requiere cambios" -ForegroundColor Gray
    }
}

Write-Host "✅ Corrección de caracteres especiales completada!" -ForegroundColor Green