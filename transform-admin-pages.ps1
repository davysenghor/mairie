# Script pour transformer toutes les pages admin pour utiliser AdminLayout

$pages = @(
    @{
        file = "AdminAgenda.jsx"
        title = "Agenda"
        subtitle = "Gestion des evenements et rendez-vous"
    },
    @{
        file = "AdminDocuments.jsx"
        title = "Documents"
        subtitle = "Gestion des documents publics"
    },
    @{
        file = "AdminRealisations.jsx"
        title = "Realisations"
        subtitle = "Gestion des projets et realisations"
    },
    @{
        file = "AdminGalerie.jsx"
        title = "Galerie"
        subtitle = "Gestion des albums photos"
    }
)

foreach ($page in $pages) {
    $filePath = "c:\Users\EMIR\Desktop\Mairie\src\pages\$($page.file)"
    
    if (Test-Path $filePath) {
        $content = Get-Content $filePath -Raw
        
        # 1. Remplacer le return initial
        $pattern1 = '(?s)(return \(\s*<div className="min-h-screen bg-gray-50">\s*<AdminLayout />\s*<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">)'
        $replacement1 = "return (`n    <AdminLayout title=`"$($page.title)`" subtitle=`"$($page.subtitle)`">"
        $content = $content -replace $pattern1, $replacement1
        
        # 2. Remplacer bg-green-600 par bg-senegal-green
        $content = $content -replace 'bg-green-600', 'bg-senegal-green'
        
        # 3. Fermer le AdminLayout
        $pattern3 = '(?s)</div>\s*</div>\s*</div>\s*\);'
        $replacement3 = "</AdminLayout>`n  );`n}"
        $content = $content -replace $pattern3, $replacement3
        
        # Sauvegarder
        Set-Content -Path $filePath -Value $content -NoNewline
        
        Write-Host "OK: $($page.file)"
    } else {
        Write-Host "ERREUR: $($page.file) introuvable"
    }
}

Write-Host "Termine!"
