# Script para corregir problemas de contraste en archivos CSS

$cssFiles = Get-ChildItem -Path "styles\" -Filter "*.css" | Where-Object { $_.Name -match "^\d+" }

Write-Host "Corrigiendo problemas de contraste en archivos CSS..." -ForegroundColor Cyan

foreach ($file in $cssFiles) {
    Write-Host "Procesando: $($file.Name)" -ForegroundColor Yellow
    
    $content = Get-Content $file.FullName -Raw -Encoding UTF8
    $modified = $false
    
    # Corregir background-color: blue sin color de texto apropiado
    if ($content -match "background-color:\s*blue;") {
        $content = $content -replace "background-color:\s*blue;", "background-color: var(--color-primary); color: var(--color-white);"
        $modified = $true
    }
    
    # Corregir otros colores problemáticos
    if ($content -match "background-color:\s*#[0-9a-fA-F]{3,6};\s*(?!.*color:)") {
        # Añadir color de texto cuando hay background pero no color especificado
        $content = $content -replace "(background-color:\s*#[0-9a-fA-F]{3,6};)", '$1 color: var(--color-text-primary);'
        $modified = $true
    }
    
    if ($modified) {
        Set-Content -Path $file.FullName -Value $content -Encoding UTF8
        Write-Host "✅ $($file.Name) corregido" -ForegroundColor Green
    } else {
        Write-Host "⏸️ $($file.Name) no requiere cambios" -ForegroundColor Gray
    }
}

Write-Host "✅ Corrección de contraste completada!" -ForegroundColor Green